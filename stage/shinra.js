// Shinra Kusakabe (Fire Force) on the pixel stage, with Company 8 and his other allies.
// Shinra (anime): spiky black hair, red eyes, a sharp-toothed nervous "devil" grin. He wears Company 8 bunker gear: a
// charcoal coat and trousers with pale-blue reflective bands, black gloves, black boots. He is a Third Generation who
// ignites his feet: every move is driven by jets of flame from his soles ("Devil's Footprints"). His Adolla Burst burns
// a white-blue flame. Friends come in beside him, act like they do in the show and leave their own way.
// No text, no full-screen flashes; flames are flickering tongues.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw||!S3.lev||!S3.jj)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;
const {streaks,punchKeys,REST}=S3.dk;const {after,sparkle,person,cap,healGlow}=S3.sai;const {glowBox,tongueG,slash,burnAt}=S3.jw;const {enter}=S3.lev;const {runTo}=S3.dn;
const beside=(K,me,foe,d)=>S3.dn.beside(K,me,foe,d);
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);
const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const SK=0xf2d2b8,SK2=0xd8b496,BLK=0x16161c,WHITE=0xffffff,COAT=0x30343e,COAT2=0x3c414c,REFL=0x8ad8f0,GLOVE=0x1a1a1e,BOOT=0x141418;
const dirTo=(K,n,foe)=>{const d=foe.pos.clone().sub(n.o.position).setY(0);return d.lengthSq()>1e-6?d.normalize():K.V(0,0,1)};
const nHand=(K,n,arm='aR',ex=0)=>{n.o.updateMatrixWorld(true);return n.b[arm+'f'].localToWorld(K.V(0,-.4-ex,0))};
const nChest=(K,n)=>n.o.position.clone().add(K.V(0,(n.h||1.8)*.62,0));
const fmat=(K,col)=>S3.figBuild?(col?new K.T.MeshBasicMaterial({color:col,transparent:true,opacity:.85,depthWrite:false}):new K.T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.95,depthWrite:false})):S3.kit.tongueMat(col);
const flame=(K,sc,col)=>{const m=new K.T.Mesh(tongueG(K,(Math.random()-.5)*.3,2,Math.random()*9),fmat(K,col));m.scale.setScalar(sc);m.castShadow=false;return m};

// a uniformed body: Company 8 bunker gear (coat + reflective bands) or plain clothes
function body(K,o){const {g,b}=person(K,{top:o.top,pants:o.pants||BLK,sleeve:o.sleeve||o.top,cuff:o.cuff||o.sleeve||o.top,hand:o.hand||o.skin||SK,skin:o.skin||SK,shoe:o.shoe||BOOT,hip:o.hip||.86,legH:o.legH||.82,neck:o.neck||.7,eye:o.eye||0x3a3a4a,eh:o.eh||.035,brow:o.brow||BLK,browTilt:o.browTilt??-.06,mouth:o.mouth||0xa06a5a,mw:o.mw||.06,bw:o.bw||.38,bd:o.bd||.23});return {g,b}}
// bunker gear: coat with stand-up collar, pale reflective bands round chest, sleeves and legs, a long coat skirt
function bunker(K,b,col=COAT,col2=COAT2,band=REFL){const bw=.4;b.body.add(K.box(bw+.04,.5,.27,col,0,.36,0),K.box(.3,.12,.27,col2,0,.62,-.01),K.box(bw+.06,.05,.28,band,0,.44,0),K.box(bw+.06,.05,.28,band,0,.18,0),K.box(.03,.5,.012,0x1e2026,0,.36,.141));
 for(const a of [b.aL,b.aR])a.add(K.box(.15,.05,.15,band,0,-.18,0));for(const f of [b.aLf,b.aRf])f.add(K.box(.135,.05,.135,band,0,-.14,0));
 for(const k of [b.lLk,b.lRk])if(k)k.add(K.box(.17,.05,.17,band,0,-.18,0));for(const l of [b.lL,b.lR])if(l)l.add(K.box(.2,.3,.21,col,0,-.15,0));
 S3.jj.coatTails(K,b,col,col2,.3,.42)}
// a pair of black gloves
function gloves(K,b,col=GLOVE){for(const f of [b.aLf,b.aRf])f.add(K.box(.12,.15,.12,col,0,-.38,0),K.box(.13,.06,.13,col,0,-.3,0))}


 // Shinra's bunker uniform: joined garment volumes built on the existing game joints.
function shinraLoft(K,parent,rows,color,n=12){
 const pos=[],ix=[],geo=new K.T.BufferGeometry();
 for(const [y,rx,rz,z=0,x=0] of rows)for(let i=0;i<n;i++){
  const a=(i+.5)/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
  pos.push(x+rx*Math.sign(c)*Math.pow(Math.abs(c),.70),y,z+rz*Math.sign(s)*Math.pow(Math.abs(s),.70));
 }
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
  const a=j*n+i,b=j*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c);
 }
 for(let i=1;i<n-1;i++)ix.push(0,i+1,i,(rows.length-1)*n,(rows.length-1)*n+i,(rows.length-1)*n+i+1);
 geo.setAttribute('position',new K.T.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();
 const mat=new K.T.MeshBasicMaterial({color});mat.userData.own=1;const m=new K.T.Mesh(geo,mat);m.castShadow=true;parent.add(m);return m;
}
function shinraBunker(K,b){
 const D=0x272b36,B=0x3d4552,BAND=REFL,INK=0x242831;
 const onlyRig=g=>g.children.slice().filter(m=>m.isMesh).forEach(m=>g.remove(m));
 onlyRig(b.body);
 shinraLoft(K,b.body,[[.58,.153,.094,-.01],[.546,.213,.135],[.465,.222,.145],[.34,.209,.14],[.225,.201,.139],[.07,.193,.129],[.015,.19,.127]],COAT,16);
 shinraLoft(K,b.body,[[.667,.115,.084,-.012],[.642,.135,.101,-.012],[.55,.150,.109,-.005]],B);
 const band=(p,rows)=>{
  // Full-width woven strips, raised a few millimeters from the tailoring, with muted reflection.
  // Keep the material's exact palette key for Company 8/Adolla recolors.
  const m=shinraLoft(K,p,rows.map(([y,x,z,oz,ox])=>[y,x+.008,z+.008,oz,ox]),BAND,16),v=new Float32Array(m.geometry.attributes.position.count*3);
  v.fill(.54);m.geometry.setAttribute('color',new K.T.BufferAttribute(v,3));
  m.material=m.material.clone();m.material.vertexColors=true;m.material.userData.own=1;
  return m;
 };
 band(b.body,[[.450,.223,.148],[.379,.216,.145]]);
 band(b.body,[[.176,.203,.139],[.108,.198,.135]]);
 for(const q of [-1,1]){
   const side=q<0?'L':'R',a=b['a'+side],fore=b['a'+side+'f'],l=b['l'+side],k=b['l'+side+'k'],ft=b['l'+side+'ft'];
   for(const p of [a,fore,l,k,ft])onlyRig(p);
   shinraLoft(K,a,[[.055,.087,.080],[.014,.107,.097],[-.069,.101,.094],[-.144,.090,.084],[-.25,.074,.075],[-.315,.058,.059]],COAT);
   shinraLoft(K,fore,[[.035,.059,.059],[0,.073,.074],[-.08,.079,.074],[-.169,.076,.070],[-.247,.068,.065],[-.275,.067,.064]],COAT);
   band(a,[[-.145,.091,.087],[-.212,.086,.082]]);
   band(fore,[[-.147,.079,.073],[-.216,.074,.069]]);
   shinraLoft(K,fore,[[-.248,.063,.059],[-.288,.063,.059],[-.315,.058,.052,.013],[-.368,.051,.048,.02],[-.397,.043,.039,.018]],GLOVE);
   shinraLoft(K,l,[[.055,.095,.104],[.00,.102,.106],[ -.104,.100,.097],[-.22,.089,.091],[-.355,.073,.081],[-.439,.067,.076]],COAT);
   shinraLoft(K,k,[[.042,.068,.076],[0,.078,.084],[-.10,.083,.083],[-.22,.077,.073],[-.297,.068,.066]],COAT);
   band(k,[[-.121,.083,.083],[-.190,.082,.080]]);
   shinraLoft(K,k,[[-.247,.071,.072],[-.294,.075,.073],[-.351,.069,.072],[-.424,.067,.069]],BOOT);
   shinraLoft(K,ft,[[.044,.063,.075,.001],[.025,.075,.113,.030],[-.012,.078,.133,.046],[-.035,.078,.139,.046]],BOOT);
   shinraLoft(K,ft,[[-.033,.077,.139,.046],[-.053,.076,.133,.047]],0x292a32);
 }
 const placket=K.box(.024,.49,.012,INK,0,.31,.145);placket.rotation.x=.014;b.body.add(placket);
 const bib=K.box(.064,.065,.014,B,-.102,.506,.135);b.body.add(bib);
 // Two short turnout-coat panels hinge at the waist. Leave the front open for high kick clearance.
 const panels=[];
 for(const sd of [-1,1]){
  const pivot=K.group();pivot.position.set(sd*.102,.044,-.142);b.body.add(pivot);
  shinraLoft(K,pivot,[[.01,.105,.041],[ -.08,.106,.041,-.007,sd*.021],[-.177,.104,.039,-.023,sd*.037],[-.235,.095,.034,-.036,sd*.041]],D);
  band(pivot,[[-.160,.108,.043,-.022,sd*.035],[-.229,.100,.038,-.035,sd*.041]]);
  panels.push(pivot);
 }
 b.shinraBunker=panels;
 // Use the physical boot sole, not a Box3 that would include cosmetic Adolla flames.
 b.hipY0=b.lL.position.y;b.legA=Math.abs(b.lLk.position.y);b.legB=Math.abs(b.lLft.position.y)+.053;
 let last=null,flow=0,skinJets;
 b.skinIdle=(f,t,dt)=>{
  // Cosmetic Adolla shoe flames belong to the root, not the physical leg. The
  // ground solver otherwise tries to lift the knees out of their glowing tips.
  if(f.skin==='shinra_adolla'){
   const trim=[b.lLk,b.lRk];
   trim.forEach(kn=>kn.children.forEach(m=>{if(m.userData.fx&&m.geometry?.type==='ConeGeometry')m.visible=false}));
   if(!skinJets){
    skinJets=[];
    for(const [i,sole] of [b.lLft,b.lRft].entries())for(let j=0;j<2;j++){
     const m=new K.T.Mesh(new K.T.ConeGeometry(.057,1,5),new K.T.MeshBasicMaterial({color:j?0xffb040:0xff6a1a,transparent:true,opacity:.55,depthWrite:false}));
     m.castShadow=false;m.receiveShadow=false;m.userData.fx=1;f.o.add(m);skinJets.push({m,sole,i:i*2+j});
    }
   }
   f.o.updateMatrixWorld(true);
   const q=f.o.getWorldQuaternion(new K.T.Quaternion()).invert();
   for(const {m,sole,i} of skinJets){
    const h=.15+.08*(.5+.5*Math.sin(t*12+i*1.8));
    const world=sole.localToWorld(K.V((i%2-.5)*.069,-.044,i%2?.055:.006));world.y=Math.max(.03,world.y)+h*.5;
    m.position.copy(f.o.worldToLocal(world));m.quaternion.copy(q);m.scale.set(1,h,1);
    m.material.opacity=.37+.12*Math.sin(t*9+i*1.8);
   }
  }


  const frame=Math.max(.001,dt||.016),speed=last?Math.min(11,Math.hypot(f.pos.x-last.x,f.pos.z-last.z)/frame):0;
  if(last)last.copy(f.pos);else last=f.pos.clone();
  flow+=(speed-flow)*(1-Math.exp(-11*frame));
  panels.forEach((p,i)=>{
   const leg=i?b.lR:b.lL,apart=i?1:-1;
   const rear=Math.max(0,leg.rotation.x);
   const steer=(f.pose?.twist||0)*.18;
   const target=.15+.075*flow+.60*rear+.30*(b.crS||0)+Math.sin(8*t+i*.7)*Math.min(.06,flow*.011);
   const a=1-Math.exp(-16*frame);
   p.rotation.x+=(Math.min(1.23,target)-p.rotation.x)*a;
   p.rotation.z+=(apart*(.11+.26*Math.abs(leg.rotation.x)+.35*(b.crS||0))+steer-p.rotation.z)*a;
  });
 };
}


function shinraFace(K,b){
 const h=b.head;
 // Replace only the stock head primitive and face bars; keep the head pivot/hair sockets.
 h.children.slice().filter(n=>n.isMesh).forEach(n=>h.remove(n));
 const skin=0xd9ae93,ink=0x55352e;
 function shaded(p,rows,base,n=16){
  const m=shinraLoft(K,p,rows,base,n),normal=m.geometry.attributes.normal,c=new Float32Array(normal.count*3);
  for(let i=0;i<normal.count;i++){
   const k=.81+.15*Math.max(0,normal.getZ(i))+.06*Math.max(0,normal.getY(i))-.045*normal.getX(i);
   c[i*3]=k;c[i*3+1]=k*.988;c[i*3+2]=k*.971;
  }
  m.geometry.setAttribute('color',new K.T.BufferAttribute(c,3));m.material.vertexColors=true;return m;
 }
 const face=shaded(h,[
  [.334,.057,.063,-.017],[.308,.102,.095,-.013],[.271,.122,.113,-.007],
  [.216,.130,.128,-.004],[.164,.130,.129,0],[.117,.124,.122,.007],
  [.075,.105,.108,.020],[.035,.075,.089,.028],[.013,.048,.065,.035],[.001,.034,.041,.034]
 ],skin,20);
 // The bridge originates within the solid collar and ends inside the jaw.
 const neck=shaded(b.body,[[.766,.070,.063,.001],[.739,.071,.067,-.010],[.711,.068,.062,-.018],
  [.690,.064,.053,-.025],[.667,.067,.057,-.025],[.626,.087,.074,-.013],[.597,.094,.076,-.010]],skin,16);
 b.neck=neck;b.shinraFace=face;
 const nc=neck.geometry.attributes.position,base=new Float32Array(nc.array),v=K.V(),turned=K.V();
 const oldIdle=b.skinIdle;
 b.skinIdle=(f,t,dt)=>{
  if(oldIdle)oldIdle(f,t,dt);
  // Blend the upper neck vertebrae into the moving jaw pivot, not the collar.
  for(let i=0;i<nc.count;i++){
   const x=base[i*3],y=base[i*3+1],z=base[i*3+2],u=clamp01((y-.646)/.100),w=u*u*(3-2*u);
   v.set(x,y,z);turned.copy(v).sub(h.position).applyQuaternion(h.quaternion).add(h.position);
   v.lerp(turned,w);nc.setXYZ(i,v.x,v.y,v.z);
  }
  nc.needsUpdate=true;
 };

 const faceProbe=new K.T.Mesh(face.geometry,new K.T.MeshBasicMaterial()),ray=new K.T.Raycaster(),inward=K.V(0,0,-1);
 const shape=(points,color,depth=.003)=>{
  const g=new K.T.BufferGeometry(),p=[],ix=[],ring=[];
  for(let i=0;i<points.length;i++){
   const a=points[i],z=points[(i+1)%points.length],steps=Math.max(1,Math.ceil(Math.hypot(a[0]-z[0],a[1]-z[1])/.017));
   for(let j=0;j<steps;j++)ring.push([a[0]+(z[0]-a[0])*j/steps,a[1]+(z[1]-a[1])*j/steps,a[2]+(z[2]-a[2])*j/steps]);
  }
  const dump=([x,y,fallback])=>{ray.set(K.V(x,y,.54),inward);const hit=ray.intersectObject(faceProbe,false)[0];p.push(x,y,hit?hit.point.z+depth:fallback);};
  const center=points.reduce((m,v)=>m.map((e,j)=>e+v[j]/points.length),[0,0,0]);dump(center);
  for(let i=0;i<ring.length;i++){dump(ring[i]);ix.push(0,i+1,(i+1)%ring.length+1);}
  g.setAttribute('position',new K.T.Float32BufferAttribute(p,3));g.setIndex(ix);
  const mat=new K.T.MeshBasicMaterial({color,side:K.T.DoubleSide});mat.userData.own=1;
  const m=new K.T.Mesh(g,mat);m.castShadow=false;h.add(m);return m;
 };

 for(const s of [-1,1]){
  shaded(h,[[.180,.015,.022,-.010,s*.126],[.168,.025,.025,-.009,s*.132],
   [.132,.023,.027,-.007,s*.134],[.111,.010,.017,-.009,s*.126]],0xc99982,10);
  shape([[s*.033,.169,.135],[s*.097,.188,.117],[s*.091,.156,.126],[s*.038,.151,.137]],0xffffff);
  shape([[s*.052,.174,.134],[s*.073,.180,.130],[s*.074,.154,.135],[s*.053,.151,.138]],0xd8202a,.005);
  shape([[s*.032,.190,.137],[s*.100,.210,.113],[s*.103,.194,.121],[s*.034,.175,.138]],ink);
 }
 shaded(h,[[.154,.012,.014,.118],[.123,.019,.022,.132],[.108,.017,.018,.137],[.101,.012,.009,.133]],0xc8937c,10);
 // A single subdued lip seam on the actual cheek surface, without separate teeth plates.
 const lips=new K.T.BufferGeometry(),lp=[],li=[];const mouthMat=new K.T.MeshBasicMaterial({color:0x8d6352,side:K.T.DoubleSide});
 mouthMat.userData.own=1;
 const lipProbe=new K.T.Mesh(face.geometry,new K.T.MeshBasicMaterial({side:K.T.DoubleSide}));
 for(let i=0;i<=18;i++){
  const u=i/9-1,x=.049*u,y=.065+.0045*u*u+.0015*u;
  const w=.0005+.0046*Math.pow(Math.max(0,1-u*u),.72);
  for(const yy of [y-w,y+w]){
   ray.set(K.V(x,yy,.54),inward);
   const pt=ray.intersectObject(lipProbe,false)[0];
   if(!pt)throw new Error('Shinra lip seam lies outside the cheek surface');
   lp.push(x,yy,pt.point.z+.0039);
  }
  if(i){const a=(i-1)*2;li.push(a,a+2,a+1,a+1,a+2,a+3);}
 }
 lipProbe.material.dispose();
 lips.setAttribute('position',new K.T.Float32BufferAttribute(lp,3));lips.setIndex(li);
 const seam=new K.T.Mesh(lips,mouthMat);seam.castShadow=false;seam.userData.speckOK=true;h.add(seam);
}

// ---------------- Shinra ----------------
F.shinra={height:1.72,build:K=>{const {g,b}=body(K,{top:COAT,pants:COAT,eye:0xd8202a,eh:.04,browTilt:-.22,mouth:0xf4f0e8,mw:.085,bw:.38});shinraBunker(K,b);
 shinraFace(K,b);
 // Connected charcoal crop with lifted crown, jagged forehead edge and over-ear temples.
 const H=K.group(),n=32,pos=[],ix=[],geo=new K.T.BufferGeometry();
 const fringe=[.251,.236,.267,.239,.268,.261,.274,.233,.264,.249,.272,.249,.265,.252,.267,.227,.246];
 for(let layer=0;layer<5;layer++)for(let i=0;i<n;i++){
   const a=i/n*Math.PI*2,c=Math.cos(a),x=Math.sin(a),f=(c+1)*.5;
   const fi=Math.max(0,Math.min(16,Math.round(x*8+8)));
   const edge=c>.45?fringe[fi]-.035*Math.max(0,Math.abs(x)-.60):c>-.36?.155+.025*Math.max(0,c):.143+.012*Math.abs(x);
   const rows=[[edge,.139,.132,-.010],[.274+.023*f,.150,.151,-.019],[.347+.017*f,.157,.158,-.035],[.399+.020*f,.118,.123,-.043],[.431,.057,.054,-.045]];
   const [y,rx,rz,z]=rows[layer],part=(layer===3||layer===4)?((i%5)-2)*.0035:0;
   pos.push(x*rx+.009*layer/4,y+part,c*rz+z);
 }
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n);}
 for(let i=1;i<n-1;i++)ix.push(0,i+1,i,4*n,4*n+i,4*n+i+1);
 geo.setAttribute('position',new K.T.Float32BufferAttribute(pos,3));geo.setIndex(ix);geo.computeVertexNormals();
 const color=new Float32Array(pos.length);
 for(let j=0;j<5;j++)for(let i=0;i<n;i++){const v=(j*n+i)*3,a=i/n*Math.PI*2,l=.55+j*.095+.14*Math.cos(a-.72)+.07*Math.cos(a*5+j*.71);color[v]=l*.89;color[v+1]=l*.94;color[v+2]=l;}
 geo.setAttribute('color',new K.T.BufferAttribute(color,3));
 const mat=new K.T.MeshBasicMaterial({color:0x262a34,vertexColors:true,side:K.T.DoubleSide});mat.userData.own=1;
 const shell=new K.T.Mesh(geo,mat);shell.castShadow=true;H.add(shell);
 // Roots begin inside the hair mass; only short angular tips break the silhouette.
 function lock(p,q,t,w,z,tone=0x21242c){
  const [px,py,pz]=p,[qx,qy,qz]=q,[tx,ty,tz]=t;
  const g=new K.T.BufferGeometry(),a=[px-w,py,pz,px+w,py,pz,qx-w*.76,qy,qz,qx+w*.76,qy,qz,qx,qy-.012,qz+z,tx,ty,tz];
  g.setAttribute('position',new K.T.Float32BufferAttribute(a,3));g.setIndex([0,1,4,0,4,2,1,3,4,2,4,5,4,3,5,0,2,5,1,5,3,0,5,1]);g.computeVertexNormals();
  const m=new K.T.MeshBasicMaterial({color:tone,side:K.T.DoubleSide});m.userData.own=1;const mesh=new K.T.Mesh(g,m);mesh.castShadow=true;H.add(mesh);
 }
 lock([-.063,.337,.041],[-.094,.416,.037],[-.144,.457,.050],.054,.024);
 lock([-.014,.348,.000],[.004,.442,.004],[.036,.493,.012],.048,.027);
 lock([.044,.343,-.034],[.065,.426,-.042],[.112,.474,-.048],.052,.029);
 lock([.047,.341,-.109],[.081,.420,-.136],[.139,.454,-.173],.051,.014);
 lock([-.051,.329,-.125],[-.077,.400,-.168],[-.116,.423,-.226],.041,.011);
 lock([.080,.318,-.103],[.125,.364,-.168],[.165,.366,-.198],.041,.012);
 lock([-.083,.307,-.086],[-.130,.347,-.128],[-.169,.344,-.156],.040,.012);
 lock([-.119,.289,.062],[-.146,.257,.077],[-.132,.179,.094],.013,.016);
 lock([.123,.282,.061],[.146,.250,.071],[.133,.165,.093],.014,.014);
 // A few black-on-charcoal pointed locks grow out of the front shell, above the brows.
 lock([-.073,.329,.090],[-.066,.279,.121],[-.070,.214,.112],.018,.016,0x222630);
 lock([-.026,.349,.090],[-.020,.288,.130],[-.026,.229,.127],.019,.014,0x292d37);
 lock([.032,.339,.093],[.048,.285,.125],[.055,.224,.118],.020,.013,0x242833);
 lock([.074,.311,.085],[.096,.258,.102],[.100,.203,.093],.014,.013,0x212630);
 b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// flames jetting from both soles (Devil's Footprints) for a while; o.col tints them (Adolla Burst = white-blue)
// the jets from his soles: they live in the world, not on the shin - each frame they sit under the sole and stream out
// AWAY from the way he is moving (straight down when he hovers, trailing back and down when he flies), so the fire
// always looks like it is pushing him, whatever his legs are doing
function feet(K,who,t0,dur,o={}){K.at(t0,()=>{const b=who.b;if(!b)return;const legH=b.legH||.7;const fs=[],UP=K.V(0,1,0);
 for(const k of [b.lLk,b.lRk]){if(!k)continue;const g=K.group();for(let i=0;i<5;i++){const m=flame(K,(o.s||.9)*(.75+i*.1),o.col);m.position.set((i%2-.5)*.07,0,((i>>1)-1)*.05);g.add(m)}g.userData.k=k;g.userData.sole=o.propulse?(k===b.lLk?b.lLft:b.lRft):null;if(o.propulse)g.userData.shinraJet=k===b.lLk?0:1;g.position.set(0,-50,0);K.add(g,()=>!!g.parent);fs.push(g)}
 const o0=who.o;let last=who.pos?who.pos.clone():null;const v=K.V(),dir=K.V(0,-1,0),tgt=K.V();
 K.add(K.group(),(e,dt)=>{const live=who.o===o0&&o0.parent;if(!live||e.t>dur){fs.forEach(g=>g.parent&&g.parent.remove(g));return false}
  if(who.pos&&last&&dt){v.copy(who.pos).sub(last).divideScalar(Math.max(dt,.001));last.copy(who.pos)}const sp=v.length();
  tgt.set(0,-1,0);if(sp>.6)tgt.addScaledVector(v,-Math.min(2.5,sp*.35)/sp);tgt.normalize();dir.lerp(tgt,1-Math.exp(-14*(dt||.016))).normalize();
  o0.updateMatrixWorld(true);const q=new K.T.Quaternion().setFromUnitVectors(UP,dir);const fade=o.propulse?.19:.15;const grow=Math.min(1,e.t/(o.propulse?.115:.12))*(e.t>dur-fade?Math.max(0,(dur-e.t)/fade):1);
  fs.forEach(g=>{const sole=g.userData.sole,u=g.userData.shinraJet;if(sole)sole.localToWorld(g.position.set(0,-.058,.055));else g.userData.k.localToWorld(g.position.set(0,-legH/2-.05,.03));g.quaternion.copy(q);const bias=sole?(u===0?1.13:.67+.33*clamp01((e.t-.25)/.22)):1;if(sole)g.userData.jetStrength=grow*bias;g.children.forEach((m,i)=>{m.scale.setScalar((o.s||.9)*(.75+i*.1)*grow*bias);m.scale.y*=(1+Math.sin(e.t*34+i*2)*.25)*(1+Math.min(1,sp*.12))})});
  if(Math.random()<(o.propulse?.18:.4))for(const g of fs){const s=glowBox(K,.06,.06,.06,o.col?0xc8f0ff:0xffb040,0,0,0,.9);s.position.copy(g.position).addScaledVector(dir,.3);K.add(s,(e2)=>{s.position.addScaledVector(dir,.02);s.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}return true})})}
// burning footprints left on the ground at take-off
function prints(K,p,f){for(const sd of [-1,1]){const q=p.clone().add(K.V(-f.z*sd*.12,0,f.x*sd*.12));K.scorch(q.setY(.03),.25);const m=flame(K,.35);m.position.copy(q);K.add(m,(e)=>{m.scale.y=.35*(1-e.t/1.2)*(1+Math.sin(e.t*30)*.3);return e.t<1.2})}}
// the corna sign: index and little finger up, the middle two folded
function corna(K,who,arm='aR',on=true){const fa=who.b&&who.b[arm+'f'];if(!fa)return;if(fa.userData.corna){fa.remove(fa.userData.corna);fa.userData.corna=null}if(!on)return;const g=K.group(K.box(.1,.08,.1,GLOVE,0,-.46,0),K.box(.026,.12,.026,GLOVE,-.035,-.55,0),K.box(.026,.1,.026,GLOVE,.038,-.54,0),K.box(.06,.035,.04,GLOVE,0,-.5,.05));fa.add(g);fa.userData.corna=g}
// a fire ring: a flat circle of flame tongues, standing up or lying flat
function fireRing(K,c,R,o={}){const g=K.group();g.position.copy(c);const col=o.col&&new K.T.Color(o.col),pts=[];for(let i=0;i<=40;i++){const a=i/40*6.2832+(o.spin||0);pts.push(K.V(Math.cos(a)*R,Math.sin(a)*R,0))}g.add(S3.kit.strip(K,pts,(o.s||.6)*.62,'rfire',col?[col.clone().multiplyScalar(.5).getHex(),o.col,col.clone().lerp(new K.T.Color(0xffffff),.7).getHex()]:S3.kit.FIRE,{seg:64}));if(o.q)g.quaternion.copy(o.q);return g}
// a big flame explosion: a dome of tongues bursting out + smoke
function blast(K,p,R=1.6,o={}){const c=o.col?new K.T.Color(o.col):null;S3.kit.blast(K,p,R*.95,.8,c?[c.clone().multiplyScalar(.5).getHex(),o.col,c.clone().lerp(new K.T.Color(o.col===0x8a1a10?0xff8a30:0xffffff),.7).getHex()]:S3.kit.FIRE,{nsmoke:7,smoke:[o.smoke||0x3a3434,0x6a605c,0xa09890]});
 S3.kit.flame(K,p.clone().setY(.02),R*1.8,R*1.5,1,{cols:c?[c.clone().multiplyScalar(.5).getHex(),o.col,c.clone().lerp(new K.T.Color(o.col===0x8a1a10?0xff8a30:0xffffff),.7).getHex()]:null});
 K.scorch(p.clone().setY(.03),R*.7)}
S3.shn={feet,prints,corna,fireRing,blast,flame,bunker,gloves,body,bunkerLoft:(K,b)=>shinraBunker(K,b),matchboxBuild:K=>matchboxBuild(K)};



function shinraSoleIgnite(K,me,f){
 const o=me.o,slots=[me.b.lLft,me.b.lRft],ups=K.V(0,1,0),q=new K.T.Quaternion();
 slots.forEach((sole,i)=>{
  if(!sole)return;
  const tongue=flame(K,.3),up=K.V(-f.x*.76,.46,-f.z*.76).normalize();
  tongue.userData.shinraSoleFlash=i;
  K.add(tongue,e=>{
   if(me.o!==o)return false;
   o.updateMatrixWorld(true);
   sole.localToWorld(tongue.position.set(0,-.064,.039));
   tongue.position.y=Math.max(.035,tongue.position.y);
   tongue.quaternion.copy(q.setFromUnitVectors(ups,up));
   const gain=e.t<.045?e.t/.045:Math.max(0,1-(e.t-.045)/.115);
   tongue.scale.set(.36*gain,.40*gain,.34*gain);
   return e.t<.16;
  });
 });
}

function shinraKickKeys(){return [
 [0,REST],[.10,{lean:.11,aR:0.27,aRz:0.13,aRf:-0.45,aL:-0.42,aLz:-0.21,aLf:-0.76}],
 [.226,{crouch:.21,lean:.36,twist:.16,look:-.12,aR:0.96,aRz:0.39,aRf:-0.43,aL:-0.75,aLz:-0.33,aLf:-1.13}],
 [.295,{crouch:.065,lean:.48,twist:.09,look:-.18,aR:1.3,aRz:0.43,aRf:-0.39,aL:-1.01,aLz:-0.38,aLf:-1.15},'in'],
 [.385,{lean:.66,twist:.12,lR:-.94,lRk:1.43,lL:.49,lLk:.23,look:-.29,aR:0.9,aRz:0.43,aRf:-0.65,aL:-1.62,aLz:-0.49,aLf:-0.58},'out'],
 [.49,{lean:.23,twist:-.17,lR:-1.31,lRk:.65,lL:.52,lLk:.76,look:-.15,aR:0.43,aRz:0.49,aRf:-0.91,aL:-1.26,aLz:-0.54,aLf:-1.39}],
 [.57,{lean:-.24,twist:-.24,lR:-1.62,lRk:.085,lL:.40,lLk:1.29,look:.11,aR:0.86,aRz:0.98,aRf:-0.34,aL:-0.97,aLz:-0.65,aLf:-1.29},'out'],
 [.64,{lean:-.19,twist:-.2,lR:-1.62,lRk:.07,lL:.48,lLk:1.32,look:.09,aR:0.72,aRz:1.02,aRf:-0.46,aL:-0.78,aLz:-0.66,aLf:-1.24}],
 [.77,{lean:.16,twist:-.06,lR:-.82,lRk:.82,lL:.22,lLk:.49,look:-.08,aR:0.24,aRz:0.84,aRf:-0.78,aL:-0.53,aLz:-0.85,aLf:-0.86}],
 [.945,{crouch:.16,lean:.27,look:-.12,aR:-0.15,aRz:0.71,aRf:-0.86,aL:-0.55,aLz:-0.75,aLf:-0.68}],
 [1.11,{crouch:.05,lean:.14,aR:0.64,aRz:0.3,aRf:-0.57,aL:-0.39,aLz:-0.34,aLf:-0.94}],
 [1.24,{crouch:0,lean:-.18,twist:.08,lL:-.27,lLk:.93,lR:.38,lRk:.6,look:.1,aR:-1.15,aRz:0.4,aRf:-0.84,aL:0.56,aLz:-0.58,aLf:-0.54}],
 [1.38,{lean:.09,lL:-.14,lLk:.31,lR:.08,lRk:.11,look:-.03,aR:-0.48,aRz:0.81,aRf:-0.66,aL:-0.36,aLz:-0.88,aLf:-0.61}],
 [1.51,{lean:.25,crouch:.14,look:-.12,aR:-0.29,aRz:0.66,aRf:-0.71,aL:-0.58,aLz:-0.79,aLf:-0.86}],[1.64,REST]
];}

// ---------- Shinra's own moves ----------
// Devil's Footprints (the card: Shinra flying low, flames pouring off his feet, grinning): his soles ignite, he blasts off
// the ground leaving two burning footprints, flies in low and drives a flaming flying kick into the enemy
MV.devils_footprints=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.7);feet(K,me,.19,1.02,{propulse:true});
 swing(K,me,shinraKickKeys(),{hold:.05,rate:32});K.at(.214,()=>{if(me.o===o0)shinraSoleIgnite(K,me,f)});
 K.at(.3,()=>{if(me.o===o0)prints(K,me.pos.clone(),f)});const spot=spotBy(K,me,foe,.85);S3.dk.dashTo(K,me,spot,.3,.32,1.2,.7);
 K.at(.62,()=>{const p=K.chest(foe);K.impact(.12,2.4);K.knock(foe,1.6,.4,.3);blast(K,p.clone().addScaledVector(f,-.2),.6);K.ring(p,0xffa040,.6,.25,.8)});K.hop(me,home,1.1,.4,.4);return .62};

// Rapid (the card: Shinra lunging forward, both hands reaching, flames behind him): short, crackling jets from his soles
// fling him round the enemy in three sharp zig-zag dashes, flame streaks hanging in the air, and back to his place - faster
MV.rapid=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,1.6);feet(K,me,0,1.3,{tilt:.9});const side=K.V(-f.z,0,f.x);
 const pts=[home.clone().addScaledVector(f,1.2).addScaledVector(side,1.1),home.clone().addScaledVector(f,2.0).addScaledVector(side,-1.0),home.clone().addScaledVector(f,.6).addScaledVector(side,.5)];
 swing(K,me,[[0,REST],[.15,{crouch:.25,lean:.45,aR:.9,aL:.9,aRf:-.3,aLf:-.3}],[1.1,{crouch:.2,lean:.4,aR:.9,aL:.9}],[1.35,REST]],{hold:.05,rate:24});
 let a=home.clone();pts.concat([home]).forEach((p,i)=>{const s=a.clone();K.at(.15+i*.28,()=>{if(me.o!==o0)return;me.face=Math.atan2(f.x,f.z);for(let j=0;j<5;j++)K.at(j*.03,()=>{const tr=glowBox(K,.08,.08,.5,0xffa040,0,0,0,.8);tr.position.copy(me.pos).add(K.V(0,.2,0));tr.lookAt(p.clone().setY(.2));K.add(tr,(e)=>{tr.material.opacity=.8*(1-e.t/.35);return e.t<.35})})});S3.dk.dashTo(K,me,p,.15+i*.28,.18,1.35);a=p});
 K.at(1.3,()=>{me.face=Math.atan2(f.x,f.z);K.aura(me,.4,.2,0xff9a3a,0xffe0a8)});return .4};

// Fire Soldier Bunker Gear (the card: Company 8 lined up in their gear): he snaps his coat collar up and claps the
// gloves tight; the pale reflective bands light up one after another and a cool, heat-proof shell settles round him
MV.bunker_gear=(K,me)=>{const o0=me.o;hold(K,me,1.3);swing(K,me,[[0,REST],[.2,{aR:-2.2,aRz:-.5,aRf:-2.2,aL:-2.2,aLz:.5,aLf:-2.2,look:.15}],[.55,{aR:-.6,aRz:-.6,aRf:-1.4,aL:-.6,aLz:.6,aLf:-1.4,look:0}],[.75,{aR:-.5,aRz:-.4,aRf:-1.6,aL:-.5,aLz:.4,aLf:-1.6,crouch:.05}],[1.1,REST]],{hold:.05,rate:22});
 K.at(.5,()=>{if(me.o!==o0)return;const c=K.chest(me);for(let i=0;i<4;i++)K.at(i*.07,()=>{const r=glowBox(K,.5,.06,.34,REFL,0,0,0,.85);r.position.copy(me.pos).add(K.V(0,.35+i*.32,0));r.quaternion.copy(me.o.quaternion);K.add(r,(e)=>{r.position.x=me.pos.x;r.position.z=me.pos.z;r.material.opacity=.85*(1-e.t/.4);return e.t<.4})});K.aura(me,.6,.3,0x6ab8e0,0xd0f0ff)});return .55};

// the devil's head of Corna: darkened flame shaped into a horned demon's skull with huge jaws - an upper jaw and a lower
// jaw on their own hinges, rows of fangs, glaring eyes, horns, and dark fire licking off every edge
function demonHead(K){const g=K.group(),D=0x9a1a12,D2=0x4a0a08,R=0xe0401a,FANG=0xffe8b0,BM=(c,o=.95)=>new K.T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:true});
 const bx=(w,h,d,c,x,y,z,p)=>{const m=new K.T.Mesh(w*h>.3||d>1?S3.kit.lump(w*1.08,h*1.15,d*1.08,.66):new K.T.BoxGeometry(w,h,d),BM(c));m.position.set(x,y,z);m.castShadow=false;(p||g).add(m);return m};
 const up=K.group(),lo=K.group();up.position.set(0,.2,-1.0);lo.position.set(0,.2,-1.0);g.add(up,lo);
 // skull and upper jaw: a wide wedge running forward to the snout, brow ridge, horns, eyes
 bx(2.6,1.3,1.4,D2,0,1.0,.2,up);bx(2.4,.4,2.4,D,0,.35,1.6,up);bx(2.2,.3,.5,D,0,.55,2.6,up);bx(2.7,.25,.5,R,0,1.55,.9,up);
 for(const sd of [-1,1]){{const ey=bx(.72,.2,.12,0xffd040,sd*.64,1.22,1.2,up);ey.rotation.z=sd*.42;const br=bx(.95,.26,.3,D2,sd*.66,1.42,1.22,up);br.rotation.z=sd*.42}{const hn=new K.T.TubeGeometry(new K.T.CatmullRomCurve3([K.V(sd*.85,1.4,.2),K.V(sd*1.5,2,.1),K.V(sd*1.75,2.8,.1),K.V(sd*1.35,3.6,.35)]),18,.3,8),A=hn.attributes.position,c=new K.T.CatmullRomCurve3([K.V(sd*.85,1.4,.2),K.V(sd*1.5,2,.1),K.V(sd*1.75,2.8,.1),K.V(sd*1.35,3.6,.35)]);for(let i=0;i<A.count;i++){const u=Math.floor(i/9)/18,q=c.getPoint(u),k=1-u*.97;A.setXYZ(i,q.x+(A.getX(i)-q.x)*k,q.y+(A.getY(i)-q.y)*k,q.z+(A.getZ(i)-q.z)*k)}const h1=new K.T.Mesh(hn,BM(D2));h1.castShadow=false;up.add(h1)}bx(.12,.9,1.8,D,sd*1.15,.4,1.5,up)}
 for(let i=0;i<9;i++){const x=-1.0+i*.25,big=i===1||i===7;const t=new K.T.Mesh(new K.T.ConeGeometry(big?.13:.09,big?.75:.42,4),BM(FANG));t.rotation.x=Math.PI;t.position.set(x,.1-(big?.3:.16),2.55-Math.abs(x)*.25);t.castShadow=false;up.add(t)}
 // lower jaw: a heavy bony slab with its own fangs pointing up
 bx(2.3,.35,2.4,D,0,-.25,1.5,lo);bx(2.0,.3,.4,D2,0,-.2,2.6,lo);for(const sd of [-1,1])bx(.12,.6,1.8,D2,sd*1.1,0,1.4,lo);
 for(let i=0;i<8;i++){const x=-.9+i*.257;const t=new K.T.Mesh(new K.T.ConeGeometry(.08,.38,4),BM(FANG));t.position.set(x,.12,2.45-Math.abs(x)*.25);t.castShadow=false;lo.add(t)}
 // inside the mouth: a glowing furnace of a throat and a forked tongue, so the open jaws read as a giant red mouth
 const throat=bx(2.0,1.6,.3,0xff7a2a,0,.2,.3);throat.material.opacity=.9;bx(.8,.12,1.6,0xe0402a,0,-.05,1.3,lo);
 // dark fire licking off the head
 const fl=[];for(let i=0;i<16;i++){const m=flame(K,.7+Math.random()*.5,i%3?0x7a140e:0xe0401a);const a=i/16*6.28;m.position.set(Math.cos(a)*1.3,1.4+Math.sin(a)*.5,.2+Math.sin(a)*.6);m.rotation.z=Math.cos(a)*.4;up.add(m);fl.push(m)}
 g.userData={up,lo,fl,throat};return g}
// Corna (the card: a vast red-black fire blast, Shinra flying above it; anime: flashing the Corna, Shinra's darkened
// flames take the shape of a devil's head that clamps its jaws on the enemy and blows up): he throws the sign up by his
// grin and stamps; black-red fire tears out of his soles and races across the ground, rears up round the enemy as a
// giant horned devil's head with its jaws gaping - the jaws slam shut on the enemy - and the whole head explodes
MV.corna=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.7);
 const SIGN={aR:-2.0,aRz:-.4,aRf:-2.4,look:.1,twist:.2};
 swing(K,me,[[0,REST],[.2,SIGN],[.5,{aR:-2.05,aRz:-.4,aRf:-2.45,look:.15,twist:.2}],[.64,{crouch:.42,lean:.3,aR:.55,aL:.55,lL:-.35,lR:.35,lLk:.6,lRk:.6}],
  [.82,{crouch:0,lean:-.05,aR:.8,aRz:.3,aL:.8,aLz:-.3,lR:-1.0,lRk:1.3,lL:.35,lLk:1.4,look:-.1},'out'],[1.05,{lean:-.2,lR:-1.2,lRk:1.6,lL:.3,lLk:1.5,aR:.9,aL:.9}],
  [1.18,{lean:-.45,lR:-1.65,lRk:0,lL:.25,lLk:1.7,aR:1.05,aRz:.45,aL:1.05,aLz:-.45,look:.15},'out'],[1.4,{lean:-.2,crouch:.3,lR:-.6,lRk:1.2,lL:-.4,lLk:1.2,aR:.6,aL:.6}],[1.62,{lean:.05,crouch:.12,lR:-.15,lRk:.5,lL:.1,lLk:.6,aR:.4,aRz:.3,aL:.4,aLz:-.3}],
  [1.78,{crouch:.34,lean:.2,lR:0,lL:0,lRk:1.89,lLk:1.89,aR:.25,aL:.25},'out'],[2.0,{aR:-1.55,aRz:-.05,aRf:-.2,twist:-.25,lean:.12,crouch:.16,lRk:1.27,lLk:1.27}],[2.3,{aR:-1.55,aRz:-.05,aRf:-.2,twist:-.25,lean:.1}],[2.6,REST]],{hold:.05,rate:24});
 K.at(.15,()=>{if(me.o===o0)corna(K,me,'aR',true)});K.at(.6,()=>{if(me.o===o0)corna(K,me,'aR',false)});
 K.at(2.02,()=>{if(me.o===o0){delete me.pose.lRk;delete me.pose.lLk}});K.at(1.92,()=>{if(me.o===o0)corna(K,me,'aR',true)});K.at(2.45,()=>{if(me.o===o0)corna(K,me,'aR',false)});
 // stamp off the ground on his sole jets, arc up and over, and drive a flaming kick into the enemy
 feet(K,me,.66,1.2,{s:.85,col:0x8a1a10});K.at(.72,()=>{if(me.o!==o0)return;prints(K,me.pos.clone(),f);K.impact(.05,1.2);K.dust(me.pos.clone(),2,.4,0x3a2a24,1)});
 K.hop(me,spotBy(K,me,foe,.8),.72,.46,1.75);
 K.at(.95,()=>{if(me.o!==o0)return;const ft=me.b&&me.b.lRk;if(!ft)return;const fl=flame(K,.55,0xe0401a);ft.add(fl);fl.position.set(0,-.42,.05);K.add(fl,(e)=>{fl.scale.y=(1+Math.sin(e.t*34)*.3)*(e.t<.35?1:Math.max(0,1-(e.t-.35)/.15));if(e.t>=.5){ft.remove(fl);return false}return true})});
 K.at(1.18,()=>{const p=K.chest(foe);K.impact(.14,2.6);K.knock(foe,.5,.25,.1);blast(K,p.clone().addScaledVector(f,-.2),.75,{col:0x8a1a10,ring:0xff3a2a});K.ring(p,0xff5a2a,.6,.25,.8)});
 K.hop(me,home,1.26,.52,.75);
 const hd=demonHead(K),{up,lo,fl}=hd.userData;let go=false;
 K.at(1.24,()=>{go=true;const c=foe.pos.clone();const Y=(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4;const cd=K.V(Math.sin(Y),0,Math.cos(Y));const fd=cd.clone().multiplyScalar(.75).addScaledVector(f,-.25).normalize();hd.position.copy(c).addScaledVector(fd,-1.7).setY(.05);hd.rotation.y=Math.atan2(fd.x,fd.z);hd.scale.setScalar(.01);
  K.add(hd,(e)=>{const t=e.t;const s=t<.3?ease(t/.3):t<.55?1:t<.6?1.05:1;hd.scale.setScalar(Math.max(.01,s*.95));hd.userData.throat.material.opacity=.9*(.75+.25*Math.sin(t*20));
   const open=t<.3?ease(t/.3):t<.42?1:Math.max(0,1-(t-.42)/.08);up.rotation.x=-.95*open;lo.rotation.x=.3*open;fl.forEach((m,i)=>m.scale.y=(.7+.3*Math.sin(t*28+i))*(1+(t>.5?(t-.5)*2:0)));
   if(t>.5&&!hd.userData.bit){hd.userData.bit=1;K.impact(.16,3);K.flag(foe,'hold',.5);foe.vel.set(0,0,0);K.pose(foe,{crouch:.3,lean:.3},.5)}return t<.72})});
 K.lamp(0xd8281a,(e)=>e.t<2.85&&[K.chest(foe),e.t<1.2?0:e.t<1.8?(e.t-1.2)*.8:Math.max(0,.5-(e.t-1.96)*.6)],.7);
 K.at(1.96,()=>{const p=foe.pos.clone().add(K.V(0,1,0));K.impact(.28,4.6);K.knock(foe,2.4,.9,.6);blast(K,p,3.4,{smoke:0x1a1010,ring:0xff3a2a});blast(K,p.clone().add(K.V(0,1.2,0)),2.6,{col:0x8a1a10,smoke:0x241414});burnAt(K,foe.pos.clone().setY(.03),1.8,2.2);for(let i=0;i<12;i++)K.at(i*.02,()=>K.dust(p.clone().add(K.V((Math.random()-.5)*3,-.6,(Math.random()-.5)*3)),2,.4,0x3a2a24,1.4))});
 return 1.96};

// Adolla Burst (the card: Shinra streaking past in a trail of white-blue light, the enemy blown back): his flames turn
// white-blue, his eyes flare, he crouches - and crosses the stage almost at the speed of light, a white-blue streak with
// afterimages, kicking straight through the enemy
MV.adolla_burst=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),home=me.pos.clone();hold(K,me,2.1);const BL=0x8ad8ff;feet(K,me,0,1.6,{col:BL,s:1.1});
 swing(K,me,[[0,REST],[.3,{crouch:.4,lean:.5,aR:.8,aL:.8,lL:-.6,lR:.5,look:-.2}],[.85,{crouch:.42,lean:.55,aR:.9,aL:.9,look:-.25}],[.95,{crouch:0,lean:.2,lR:-1.5,lRk:-.1,lL:.4,aR:1.0,aRz:.5,aL:1.0,aLz:-.5},'out'],[1.4,REST]],{hold:.05,rate:28});
 K.at(.3,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);for(const sd of [-1,1]){const g=glowBox(K,.05,.025,.02,0xd8f4ff,0,0,0,.95);K.add(g,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);g.position.copy(me.b.head.localToWorld(K.V(sd*.065,.15,.15)));g.quaternion.copy(me.o.quaternion);return e.t<.9})}K.aura(me,.7,.4,0x6ab8f0,0xe0f6ff)});
 const past=foe.pos.clone().addScaledVector(f,1.4).addScaledVector(K.V(f.z,0,-f.x),.6);K.at(.92,// he blasts past at the enemy's shoulder (not through its body)
 ()=>{if(me.o!==o0)return;const a=me.pos.clone();for(let i=0;i<6;i++){const p=a.clone().lerp(past,i/6);K.at(i*.012,()=>{if(me.o===o0)after(K,me,.35,.5,.6)})}for(let i=0;i<10;i++){const s=glowBox(K,.08,.08,1,i%2?BL:WHITE,0,0,0,.9);s.position.copy(a.clone().lerp(past,.5)).add(K.V(0,.3+Math.random()*1.3,0));s.scale.z=a.distanceTo(past);s.lookAt(past.clone().setY(s.position.y));K.add(s,(e)=>{s.material.opacity=.9*(1-e.t/.4);s.scale.x=s.scale.y=1-e.t;return e.t<.4})}});
 S3.dk.dashTo(K,me,past,.92,.1,1.6);K.at(.96,()=>{const p=K.chest(foe);K.impact(.22,3.6);K.knock(foe,2.2,.6,.5);blast(K,p,1.2,{col:BL,ring:BL,smoke:0x3a4a5a});K.ring(p,0xc8f0ff,1.2,.3,.8)});
 K.lamp(0x6ab8ff,(e)=>e.t<1.8&&[K.chest(me),e.t<.3?0:e.t<1?(e.t-.3)*.6:Math.max(0,.42-(e.t-1)*.5)],.5);K.at(1.45,()=>{if(me.o===o0)me.face=Math.atan2(-f.x,-f.z)});K.hop(me,home,1.55,.45,.6);K.at(1.85,()=>{me.face=Math.atan2(f.x,f.z)});return .96};

// Rapid: Full Throttle (the card: Shinra's foot blazing inside rings of fire): he winds his right leg back, fire spins up
// it in rings, the jets roar - and he whips a full-power flaming roundhouse that launches a wheel of fire into the enemy
MV.full_throttle=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.8);feet(K,me,0,1.4,{s:1.2});
 swing(K,me,[[0,REST],[.25,{twist:.3,lean:-.05,lR:.8,lRk:1.2,aR:-.5,aRz:.5,aL:-.8,aLz:-.6,crouch:.15,look:-.05}],[.75,{twist:.38,lean:-.1,lR:.9,lRk:1.3,aR:-.5,aRz:.5,aL:-.8,aLz:-.6,crouch:.18,look:-.05}],[.92,{twist:-.35,lean:-.25,lR:-1.6,lRk:.1,aR:.4,aRz:.8,aL:-.7,aLz:-.7,crouch:.05},'out'],[1.4,REST]],{hold:.05,rate:28});
 for(let i=0;i<4;i++)K.at(.25+i*.12,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const k=me.b.lRk;if(!k)return;const r=fireRing(K,K.V(0,0,0),.22,{n:10,s:.28});k.add(r);r.position.set(0,-.1-i*.09,0);r.rotation.x=Math.PI/2;K.add(K.group(),(e)=>{r.rotation.z+=.3;if(e.t>.6||me.o!==o0){r.parent&&r.parent.remove(r);return false}return true})});
 K.at(.92,()=>{if(me.o!==o0)return;const c=K.chest(me).addScaledVector(f,.6);const q=new K.T.Quaternion().setFromUnitVectors(K.V(0,0,1),f);const r=fireRing(K,c,.7,{n:18,s:.55,q});const tg=K.chest(foe);K.add(r,(e)=>{const k=clamp01(e.t/.25);r.position.lerpVectors(c,tg,k);r.scale.setScalar(1+k*.6);r.rotateZ(.25);return k<1})});
 K.at(1.17,()=>{const p=K.chest(foe);K.impact(.18,3.2);K.knock(foe,2.0,.5,.4);blast(K,p,1.3);K.ring(p,0xffb040,1.1,.3,.8)});return 1.17};

// Hysterical Strength (the card: a figure lit in blue-violet fire, eyes blazing - "the press of death"): Shinra drops
// into a crouch, his grin goes wide, eyes flare, and a cold blue-violet flame rolls up over his whole body, power surging
MV.hysterical_strength=(K,me)=>{const o0=me.o;hold(K,me,1.6);swing(K,me,[[0,REST],[.25,{crouch:.35,lean:.35,look:-.3,aR:-.4,aRz:-.6,aRf:-1.3,aL:-.4,aLz:.6,aLf:-1.3}],[1.0,{crouch:.38,lean:.35,look:-.35,aR:-.4,aRz:-.65,aRf:-1.35,aL:-.4,aLz:.65,aLf:-1.35}],[1.35,REST]],{hold:.05,rate:20});
 K.at(.3,()=>{if(me.o!==o0)return;const B=0x9a8aff;for(let i=0;i<14;i++)K.at(i*.05,()=>{if(me.o!==o0)return;const m=flame(K,.6+Math.random()*.4,B);const a=Math.random()*6.28;const p=me.pos.clone().add(K.V(Math.cos(a)*.3,Math.random()*1.2,Math.sin(a)*.3));m.position.copy(p);K.add(m,(e)=>{m.position.y=p.y+e.t*.8;m.scale.y=(1-e.t/.5);return e.t<.5})});
  for(const sd of [-1,1]){const g=glowBox(K,.05,.03,.02,0xe8e0ff,0,0,0,.95);K.add(g,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);g.position.copy(me.b.head.localToWorld(K.V(sd*.065,.15,.15)));g.quaternion.copy(me.o.quaternion);return e.t<.9})}K.aura(me,.7,.4,0x7a6af0,0xe8e0ff)});
 K.lamp(0x7a6aff,(e)=>e.t<1.5&&[K.chest(me),e.t<.3?0:e.t<1?(e.t-.3)*.5:Math.max(0,.35-(e.t-1)*.7)],.4);return .5};

// Adolla Link (the card: Shinra crouched before a black sun, a shadow of himself rising behind it): the light dims, a
// black sun with a burning rim opens high behind him, and a pitch-black double of Shinra rises out of his shadow, wild
// and grinning, standing over him like a guard before it sinks away
MV.adolla_link=(K,me,foe)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,2.1,0);hold(K,me,2.1);swing(K,me,[[0,REST],[.3,{crouch:.45,lean:.25,look:.25,aR:-.4,aRf:-1.0,aL:-.4,aLf:-1.0}],[1.7,{crouch:.45,lean:.25,look:.1,aR:-.4,aRf:-1.0,aL:-.4,aLf:-1.0}],[2.0,REST]],{hold:.05,rate:18});
 const C=X.toCam(),back=C.clone().setY(0).normalize();
 // the black sun with its burning gold rim, low behind him
 K.at(.15,()=>{if(me.o!==o0)return;const c=me.pos.clone().addScaledVector(back,-2.2).setY(1.75);const sun=K.group(),disc=X.mesh(new K.T.CircleGeometry(1.5,48),K.BM(0x040406,1)),cor=X.sprite('halo',5.4,5.4,[0xff9a18,0xffe8a0],{o:.95,ro:1});cor.quaternion.identity();cor.position.z=-.03;const rim=X.mesh(new K.T.RingGeometry(1.48,1.62,64),K.BM(0xffe9b0,1));rim.position.z=.004;sun.add(cor,disc,rim);disc.renderOrder=2;rim.renderOrder=2;sun.position.copy(c);
  K.add(sun,(e)=>{sun.quaternion.copy(K.s.cam.quaternion);const k=Math.min(1,e.t/.4,(1.75-e.t)/.25);sun.scale.setScalar(Math.max(.01,k)*(1+.015*Math.sin(e.t*11)));return e.t<1.75})});
 // the double from the other side: one thin black figure with long hanging arms and white eyes, rising out of his back
 const body=[[-.05,2.34],[.02,2.62],[.07,2.34],[.15,2.22],[.13,2.04],[.05,1.94],[.09,1.86],[.36,1.8],[.52,1.58],[.62,1.2],[.54,.86],[.66,.66],[.6,.42],[.53,.6],[.49,.4],[.45,.62],[.39,.46],[.42,.82],[.48,1.18],[.38,1.46],[.24,1.56],[.2,1.2],[.15,.92],[.24,.5],[.14,.0],[.0,-.3],[-.14,.0],[-.24,.5],[-.15,.92],[-.2,1.2],[-.24,1.56],[-.38,1.46],[-.48,1.18],[-.42,.82],[-.39,.46],[-.45,.62],[-.49,.4],[-.53,.6],[-.6,.42],[-.66,.66],[-.54,.86],[-.62,1.2],[-.52,1.58],[-.36,1.8],[-.09,1.86],[-.05,1.94],[-.13,2.04],[-.15,2.22]];
 K.at(.38,()=>{if(me.o!==o0)return;const T=K.T,sh=new T.Shape();body.forEach((p,i)=>i?sh.lineTo(...p):sh.moveTo(...p));const geo=new T.ShapeGeometry(sh),g=K.group(),lit=X.mesh(geo,K.BM(0xf4ead8,.95)),blk=X.mesh(geo.clone(),K.BM(0x1e1924,1)),eyes=[-.055,.055].map(x=>{const q=X.mesh(new T.CircleGeometry(.026,10),K.BM(0xffffff,1));q.position.set(x,2.15,.03);return q});lit.scale.set(1.075,1.02,1);lit.position.set(0,-.015,-.02);lit.renderOrder=3;blk.renderOrder=4;for(const q of eyes)q.renderOrder=5;g.add(lit,blk,...eyes);const base=me.pos.clone().addScaledVector(back,-.8);
  K.add(g,(e)=>{if(me.o!==o0)return false;const k=ease(clamp01(e.t/.45)),out=ease(clamp01((e.t-1.15)/.3));g.rotation.y=X.yaw();g.position.copy(base).setY(-1.2+1.95*k-2.4*out);const s=.92*(.6+.4*k)*(1-.3*out);g.scale.set(s*(1+.012*Math.sin(e.t*9)),s,s);return e.t<1.45})});
 K.lamp(0xffd890,(e)=>e.t<1.9&&[me.pos.clone().addScaledVector(back,-1.6).add(K.V(0,2.4,0)),Math.min(.4,e.t*.6,(1.9-e.t)*.8)],.4);return .6};

// Matchbox (the card: Company 8's armoured fire engines, white cross on the doors): the dark armoured six-wheeler roars in
// behind Shinra with its warning lamps turning, stops, crew-door banging; then it pulls away again - Company 8 is on
// the move, everyone faster
// the Matchbox (Company 8's special armoured fire engine, as in the anime): a squat armoured truck of flat, angled
// grey-brown plates - a long sloping bonnet with the Company 8 cross painted on it in white, a short slit windscreen
// behind a bar guard, a raised armoured cabin with a domed hatch and a lookout box on the roof, a row of red warning
// lamps over the windscreen, round headlamps, a heavy grille of upright bars, the company number on the cabin sides,
// gear boxes strapped along the flanks, six big knobbly tyres
function matchboxBuild(K){const g=K.group(),C=0x5e5650,C2=0x4c4540,C3=0x3e3834,W=0xece4d4;const bx=(w,h,d,c,x,y,z,rx=0,rz=0)=>{const m=K.box(w,h,d,c,x,y,z);m.rotation.x=rx;m.rotation.z=rz;g.add(m);return m};
 // chassis, lower hull, armoured body (front is +z)
 bx(2.5,.45,6.4,0x24221f,0,.75,0);bx(2.6,1.1,6.0,C,0,1.45,-.2);
 // the cabin: a raised armoured box over the middle/back, plates leaning in at the top
 bx(2.5,1.25,3.4,C,0,2.6,-1.1);bx(2.2,.35,3.0,C2,0,3.38,-1.2);for(const sd of [-1,1])bx(.18,1.2,3.4,C2,sd*1.22,2.6,-1.1,0,sd*.18);
 // roof: domed hatch + lookout box with a slit
 {const d=K.cyl(.45,.55,.25,C2,-.3,3.68,-.6,10);g.add(d);const d2=K.ball(.42,C2,-.3,3.8,-.6,1);d2.scale.y=.5;g.add(d2);bx(.8,.45,.7,C2,.55,3.78,-1.9);bx(.6,.08,.04,0x141414,.55,3.82,-1.54)}
 // windscreen: a sloped plate with a slit window and a bar guard over it
 bx(2.4,.9,.2,C2,0,2.45,.72,-.45);bx(2.0,.3,.05,0x2a3a44,0,2.5,.84,-.45);for(let i=0;i<5;i++)bx(.05,.6,.05,0x2a2622,-.8+i*.4,2.5,.93,-.45);
 // red warning lamps in a row above the windscreen
 const L=[];for(let i=0;i<6;i++){const l=glowBox(K,.16,.12,.14,0xff3a2a,-.75+i*.3,3.05,.58,.9);g.add(l);L.push(l)}
 // bonnet: a long sloping armoured plate with the Company 8 cross (a cross whose arm ends are notched) in white
 bx(2.5,.3,2.4,C,0,2.05,2.0,.22);{const cr=K.group();cr.position.set(0,2.2,2.05);cr.rotation.x=.22;g.add(cr);const p=(w,d,x,z)=>{const m=K.box(w,.02,d,W,x,0,z);cr.add(m)};p(.9,.26,0,0);p(.26,.9,0,0);for(const [x,z] of [[-.45,0],[.45,0],[0,-.45],[0,.45]]){const vert=x===0;p(vert?.4:.12,vert?.12:.4,x,z)}}
 // nose: grille of upright bars, headlamps, bumper, plate
 bx(2.3,.9,.2,C3,0,1.4,3.05);for(let i=0;i<9;i++)bx(.08,.75,.08,0x1e1c1a,-.96+i*.24,1.4,3.17);for(const sd of [-1,1]){const h=K.cyl(.14,.14,.1,0xd8d0b0,sd*1.0,1.95,3.0,10);h.rotation.x=Math.PI/2;g.add(h);g.add(glowBox(K,.16,.16,.04,0xfff4d0,sd*1.0,1.95,3.06,.8))}
 bx(2.7,.22,.3,0x2a2622,0,.85,3.25);bx(.7,.18,.03,W,0,.85,3.41);
 // flanks: the number 08 in white, louvres, strapped gear boxes and jerry cans
 for(const sd of [-1,1]){const x=sd*1.32;const num=K.group();num.position.set(sd*1.36,2.6,-.4);num.rotation.y=sd*Math.PI/2;g.add(num);const st=(w,h,dx,dy)=>num.add(K.box(w,h,.03,W,dx,dy,0));{const o=-.3;st(.09,.7,o-.17,0);st(.09,.7,o+.17,0);st(.43,.09,o,.31);st(.43,.09,o,-.31)}{const o=.3;st(.09,.7,o-.17,0);st(.09,.7,o+.17,0);st(.43,.09,o,.31);st(.43,.09,o,-.31);st(.43,.09,o,0)}
  for(let i=0;i<4;i++)bx(.04,.06,.7,C3,x,1.8-i*.12,1.4);bx(.3,.5,1.0,0x3a3430,sd*1.42,1.5,-1.6);bx(.25,.45,.35,0x5a4a2a,sd*1.42,1.5,-.6);bx(.25,.45,.35,0x5a4a2a,sd*1.42,1.5,-2.6)}
 // six big knobbly tyres with hubs
 for(const z of [2.1,-.9,-2.4])for(const sd of [-1,1]){const w=K.cyl(.62,.62,.45,0x141414,sd*1.2,.62,z,14);w.rotation.z=Math.PI/2;g.add(w);for(let k=0;k<10;k++){const a=k/10*6.28;bx(.47,.1,.1,0x1e1e1e,sd*1.2,.62+Math.sin(a)*.62,z+Math.cos(a)*.62,a)}const h=K.cyl(.26,.26,.47,0x6a625a,sd*1.21,.62,z,8);h.rotation.z=Math.PI/2;g.add(h)}
 g.userData.lamps=L;g.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=true;m.receiveShadow=false}});return g}
MV.matchbox=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:.08,twist:.12}],[1.1,{lean:.12,twist:-.15,lL:-.18,lR:.14}],[1.9,{lean:.08,lL:-.12,lR:.1}],[2.5,{}]],{own:true});const o0=me.o,f=fwd(K,me);hold(K,me,2.6);const side=K.V(-f.z,0,f.x);if(side.dot(K.V(-1,0,-1))<0)side.negate();
 const tr=matchboxBuild(K);const stop=me.pos.clone().addScaledVector(side,5.2).addScaledVector(f,.4),a=stop.clone().addScaledVector(f,-14),b2=stop.clone().addScaledVector(f,16);tr.position.copy(a);tr.rotation.set(0,Math.atan2(f.x,f.z),0);
 K.add(tr,(e)=>{const t=e.t;if(t<1.0){tr.position.lerpVectors(a,stop,ease(t/1.0))}else if(t<1.9){tr.position.copy(stop);tr.rotation.x=t<1.15?Math.sin((t-1)*40)*.01:0}else{const k=(t-1.9)/1.1;tr.position.lerpVectors(stop,b2,k*k)}tr.userData.lamps.forEach((l,i)=>l.material.opacity=.4+.5*(Math.sin(t*10+i*3.14)>0?1:0));if(t<1||t>1.9)if(Math.random()<.4)K.dust(tr.position.clone().addScaledVector(f,-2.4).setY(.1),1,.3,0x8a7a62,.8);return t<3});
 swing(K,me,[[0,REST],[.9,{look:-.1,twist:.5}],[1.2,{aR:-2.6,aRz:-.4,aRf:-.3,twist:.5}],[1.7,{aR:-2.6,aRz:-.4,aRf:-.3,twist:.5}],[2.0,REST]],{hold:.05,rate:18});K.at(1.1,()=>{if(me.o===o0){K.aura(me,.5,.3,0xffa040,0xffe8c0);K.impact(.04,1)}});return .6};

// ---------- friends ----------
const fIn=(K,me,foe,fig,d=1.1,t=.5)=>{const n=enter(K,fig,beside(K,me,foe,3.0),beside(K,me,foe,d),0,t,22);n.full=true;return n};
// a plain body with bunker gear on top: used for Obi, Hinawa
F.obi={height:1.95,build:K=>{const SKo=0xd8a882;const {g,b}=body(K,{top:0x1a1a1e,pants:COAT,skin:SKo,hand:SKo,eye:0x2a2a2a,browTilt:-.15,mouth:0x7a4a3a,bw:.48,bd:.28});
 b.body.add(K.box(.5,.5,.29,0x1a1a1e,0,.36,0),K.box(.22,.16,.02,SKo,-.12,.52,.146),K.box(.22,.16,.02,SKo,.12,.52,.146));for(const a of [b.aL,b.aR])a.add(K.box(.2,.32,.2,SKo,0,-.12,0));for(const fa of [b.aLf,b.aRf])fa.add(K.box(.16,.34,.16,SKo,0,-.16,0));
 // Obi's hair: short and black, cropped close at the sides and back, thicker on top and pushed up off the brow in short spikes
 const H=K.group(cap(K,0x1a1a1a,1.04,.27));for(let i=0;i<8;i++){const x=-.11+i*.031;H.add(strand(K,i%2?0x1a1a1a:0x26262a,[[x,.32,.09],[x*1.1,.38,.12],[x*1.15,.4,.06]],.05,.012))}for(let i=0;i<7;i++){const a=-1.3+i/6*2.6;H.add(strand(K,0x1a1a1a,[[Math.sin(a)*.13,.36,-Math.cos(a)*.08],[Math.sin(a)*.15,.38,-Math.cos(a)*.13],[Math.sin(a)*.16,.33,-Math.cos(a)*.16]],.05,.015))}for(const sd of [-1,1])H.add(K.box(.02,.1,.16,0x1a1a1a,sd*.142,.2,-.02));b.hair=H;b.head.add(H);b.head.add(K.box(.1,.012,.012,0x7a4a3a,0,.045,.142));g.userData.b=b;return g}};
F.hinawa={height:1.84,build:K=>{const {g,b}=body(K,{top:COAT,pants:COAT,eye:0x5a3a20,browTilt:0,bw:.37});bunker(K,b);gloves(K,b);
 b.head.add(K.box(.09,.06,.012,0x1a1a1a,-.065,.155,.15),K.box(.09,.06,.012,0x1a1a1a,.065,.155,.15),K.box(.075,.045,.013,0xd8e8f0,-.065,.155,.151),K.box(.075,.045,.013,0xd8e8f0,.065,.155,.151),K.box(.04,.012,.012,0x1a1a1a,0,.165,.152));
 const H=K.group(cap(K,0x6a4a2a,1.06,.3));for(let i=0;i<8;i++){const x=-.12+i*.034;H.add(strand(K,0x6a4a2a,[[x,.32,.1],[x*1.15,.25,.17],[x*1.2,.17,.17]],.05,.02))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.tamaki={height:1.6,build:K=>{const {g,b}=body(K,{top:COAT,pants:COAT,eye:0x6a4aa8,eh:.04,mouth:0xc06a6a,bw:.34,bd:.21,legH:.807});bunker(K,b);gloves(K,b);
 const H=K.group(cap(K,0x1a1a22,1.06,.28));for(const sd of [-1,1])H.add(strand(K,0x1a1a22,[[sd*.08,.3,-.08],[sd*.2,.25,-.15],[sd*.26,.0,-.12],[sd*.27,-.2,-.06]],.07,.03));for(let i=0;i<7;i++){const x=-.1+i*.034;H.add(strand(K,0x22222c,[[x,.32,.1],[x*1.2,.24,.17],[x*1.3,.14,.17]],.05,.015))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.sho={height:1.62,build:K=>{const SKs=0xf4ecec;const {g,b}=body(K,{top:0xe8e8ec,pants:0xe8e8ec,sleeve:0xe8e8ec,skin:SKs,hand:SKs,eye:0xf03a8a,eh:.045,mouth:0xf4f0e8,mw:.07,bw:.34,bd:.21,shoe:0xe0e0e4});
 b.body.add(K.box(.38,.52,.25,0xeceef0,0,.34,0),K.box(.3,.12,.26,0xd8dce0,0,.62,0));S3.jj.coatTails(K,b,0xeceef0,0xd8dce0,.4,.5);
 const H=K.group(cap(K,0xf0f0f4,1.08,.3));for(let i=0;i<9;i++){const x=-.13+i*.033;H.add(strand(K,i%2?0xf0f0f4:0xdcdce4,[[x,.33,.1],[x*1.2,.25,.17],[x*1.25,.08,.17]],.05,.015))}for(let i=0;i<9;i++){const a=-1.6+i/8*3.2;H.add(strand(K,0xf0f0f4,[[Math.sin(a)*.15,.3,-Math.cos(a)*.12],[Math.sin(a)*.2,.1,-Math.cos(a)*.2],[Math.sin(a)*.18,-.1,-Math.cos(a)*.2]],.06,.02))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.benimaru={height:1.82,build:K=>{const {g,b}=body(K,{top:0x1a1a1e,pants:0x1a1a1e,eye:0xd0a020,browTilt:-.15,bw:.38});
 // haori of the Shinmon fire brigade worn over the shoulders, a dark kimono, red-black hair swept back
 b.body.add(K.box(.44,.56,.28,0x2a2a32,0,.32,0),K.box(.12,.56,.02,0xe8e0d0,-.1,.32,.146));S3.jj.coatTails(K,b,0x2a2a32,0x1a1a22,.9,.5);for(const a of [b.aL,b.aR])a.add(K.box(.2,.3,.22,0x2a2a32,0,-.12,0));
 const H=K.group(cap(K,0x1a1418,1.06,.28));for(let i=0;i<11;i++){const a=-1.7+i/10*3.4;H.add(strand(K,i%3?0x1a1418:0xa81e24,[[Math.sin(a)*.12,.33,-Math.cos(a)*.06+.05],[Math.sin(a)*.2,.38,-Math.cos(a)*.16],[Math.sin(a)*.24,.26,-Math.cos(a)*.26],[Math.sin(a)*.22,.1,-Math.cos(a)*.3]],.06,.015))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.iris={height:1.55,build:K=>{const {g,b}=body(K,{top:0x1a1a2a,pants:0x1a1a2a,sleeve:0xf0f0f0,cuff:0xf0f0f0,eye:0x3a8ad8,eh:.045,mouth:0xd08080,bw:.32,bd:.2,legH:.807,shoe:0x1a1a1a});
 b.body.add(K.box(.36,.5,.24,0xf4f4f4,0,.34,0),K.box(.03,.4,.012,0x1a1a2a,0,.3,.122));for(const l of [b.lL,b.lR])if(l)l.add(K.box(.22,.42,.24,0x1a1a2a,0,-.12,0));
 const V=K.group();V.add(K.box(.36,.3,.34,0x1a1a2a,0,.16,-.03),K.box(.34,.07,.32,0xf4f4f4,0,.29,.0),K.box(.4,.5,.06,0x1a1a2a,0,-.05,-.2));for(const sd of [-1,1])V.add(strand(K,0xf0d060,[[sd*.1,.2,.13],[sd*.13,.08,.14],[sd*.14,-.04,.12]],.05,.02));b.head.add(V);b.hair=V;g.userData.b=b;return g}};
F.maki={height:1.66,build:K=>{const {g,b}=body(K,{top:COAT,pants:COAT,eye:0x9a5ab0,eh:.04,mouth:0xc06a6a,bw:.36,bd:.22});bunker(K,b);gloves(K,b);
 const H=K.group(cap(K,0x1a1a22,1.06,.28));for(const sd of [-1,1])H.add(strand(K,0x1a1a22,[[sd*.12,.28,.08],[sd*.15,.1,.12],[sd*.15,-.06,.1]],.05,.02));H.add(strand(K,0x1a1a22,[[0,.3,-.12],[0,.2,-.22],[0,0,-.24],[0,-.2,-.2]],.08,.04));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.vulcan={height:1.8,build:K=>{const {g,b}=body(K,{top:0x1a1a1e,pants:0x3a3a44,eye:0x2a6a4a,browTilt:-.1,bw:.4});b.body.add(K.box(.42,.5,.26,0x1a1a1e,0,.34,0),K.box(.2,.06,.02,WHITE,-.06,.4,.132),K.box(.08,.08,.02,WHITE,.08,.3,.132),K.box(.42,.06,.27,0x5a4030,0,.08,0));
 const H=K.group(cap(K,0xd8402a,1.05,.27));for(let i=0;i<8;i++){const x=-.11+i*.031;H.add(strand(K,i%2?0xd8402a:0xb8302a,[[x,.33,.1],[x*1.1,.42,.12],[x*1.2,.44,.02]],.06,.02))}H.add(K.box(.3,.06,.3,0x1a1a1a,0,.2,0));b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.hibana={height:1.68,build:K=>{const SKh=0xf6dccc;const {g,b}=body(K,{top:0xf4f0f4,pants:0x2a2a32,skin:SKh,hand:SKh,eye:0xd84aa0,eh:.04,mouth:0xd06a8a,bw:.34,bd:.21,shoe:0x2a2a32});
 b.body.add(K.box(.38,.56,.24,0xe8dce8,0,.32,0),K.box(.4,.06,.25,0xd84aa0,0,.1,0));S3.jj.coatTails(K,b,0xf4f0f4,0xe8dce8,.7,.5);
 const H=K.group(cap(K,0xf4f0f4,1.08,.3));for(let i=0;i<12;i++){const a=-1.8+i/11*3.6;H.add(strand(K,i%2?0xf4f0f4:0xe4dce8,[[Math.sin(a)*.14,.3,-Math.cos(a)*.1],[Math.sin(a)*.2,.1,-Math.cos(a)*.18],[Math.sin(a)*.22,-.25,-Math.cos(a)*.18],[Math.sin(a)*.2,-.5,-Math.cos(a)*.14]],.06,.02))}b.hair=H;b.head.add(H);g.userData.b=b;return g}};
F.ogun={height:1.92,build:K=>{const SKg=0x6a4430;const {g,b}=body(K,{top:SKg,pants:COAT,sleeve:SKg,cuff:SKg,skin:SKg,hand:SKg,eye:0xf0c040,browTilt:-.2,mouth:0xe8e0d0,bw:.46,bd:.27});
 b.body.add(K.box(.48,.46,.28,SKg,0,.38,0));for(let i=0;i<5;i++){const t=glowBox(K,.03,.22,.01,0xff8a2a,-.18+i*.09,.42+(i%2)*.06,.142,.25);t.rotation.z=(i%2?.6:-.6);b.body.add(t)}for(const a of [b.aL,b.aR])a.add(K.box(.18,.3,.18,SKg,0,-.12,0),glowBox(K,.19,.03,.19,0xff8a2a,0,-.12,0,.25));
 for(const l of [b.lL,b.lR])if(l)l.add(K.box(.2,.3,.21,COAT,0,-.15,0));const H=K.group(cap(K,0x141414,1.0,.2));for(let i=0;i<7;i++){const a=i/7*6.28;H.add(strand(K,0x141414,[[Math.cos(a)*.1,.3,Math.sin(a)*.1-.02],[Math.cos(a)*.14,.38,Math.sin(a)*.14-.06],[Math.cos(a)*.16,.4,Math.sin(a)*.16-.12]],.04,.02))}b.hair=H;b.head.add(H);
 b.tattoo=[];b.body.traverse(m=>{if(m.isMesh&&m.material.transparent)b.tattoo.push(m)});b.aL.traverse(m=>{if(m.isMesh&&m.material.transparent)b.tattoo.push(m)});b.aR.traverse(m=>{if(m.isMesh&&m.material.transparent)b.tattoo.push(m)});g.userData.b=b;return g}};
F.burns={height:2.05,build:K=>{const {g,b}=body(K,{top:COAT,pants:COAT,eye:0x2a2a2a,browTilt:-.08,mouth:0x7a4a3a,bw:.48,bd:.29,hip:.92,legH:.88});bunker(K,b,0x3a3028,0x4a3e34,0xf0c060);gloves(K,b);
 b.head.add(K.box(.12,.045,.014,0x1a1a1a,-.06,.16,.152),K.box(.12,.045,.014,0x1a1a1a,.06,.16,.152),K.box(.012,.2,.014,0xc06a5a,.06,.14,.153));const H=K.group(cap(K,0x8a8a8a,1.02,.18));b.hair=H;b.head.add(H);g.userData.b=b;return g}};

// a friend's arm swing helper (pose glide)
const P=(n,p)=>{n.pose=Object.assign({aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,lean:0,crouch:0,twist:0,look:0},p)};

// Captain Obi (the card: Obi flexing, all muscle, flames behind him): the only non-powered captain runs in, plants his
// feet, flexes - then charges and drives a straight right into the enemy with pure strength
MV.obi=(K,me,foe)=>{const n=fIn(K,me,foe,'obi',1.1);K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-1.6,aRz:1.4,aRf:-2.2,aL:-1.6,aLz:-1.4,aLf:-2.2,crouch:.08})});
 K.at(1.0,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,-1.0);P(n,{aR:.5,aRz:0,aRf:-1.6,aL:-.8,aLz:0,aLf:-1.5,lean:.35,crouch:.15});K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.25));n.o.position.lerpVectors(a,b2,k);return e.t<.25});
  K.at(.25,()=>{P(n,{aR:-1.6,aRf:0,aL:-.4,aLf:-1.6,lean:.4,twist:-.5,crouch:.1});K.at(.06,()=>{const p=K.chest(foe);K.impact(.14,2.8);K.knock(foe,1.8,.4,.3);K.ring(p,0xffd8a0,.7,.25,.8);streaks(K,p,dirTo(K,n,foe),.5)})});
  K.at(.7,()=>{const c=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(c,a,ease(clamp01(e.t/.3)));return e.t<.3});P(n,{})})});
 S3.ex(K,n,me,2.2,'run',{pre:'flex',speed:6});return 1.31};

// Tamaki: Cat's Tail (the card: Tamaki lunging, flame cat ears and a long fire tail): flames gather into cat ears and a
// long whipping tail of fire; she drops to all fours, pounces and lashes the enemy with the tail, three times
MV.tamaki=(K,me,foe)=>{const n=fIn(K,me,foe,'tamaki',1.05);let tail=null;
 K.at(.5,()=>{face(n,K.chest(foe));P(n,{crouch:.35,lean:.5,aR:-.9,aRf:-.6,aL:-.9,aLf:-.6});n.o.updateMatrixWorld(true);for(const sd of [-1,1]){const e=flame(K,.5,0xff7ab0);e.position.set(sd*.1,.32,0);e.rotation.z=-sd*.25;n.b.head.add(e)}
  // Nekomata: TWO long whipping tails of pink-orange flame from the small of her back, swaying out of step
  tail=K.group();tail.position.set(0,.1,-.15);n.b.body.add(tail);const tl=[];for(const sd of [-1,1]){const t1=K.group();t1.rotation.y=sd*.45;tail.add(t1);tl.push(t1);for(let i=0;i<10;i++){const m=flame(K,.85-i*.03,i%3?0xff7ab0:0xffb060);m.position.set(0,i*.03,-i*.12);m.rotation.x=-Math.PI/2+.2;t1.add(m)}}
  K.add(K.group(),(e)=>{if(!tail.parent)return false;tl.forEach((t1,j)=>{t1.rotation.y=(j?.45:-.45)+Math.sin(e.t*7+j*1.9)*.5;t1.rotation.x=.35+Math.sin(e.t*5+j)*.25;t1.children.forEach((m,i)=>m.scale.y=(.85-i*.03)*(1+Math.sin(e.t*30+i+j)*.25))});return e.t<1.7})});
 K.at(.8,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,-1.0);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.3));n.o.position.lerpVectors(a,b2,k);n.o.position.y=Math.sin(k*Math.PI)*.6;return e.t<.3});
  for(let i=0;i<3;i++)K.at(.35+i*.2,()=>{if(!tail)return;n.o.rotation.y+=(i%2?-1:1)*2.2;K.at(.08,()=>{n.o.rotation.y-=(i%2?-1:1)*2.2;const p=K.chest(foe);slash(K,p,d,i%2?.8:-.8,0xff7ab0,1.6,.3,.12);blast(K,p,.9,{col:0xff7ab0,ring:0xff9ac8});K.impact(.06,1.4);K.knock(foe,.5,.1)})});
  K.at(1.1,()=>{const c=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(c,a,ease(clamp01(e.t/.3)));n.o.position.y=Math.sin(clamp01(e.t/.3)*Math.PI)*.4;return e.t<.3})})});
 K.at(2.4,()=>{if(tail&&tail.parent)tail.parent.remove(tail);n.b.head.children.filter(m=>m.material&&m.material.depthWrite===false).forEach(m=>n.b.head.remove(m));P(n,{})});S3.ex(K,n,me,2.5,'leap',{pre:'crouch'});return 1.25};

// Lieutenant Hinawa (the card: Hinawa's calm face, glasses): he pushes up his glasses, levels his pistol and fires
// three shots; his power takes hold of each bullet's burning trail and bends it round in a curve into the enemy
MV.hinawa=(K,me,foe)=>{const n=fIn(K,me,foe,'hinawa',1.1);
 // a chunky black service automatic: grip, trigger guard, slide, muzzle
 const gun=K.group(K.box(.08,.16,.1,0x1a1a1e,0,-.06,-.02),K.box(.08,.1,.32,0x2a2a2e,0,.04,.1),K.box(.03,.05,.08,0x1a1a1e,0,-.02,.06),K.box(.05,.05,.03,0x0a0a0a,0,.04,.27));gun.traverse(m=>{if(m.isMesh)m.castShadow=false});
 // the glasses: right hand pushes them up the nose, then draws from the hip holster
 K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-.5,aRz:-.4,aRf:-2.3,look:.05})});
 K.at(.8,()=>{P(n,{aR:.15,aRz:.15,aRf:-.6})});
 K.at(.92,()=>{n.b.aRf.add(gun);gun.position.set(0,-.45,.03);gun.rotation.x=Math.PI/2});
 // Weaver stance: right arm out straight, left hand cups the right under the grip, side-on, head down to the sights
 K.at(1.0,()=>P(n,{aR:-1.55,aRz:-.22,aRf:0,aL:-1.4,aLz:.55,aLf:-.55,twist:-.35,look:.08,crouch:.06}));
 const shot=(i)=>{const a=nHand(K,n,'aR',.3),tg=K.chest(foe).add(K.V(0,(i-1)*.22,0));const dd=dirTo(K,n,foe);const side=K.V(-dd.z,0,dd.x).multiplyScalar((i-1)*1.4+.6);const mid=a.clone().lerp(tg,.5).add(side).add(K.V(0,.6,0));
  // recoil: the muzzle kicks up, the arms soak it and come straight back down onto the target
  P(n,{aR:-1.9,aRz:-.22,aRf:-.1,aL:-1.75,aLz:.55,aLf:-.6,twist:-.35,look:.02,crouch:.06,lean:-.06});K.at(.07,()=>P(n,{aR:-1.55,aRz:-.22,aRf:0,aL:-1.4,aLz:.55,aLf:-.55,twist:-.35,look:.08,crouch:.06}));
  const fl=glowBox(K,.2,.2,.2,0xffe08a,0,0,0,.95);fl.position.copy(a);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*6);fl.material.opacity=.95*(1-e.t/.08);return e.t<.08});
  // the spent casing flips out to the right
  {const c=K.box(.03,.03,.06,0xd8b040,0,0,0);c.castShadow=false;c.position.copy(a).addScaledVector(dd,-.2).add(K.V(0,.05,0));const v=K.V(-dd.z*1.5,2,dd.x*1.5);K.add(c,(e,dt)=>{v.y-=10*dt;c.position.addScaledVector(v,dt);c.rotation.x+=.4;if(c.position.y<.02){c.position.y=.02;v.set(0,0,0)}return e.t<.8})}
  // the burning round: Hinawa's power takes hold of it and bends its flight round into the enemy
  const bl=K.group(glowBox(K,.14,.14,.3,0xfff0c0,0,0,0,.95),glowBox(K,.24,.24,.2,0xff8a3a,0,0,-.1,.6));bl.position.copy(a);K.add(bl,(e)=>{const k=clamp01(e.t/.35),u=1-k;const p=a.clone().multiplyScalar(u*u).add(mid.clone().multiplyScalar(2*u*k)).add(tg.clone().multiplyScalar(k*k));bl.lookAt(p);bl.position.copy(p);
   const t=fxBox(K,.12,.12,.12,i%2?0xff8a3a:0xffc060,.85);t.position.copy(p);K.add(t,(e2)=>{t.material.opacity=.85*(1-e2.t/.4);t.scale.setScalar(1-e2.t);return e2.t<.4});if(k>=1){K.impact(.08,1.6);K.knock(foe,.4,.1);blast(K,tg,.8);return false}return true})};
 for(let i=0;i<3;i++)K.at(1.15+i*.22,()=>shot(i));
 // lowers the gun, muzzle down, and holsters it
 K.at(1.95,()=>P(n,{aR:-.4,aRz:-.1,aRf:-.3}));K.at(2.2,()=>{if(gun.parent)gun.parent.remove(gun);P(n,{})});S3.ex(K,n,me,2.3,'walk',{pre:'glasses',speed:2.8});return 1.5};

// Sho Kusakabe (the card: Sho's pale face, pink eyes): he lifts his sword and stops the universe's expansion - the stage
// goes still in a cold pale light; inside that stopped time Sho is suddenly at the enemy (his canon blink), cuts, and is
// back beside Shinra before time moves again and the cuts open all at once
MV.sho=(K,me,foe)=>{const n=fIn(K,me,foe,'sho',1.15);const sw=K.group(K.box(.07,.07,.24,0x2a2a32,0,0,.0),K.box(.14,.04,.1,0xc8c8d0,0,0,.14),K.box(.07,.025,1.0,0xe8ecf4,0,0,.68));sw.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.5,()=>{face(n,K.chest(foe));n.b.aRf.add(sw);sw.position.set(0,-.42,0);sw.rotation.x=Math.PI/2;P(n,{aR:-2.4,aRz:-.2,aRf:-.4,look:.1})});
 K.at(.8,()=>{if(S3.jj&&S3.jj.timeStop)S3.jj.timeStop(K,me,foe,0,1.4,{col:0xe8e0f0});});
 K.at(1.1,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,.9);S3.ex.ghost(K,n,.35,.45);n.o.position.copy(b2);n.o.rotation.y=Math.atan2(-d.x,-d.z);P(n,{aR:.4,aRz:.6,aRf:-.2,twist:.6,lean:.2});
  K.at(.25,()=>{S3.ex.ghost(K,n,.35,.45);n.o.position.copy(a);face(n,K.chest(foe));P(n,{aR:-.3,aRz:.2,aRf:-.4})})});
 K.at(2.2,()=>{const p=K.chest(foe),d=dirTo(K,n,foe);for(let i=0;i<4;i++)K.at(i*.04,()=>slash(K,p,d,[.8,-.8,.2,-.3][i],0xf4e8ff,1.3,.3,.08));K.impact(.16,3);K.knock(foe,1.6,.4,.3)});
 K.at(2.6,()=>{if(sw.parent)sw.parent.remove(sw);P(n,{})});S3.ex(K,n,me,2.7,'fade');return 2.2};

// Benimaru Shinmon (the card: Benimaru at night, his hand raised inside a blazing wheel of fire): the Waka of Asakusa
// flies in riding his matoi and jabs it into the ground; he drops into an iai stance with his right hand on an
// imaginary hilt at his left hip, fire gathering in his fingers - and draws: a knife-hand chop ripping up and out across
// his body, so fast it leaves a great burning arc hanging in the air that flies on through the enemy and explodes;
// he pulls the matoi out of the ground, hops on and flies off
function matoi(K){const g=K.group(K.cyl(.035,.035,2.0,0x6a4a2a,0,1.0,0,8),K.box(.32,.32,.32,0xe8e0d0,0,2.15,0),K.box(.4,.06,.4,0x1a1a1a,0,1.98,0));for(let i=0;i<12;i++){const a=i/12*6.28;const s=K.box(.04,.42,.04,0xf0e8e0,Math.cos(a)*.22,1.78,Math.sin(a)*.22);g.add(s)}g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g}
MV.benimaru=(K,me,foe)=>{const ent=beside(K,me,foe,4.5).add(K.V(0,3,0)),spot=beside(K,me,foe,1.2);const n=enter(K,'benimaru',ent,spot,0,.01,22);n.full=true;const mt=matoi(K);
 const sp=spot.clone();n.o.position.copy(ent);n.b.aRf.add(mt);mt.position.set(0,-.45,0);mt.rotation.x=Math.PI/2;mt.scale.setScalar(.8);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.5));n.o.position.lerpVectors(ent,sp,k);n.o.position.y=ent.y*(1-k)+Math.sin(k*Math.PI)*.4;return e.t<.5});
 // the matoi goes into the ground beside him, standing up
 let planted=null;K.at(.55,()=>{face(n,K.chest(foe));const d=dirTo(K,n,foe);const aw=n.o.position.clone().sub(me.pos).setY(0);if(aw.lengthSq()<1e-4)aw.set(d.z,0,-d.x);aw.normalize();planted=aw.multiplyScalar(.75).add(n.o.position).setY(0);if(mt.parent)mt.parent.remove(mt);mt.rotation.set(.12,0,.08);mt.position.copy(planted);mt.userData.planted=1;K.add(mt,()=>!!mt.userData.planted);K.dust(planted.clone().setY(.05),2,.25,0x8a7a62,.8)});
 // iai stance: coiled, right hand across to the left hip, fire gathering in the fingers
 K.at(.7,()=>{n.rate=16;P(n,{aR:.1,aRz:-.95,aRf:-1.25,aL:.05,aLz:.35,aLf:-1.1,twist:.65,crouch:.32,lean:.25,look:-.05})});
 const hf=[];K.at(.8,()=>{for(let i=0;i<4;i++){const m=flame(K,.35+i*.05,0xff8a2a);m.position.set((i%2-.5)*.05,-.42,0);m.rotation.x=Math.PI;n.b.aRf.add(m);hf.push(m)}K.add(K.group(),(e)=>{hf.forEach((m,i)=>m.scale.y=(.35+i*.05)*(1+Math.sin(e.t*32+i)*.3));return e.t<.9})});
 K.lamp(0xff7a2a,(e)=>e.t<2.2&&[K.chest(foe),e.t<.8?0:e.t<1.2?(e.t-.8)*1.2:Math.max(0,.48-(e.t-1.2)*.6)],.5);
 // the draw: one explosive knife-hand chop up and out to the right, body unwinding behind it
 let arc=null;K.at(1.15,()=>{n.rate=60;P(n,{aR:-2.3,aRz:.85,aRf:-.05,aL:.2,aLz:.4,aLf:-.6,twist:-.55,crouch:.12,lean:.05,look:.05});
  const d=dirTo(K,n,foe),c=n.o.position.clone().add(K.V(0,1.25,0)).addScaledVector(d,1.3);const q=new K.T.Quaternion().setFromUnitVectors(K.V(0,0,1),d);
  // the burning arc left by the hand: flame tongues laid along the swing's path, from his left hip to high on his right
  arc=K.group();arc.position.copy(c);arc.quaternion.copy(q);const N=22;for(let i=0;i<N;i++){const t=i/(N-1),an=-2.3+t*3.6;const m=flame(K,1.2+Math.sin(t*Math.PI)*.6,i%3?0xff8a2a:0xffd060);m.position.set(Math.cos(an)*1.0,Math.sin(an)*1.0,0);m.rotation.z=an-Math.PI/2+.5;m.scale.multiplyScalar(.01);m.userData.t=t;arc.add(m)}
  const a0=c.clone(),q0=q.clone();K.add(arc,(e)=>{arc.children.forEach((m,i)=>{const on=clamp01((e.t-m.userData.t*.08)/.05);const s=(1.2+Math.sin(m.userData.t*Math.PI)*.6)*on;m.scale.set(s,s*(1+Math.sin(e.t*30+i)*.25),s)});
   // after a beat the arc flies on into the enemy
   if(e.t>.22){const k=clamp01((e.t-.22)/.33);arc.position.lerpVectors(a0,K.chest(foe),ease(k));arc.quaternion.copy(q0);arc.rotateZ(-k*.6);arc.scale.setScalar(1+k*.3)}return e.t<.57});
  hf.forEach(m=>m.parent&&m.parent.remove(m))});
 K.at(1.4,()=>{n.rate=22});
 K.at(1.72,()=>{const p=K.chest(foe),d=dirTo(K,n,foe);K.impact(.2,3.4);K.knock(foe,2.0,.6,.4);slash(K,p,d,.9,0xffc040,2.6,.35,.16);blast(K,p,1.9,{ring:0xff6a2a});burnAt(K,foe.pos.clone().setY(.03),1.2,1.6)});
 // he pulls the matoi from the ground, steps up on it and flies off
 K.at(2.0,()=>{P(n,{aR:-1.5,aRz:-.3,aRf:-.2});if(planted){mt.userData.planted=0;const m2=matoi(K);m2.position.set(0,-.45,0);m2.rotation.x=Math.PI/2;m2.scale.setScalar(.8);n.b.aRf.add(m2)}});K.at(2.3,()=>{P(n,{aR:-2.6,aRz:-.2,aRf:-.3})});S3.ex(K,n,me,2.45,'fly',{speed:7});return 1.72};

// Sister Iris (the card: Iris praying, hands clasped): she kneels beside Shinra and prays; soft light gathers and his
// wounds ease
MV.shinra_iris=(K,me,foe)=>{const n=fIn(K,me,foe,'iris',1.0);K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-1.2,aRz:-.45,aRf:-1.6,aL:-1.2,aLz:.45,aLf:-1.6,look:.25,crouch:.3,lean:.1})});
 K.at(.8,()=>{healGlow(K,me,0xfff0c0,.3,1.0);for(let i=0;i<8;i++)K.at(i*.1,()=>sparkle(K,nChest(K,n).add(K.V(0,.5,0)),0xfff4d0))});K.at(1.8,()=>P(n,{}));S3.ex(K,n,me,1.9,'walk',{pre:'bow',speed:2.4});return 1.0};

// Arthur's Excalibur (the card: Arthur levelling the plasma blade, his eyes blazing blue): Arthur runs in, draws the
// hilt, a blade of crackling blue plasma springs out of it and he cuts the enemy with a great diagonal slash
MV.shinra_arthur=(K,me,foe)=>{const n=fIn(K,me,foe,'arthur',1.1);const ex=S3.art&&S3.art.excalibur?S3.art.excalibur(K):K.group();
 K.at(.5,()=>{face(n,K.chest(foe));n.b.aRf.add(ex);ex.position.set(0,-.42,0);ex.rotation.x=Math.PI/2;S3.art&&S3.art.blade(K,ex,true);P(n,{aR:-2.5,aRz:-.4,aRf:-.6,aL:-2.4,aLz:.5,aLf:-.6,lean:-.1})});
 K.at(.95,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,-1.45);K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,b2,ease(clamp01(e.t/.2)));return e.t<.2});
  K.at(.18,()=>{P(n,{aR:.4,aRz:.6,aRf:-.1,aL:.2,aLz:-.3,lean:.35,twist:.6,crouch:.2});const p=K.chest(foe);slash(K,p,d,-.9,0x8ad8ff,1.6,.35,.09);K.impact(.16,3);K.knock(foe,1.6,.4,.3);if(S3.art)S3.art.sparks(K,p,8)});
  K.at(.7,()=>{const c=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(c,a,ease(clamp01(e.t/.3)));return e.t<.3});P(n,{aR:-2.6,aRz:-.2,aRf:-.2})})});
 K.at(2.0,()=>{S3.art&&S3.art.blade(K,ex,false)});K.at(2.2,()=>{if(ex.parent)ex.parent.remove(ex);P(n,{})});S3.ex(K,n,me,2.3,'run',{pre:'salute',speed:6});return 1.13};

// Maki: Sputter and Flare (the card: Maki grinning, a little smiling flame sprite on each side): Maki calls her two
// flame sprites - round little fires with faces - that bob round her, then bounce into the enemy and pop; then she
// cups the heat round Shinra as a guard
function sprite(K){const g=K.group();const c=new K.T.Mesh(new K.T.IcosahedronGeometry(.17,1),K.BM(0xffa030,.95));g.add(c);for(const sd of [-1,1])g.add(K.box(.035,.05,.02,0x3a1a0a,sd*.05,.03,.16));g.add(K.box(.06,.02,.02,0x3a1a0a,0,-.04,.165));for(let i=0;i<3;i++){const m=flame(K,.35);m.position.set((i-1)*.07,.08,0);g.add(m)}g.traverse(m=>{if(m.isMesh)m.castShadow=false});return g}
MV.shinra_maki=(K,me,foe)=>{const n=fIn(K,me,foe,'maki',1.05);const sp=[sprite(K),sprite(K)];sp.forEach(x=>x.scale.setScalar(2));
 K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-1.2,aRz:-.5,aRf:-.6,aL:-1.2,aLz:.5,aLf:-.6,look:.1});sp.forEach((s,i)=>{s.position.copy(nChest(K,n));K.add(s,(e)=>{if(s.userData.go)return !!s.parent;const a=e.t*4+i*Math.PI;s.position.copy(nChest(K,n)).add(K.V(Math.cos(a)*.6,.2+Math.abs(Math.sin(e.t*7+i))*.25,Math.sin(a)*.6));s.lookAt(K.s.cam.position);return e.t<3})})});
 K.at(1.2,()=>sp.forEach((s,i)=>K.at(i*.18,()=>{s.userData.go=1;const a=s.position.clone(),tg=K.chest(foe);K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);s.position.lerpVectors(a,tg,k);s.position.y+=Math.sin(k*Math.PI*2)*.35*(1-k);if(k>=1){s.parent&&s.parent.remove(s);blast(K,tg,.5);K.impact(.06,1.4);K.knock(foe,.5,.1);return false}return true})})));
 K.at(1.8,()=>{P(n,{aR:-.8,aRz:-.4,aRf:-1.0,aL:-.8,aLz:.4,aLf:-1.0});K.aura(me,.5,.3,0xffa040,0xffe8c0)});K.at(2.2,()=>P(n,{}));S3.ex(K,n,me,2.3,'walk',{pre:'thumb',speed:2.8});return 1.62};

// Vulcan Joseph (the card: Vulcan grinning in his workshop tee): the engineer jogs in with a huge wrench, kneels at
// Shinra's boots and tunes them - sparks spray - then claps him on the back; Shinra's jets run hotter
MV.shinra_vulcan=(K,me,foe)=>{const n=fIn(K,me,foe,'vulcan',.85);const wr=K.group(K.box(.07,.07,.55,0x8a8a92,0,0,.26),K.box(.18,.07,.1,0x8a8a92,0,0,.55),K.box(.06,.07,.08,0x8a8a92,-.06,0,.62));wr.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.5,()=>{face(n,me.pos.clone().setY(.3));n.b.aRf.add(wr);wr.position.set(0,-.42,0);wr.rotation.x=Math.PI/2;P(n,{crouch:.5,lean:.5,aR:-.9,aRf:-.4,look:.4})});
 for(let i=0;i<5;i++)K.at(.7+i*.16,()=>{P(n,{crouch:.5,lean:.5,aR:i%2?-.7:-1.1,aRz:i%2?.3:-.2,aRf:-.4,look:.4});const p=me.pos.clone().add(K.V(0,.15,0));for(let j=0;j<5;j++){const s=glowBox(K,.04,.04,.04,0xffd060,0,0,0,.95);s.position.copy(p);const v=K.V((Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2);K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.material.opacity=.95*(1-e.t/.4);return e.t<.4})}});
 K.at(1.6,()=>{P(n,{aR:-1.6,aRz:-.3,aRf:-.4});if(me.fig==='shinra')feet(K,me,0,.7,{s:.9});else if(S3.art&&me.b.excal)S3.art.sparks(K,K.hand(me,'aR'),6);K.aura(me,.4,.2,0xffa040,0xffe8c0)});K.at(2.0,()=>{if(wr.parent)wr.parent.remove(wr);P(n,{})});S3.ex(K,n,me,2.1,'walk',{pre:'thumb',speed:3});return .6};

// Princess Hibana (the card: Hibana's sidelong smile): the Company 5 captain lifts her hand and the air fills with
// glowing flame petals - flowers of heat - that swirl round the enemy and burst into scorching blossoms
MV.hibana=(K,me,foe)=>{const n=fIn(K,me,foe,'hibana',1.1);K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-1.8,aRz:-.3,aRf:-1.0,aL:-.2,aLz:.7,aLf:-1.8,look:.1})});
 const ps=[];K.at(.7,()=>{for(let i=0;i<22;i++){const pt=K.group(K.box(.1,.02,.16,i%3?0xff7ab0:0xffb060,0,0,0));pt.children[0].material=K.BM(i%3?0xff7ab0:0xffb060,.95);pt.children[0].castShadow=false;const a0=i/22*6.28,r0=1.3+Math.random()*.6,h=.3+Math.random()*1.6;ps.push(pt);
  K.add(pt,(e)=>{const k=clamp01(e.t/1.1),c=foe.pos;const r=r0*(1-k*.85),a=a0+e.t*4;pt.position.set(c.x+Math.cos(a)*r,h*(1-k*.4)+.1,c.z+Math.sin(a)*r);pt.rotation.set(e.t*5,a,e.t*3);if(k>=1){pt.parent&&pt.parent.remove(pt);return false}return true})}});
 K.at(1.8,()=>{const p=K.chest(foe);K.impact(.14,2.6);K.knock(foe,1.2,.3,.3);for(let i=0;i<6;i++)K.at(i*.04,()=>blast(K,p.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.0,(Math.random()-.5)*1.2)),.85,{col:0xff8ac0,ring:0xff7ab0}))});
 K.at(2.1,()=>P(n,{}));S3.ex(K,n,me,2.2,'walk',{pre:'hips',speed:2.6});return 1.8};

// Ogun Montgomery (the card: Ogun mid-punch, his tattoo lines blazing orange): his tattoos burn bright, he rushes the
// enemy and pounds it with a flurry of burning fists, the last one a rising uppercut
MV.ogun=(K,me,foe)=>{const n=fIn(K,me,foe,'ogun',1.1);const glow=(v)=>n.b.tattoo&&n.b.tattoo.forEach(m=>m.material.opacity=v);
 // his fists burn while he pounds: tongues of fire wrapped round both hands
 K.at(.8,()=>{const fs=[];for(const a of ['aLf','aRf'])for(let i=0;i<4;i++){const m=flame(K,.45+i*.05);m.position.set((i%2-.5)*.08,-.42,((i>>1)-.5)*.08);m.rotation.x=Math.PI*.9;n.b[a].add(m);fs.push(m)}K.add(K.group(),(e)=>{fs.forEach((m,i)=>m.scale.y=(.45+(i%4)*.05)*(1+Math.sin(e.t*30+i)*.3));if(e.t>1.3){fs.forEach(m=>m.parent&&m.parent.remove(m));return false}return true})});
 K.at(.5,()=>{face(n,K.chest(foe));P(n,{aR:-1.2,aRf:-1.8,aL:-1.2,aLf:-1.8,crouch:.15,lean:.1});K.add(K.group(),(e)=>{glow(Math.min(.95,.25+e.t*1.5));return e.t<1.8});K.at(1.8,()=>glow(.25))});
 K.at(.85,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,-1.42);K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,b2,ease(clamp01(e.t/.2)));return e.t<.2});
  for(let i=0;i<6;i++)K.at(.2+i*.1,()=>{const R=i%2===0;P(n,R?{aR:-1.6,aRf:0,aL:-1.0,aLf:-1.5,twist:-.3,lean:.25}:{aL:-1.6,aLf:0,aR:-1.0,aRf:-1.5,twist:.3,lean:.25});const p=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,0));K.ring(p,0xff8a2a,.3,.12,.8);const m=flame(K,.4);m.position.copy(p);K.add(m,(e)=>{m.scale.y=.4*(1-e.t/.25);return e.t<.25});K.knock(foe,.15,0);if(i%2)K.impact(.04,1.2)});
  K.at(.85,()=>{P(n,{aR:-2.8,aRz:-.1,aRf:-.3,lean:-.1,crouch:0,twist:-.4});const p=K.chest(foe);K.impact(.16,3);K.knock(foe,1.8,.9,.4);blast(K,p,1.4)});
  K.at(1.25,()=>{const c=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(c,a,ease(clamp01(e.t/.3)));return e.t<.3});P(n,{})})});
 S3.ex(K,n,me,2.5,'run',{pre:'fist',speed:6});return 1.7};

// Captain Burns (the card: Burns' whole body ablaze, arms raised): the Company 1 captain walks in, slowly unbuttons
// nothing - he simply bursts into flame from head to foot, a towering man of fire, and throws one crushing burning punch
MV.captain_burns=(K,me,foe)=>{const n=fIn(K,me,foe,'burns',1.15,.7);const fl=[];
 K.at(.7,()=>{face(n,K.chest(foe));P(n,{aR:-.4,aRz:-.4,aRf:-.6,aL:-.4,aLz:.4,aLf:-.6,look:-.05})});
 K.at(.9,()=>{for(let i=0;i<20;i++)K.at(i*.02,()=>{const m=flame(K,.6+Math.random()*.4);const a=Math.random()*6.28,y=.1+Math.random()*1.8;m.userData.o=[Math.cos(a)*.22,y,Math.sin(a)*.15];fl.push(m);K.add(m,(e)=>{if(!n.o||!n.o.parent)return false;n.o.updateMatrixWorld(true);m.position.copy(n.o.localToWorld(K.V(...m.userData.o)));m.scale.y=(.6+(i%3)*.15)*(1+Math.sin(e.t*28+i)*.25);return e.t<1.6})})});
 K.lamp(0xff8a2a,(e)=>e.t<2.6&&[nChest(K,n),e.t<.9?0:e.t<1.4?(e.t-.9)*.8:Math.max(0,.4-(e.t-2.0)*.6)],.45);
 K.at(1.5,()=>{const a=n.o.position.clone(),d=dirTo(K,n,foe),b2=foe.pos.clone().addScaledVector(d,-1.1);P(n,{aR:.5,aRf:-1.6,lean:.2,twist:.4,crouch:.1});K.at(.2,()=>{K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,b2,ease(clamp01(e.t/.22)));return e.t<.22});P(n,{aR:-1.6,aRf:0,lean:.45,twist:-.5,crouch:.15})});
  K.at(.42,()=>{const p=K.chest(foe);K.impact(.24,4);K.knock(foe,2.4,.8,.6);blast(K,p,2.0);burnAt(K,foe.pos.clone().setY(.03),1.2,1.8)});K.at(.95,()=>{const c=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(c,a,ease(clamp01(e.t/.4)));return e.t<.4});P(n,{})})});
 S3.ex(K,n,me,2.9,'walk',{speed:2.2});return 1.92};

S3.wins=S3.wins||{};S3.wins.shinra=(K,me)=>{const o0=me.o;corna(K,me,'aR',true);K.pose(me,{aR:-2.0,aRz:-.4,aRf:-2.4,aL:-.2,aLz:.3,look:.1,twist:.25,lean:-.05});feet(K,me,0,2.5,{s:.6});K.at(3,()=>{if(me.o===o0)corna(K,me,'aR',false)})};
S3.meta=Object.assign(S3.meta||{},{devils_footprints:{d:.62,len:1.7},rapid:{d:.4,len:1.6,k:'quick'},bunker_gear:{d:.55,len:1.3,k:'quick'},corna:{d:1.96,len:2.7,k:'big'},adolla_burst:{d:.96,len:2.1,k:'big'},full_throttle:{d:1.17,len:1.8},hysterical_strength:{d:.5,len:1.6,k:'quick'},adolla_link:{d:.6,len:2.0,k:'quick'},matchbox:{d:.6,len:2.6,k:'quick'},
 obi:{d:1.31,len:2.6},tamaki:{d:1.25,len:2.9},hinawa:{d:1.5,len:2.8},sho:{d:2.2,len:3.0},benimaru:{d:1.72,len:2.8,k:'big'},shinra_iris:{d:1.0,len:2.4,k:'quick'},shinra_arthur:{d:1.13,len:2.8},shinra_maki:{d:1.62,len:2.8},shinra_vulcan:{d:.6,len:2.6,k:'quick'},hibana:{d:1.8,len:2.7},ogun:{d:1.7,len:3.0},captain_burns:{d:1.92,len:3.4,k:'big'}});
})();
