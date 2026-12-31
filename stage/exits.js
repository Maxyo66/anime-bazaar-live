// Friend exits on the pixel stage: every summoned friend leaves the way they really move in their show (Naruto's
// friends vanish in a puff of smoke like shadow clones, Soul Reapers Shunpo away, the Survey Corps zip off on ODM gear,
// winged friends beat their wings and fly...). S3.ex(K,n,me,t0,kind,o) runs one; o.pre adds a short in-character
// gesture first (bow, wave, salute...). Every exit travels: nobody pops out of existence except a jutsu smoke puff.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;
const clamp01=x=>Math.max(0,Math.min(1,x)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,easeIn=k=>k*k,easeOut=k=>1-(1-k)*(1-k);
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};
function legs(b,t,amt,rate=16){if(b.lL&&b.lR){b.lL.rotation.x=Math.sin(t*rate)*.7*amt;b.lR.rotation.x=-Math.sin(t*rate)*.7*amt}if(b.legs)b.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*rate+(i%2?Math.PI:0)+(i>1?1:0))*.7*amt)}
function gone(n){n.gone=true;if(n.o.parent)n.o.parent.remove(n.o)}
function camYaw(){return(S3.view&&S3.view.yaw!=null)?S3.view.yaw:Math.PI/4}
// the way out: away from the hero, bent toward the screen's side so the exit stays readable; o.dir overrides
function outDir(K,n,me,o){if(o.dir)return way(n,o.dir.clone().setY(0).normalize());const a=n.o.position.clone().setY(0),d=a.sub(me.pos.clone().setY(0));if(d.lengthSq()<.01){const Y=camYaw();d.set(Math.cos(Y),0,-Math.sin(Y))}d.normalize();
 const Y=camYaw(),r=K.V(Math.cos(Y),0,-Math.sin(Y));if(d.dot(r)<0)r.negate();return way(n,d.multiplyScalar(.55).addScaledVector(r,.45).normalize())}
const way=(n,d)=>S3.clearWay?S3.clearWay(n.o,n.o.position,d):d; // never out through somebody (WALK-1224)
function faceDir(n,d){n.o.rotation.y=Math.atan2(d.x,d.z)}
function glowBit(K,r,col,op=.9){const m=K.glow(r,col,op);m.castShadow=false;return m}
function puff(K,p,col,r,life,v){const m=glowBit(K,r,col,.85);m.position.copy(p);K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.05,dt));const k=e.t/life;m.scale.setScalar(1+k*1.8);m.material.opacity=.85*(1-k);return k<1})}
function dustKick(K,p,col=0xcfc4b0,n=6,s=1){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2;puff(K,p.clone().setY(.08),col,.1*s,.5,K.V(Math.cos(a)*1.4*s,.35+Math.random()*.4,Math.sin(a)*1.4*s))}}
// a fading copy of the friend left on the spot (afterimage), via Saitama's ghostMesh when it is loaded
function ghost(K,n,life=.35,op=.45){if(!S3.sai||!S3.sai.ghostMesh||!n.o.parent)return;const m=S3.sai.ghostMesh(K,n.o,op,.2);K.add(m,(e)=>{m.material.opacity=op*(1-e.t/life);return e.t<life})}
// fade every material of the friend (cloned first so shared materials elsewhere stay solid)
// (multi-material meshes - Pandora's Actor's coat - fade every material; a throw here used to strand the friend on stage)
// see-through from 0 (solid) to 1 (gone). The copies keep the stage's lighting shader and are marked as finished ones:
// before 12-25 the look pass took them for unfinished ones and put the shared solid material back a frame later, so nobody
// really faded and the shared material got the fade instead. All but solid counts as solid, so a Stand is never see-through
const ownMat=x=>{const v=x.isMeshToonMaterial&&x.userData.abKey!=null&&!x.userData.abVar&&!x.map&&S3._st&&S3._st();if(v&&v.look&&v.look.on&&v.matV)x=v.matV(x.userData.abKey,'rim');const c=x.clone();c.onBeforeCompile=x.onBeforeCompile;c.customProgramCacheKey=x.customProgramCacheKey;c.userData=Object.assign({},x.userData,{own:true});if(c.userData.abKey!=null&&!c.userData.abVar)c.userData.abVar='fade';return c};
function fadeTo(n,k){n.o.traverse(m=>{if(!m.isMesh||!m.material)return;const arr=Array.isArray(m.material);if(!m.userData.exM){m.userData.op0=arr?m.material.map(x=>x.opacity):m.material.opacity;m.userData.tr0=arr?m.material.map(x=>x.transparent):m.material.transparent;m.material=arr?m.material.map(ownMat):ownMat(m.material);m.userData.exM=1;m.castShadow=false}
 const set=(x,o,t)=>{x.opacity=k<.1?o:o*(1-k);const w=k>=.1||t;if(x.transparent!==w){x.transparent=w;x.needsUpdate=true}};if(arr)m.material.forEach((x,i)=>set(x,m.userData.op0[i],m.userData.tr0[i]));else set(m.material,m.userData.op0,m.userData.tr0)})}
function streak(K,a,b,col,w=.06,life=.3){const T=K.T,d=b.clone().sub(a),L=d.length();if(L<.05)return;const m=new T.Mesh(new T.BoxGeometry(w,w,L),K.BM(col,.6));m.castShadow=false;m.position.copy(a).addScaledVector(d,.5);m.lookAt(b);K.add(m,(e)=>{const k=e.t/life;m.material.opacity=.6*(1-k);m.scale.x=m.scale.y=1-k*.7;return k<1})}

// ----- gestures before leaving -----
const PRE={
 bow:[.55,{lean:.55,look:.2,aR:.1,aL:.1}],
 bowDeep:[.7,{lean:.85,look:.3,aR:.2,aRz:.3,aL:.2,aLz:-.3}],
 wave:[.6,(n,e)=>({aR:-2.7,aRz:-.3+Math.sin(e*14)*.35,aRf:-.3})],
 salute:[.6,{aR:-2.0,aRz:-.6,aRf:-2.1,look:.05}],
 heart:[.6,{aR:-1.6,aRz:-.4,aRf:-2.3,aL:-1.6,aLz:.4,aLf:-2.3}],   // Survey Corps fist over the heart (right fist, left behind)
 thumb:[.5,{aR:-1.5,aRz:-.2,aRf:-.6}],
 nod:[.4,(n,e)=>({look:Math.sin(e*9)*.25})],
 point:[.5,{aR:-1.55,aRz:.0,aRf:-.1,look:.05}],
 flex:[.6,{aR:-1.6,aRz:1.4,aRf:-2.2,aL:-1.6,aLz:-1.4,aLf:-2.2,crouch:.08}],
 fist:[.45,{aR:-2.8,aRz:-.2,aRf:-.2}],
 shrug:[.5,{aR:-.3,aRz:.7,aRf:-1.6,aL:-.3,aLz:-.7,aLf:-1.6,look:-.1}],
 hips:[.5,{aR:-.2,aRz:-.8,aRf:-1.9,aL:-.2,aLz:.8,aLf:-1.9,look:.1}],
 crouch:[.25,{crouch:.22,lean:.3,aR:.6,aL:.6}],
 glasses:[.55,{aR:-2.0,aRz:-.15,aRf:-2.6,look:.05}],
 coin:[.6,(n,e)=>({aR:-1.4-(e>.25?.5:0),aRz:-.1,aRf:-1.3,look:-.2-Math.min(e,.3)})],
 sip:[.7,{aR:-2.2,aRz:-.45,aRf:-2.4,look:-.3}],
 cig:[.7,{aR:-1.8,aRz:-.35,aRf:-2.5,look:-.05}],
 cackle:[.55,(n,e)=>({aR:-2.8,aRz:.5,aL:-2.8,aLz:-.5,look:-.3+Math.sin(e*20)*.08,lean:-.15})],
 hallelujah:[.6,{aR:-2.4,aRz:1.0,aL:-2.4,aLz:-1.0,look:-.25,lean:-.1}],
};
function pre(K,n,t0,name){const P=PRE[name];if(!P)return 0;const [d,p]=P;const full0=n.full;n.full=true;
 if(typeof p==='function')K.at(t0,()=>K.add(K.group(),(e)=>{if(!n.o.parent||n.gone)return false;n.pose={...REST,...p(n,e.t)};return e.t<d}));else K.at(t0,()=>{if(n.o.parent)n.pose={...REST,...p}});
 K.at(t0+d,()=>{if(n.o.parent)n.pose={...REST};n.full=full0});return d+.08}

// DB-family flight: bright edge, readable character, full flame envelope, short wake.
const KI_PALETTES=Object.freeze({
 base:{edge:0xa4d4ff,core:0xf1fcff,teeth:7,reach:1,flow:1,spread:1},
 ssj:{edge:0xff9d15,core:0xffed85,teeth:7,reach:1.05,flow:1.05,spread:1.04},
 ssb:{edge:0x2868ff,core:0x7ef3ff,teeth:8,reach:1.13,flow:1.04,spread:1.03},
 ssg:{edge:0xf22138,core:0xff9960,teeth:5,reach:.88,flow:.77,spread:.96},
 ui:{edge:0xadbfff,core:0xffffff,teeth:5,reach:.63,flow:.65,spread:.95},
 ego:{edge:0x951df8,core:0xe88dff,teeth:6,reach:1.18,flow:.82,spread:1.08},
 ssj4:{edge:0xf35465,core:0xffcb65,teeth:7,reach:1.08,flow:.94,spread:1.07},
});
const FIG_KI=new Map(Object.entries({goku_ssj:"ssj",vegeta_super:"ssj",vegeta_majin:"ssj",goku_ssb:"ssb",goku_blue:"ssb",vegeta_blue:"ssb",goku_god:"ssg",vegeta_god:"ssg",goku_ui:"ui",vegeta_ego:"ego",goku_ssj4:"ssj4"}));
function flightForm(n,style){
 // Read the flyer, not the summoner. A skin only counts while its styled figure is the one on screen.
 const f=n.kiForm??style.form??FIG_KI.get(n.fig)??(n.fig==="goku"&&(n.skin==="goku_god"||n.skin==="goku_ssj4")?FIG_KI.get(n.skin):"base");
 return Object.hasOwn(KI_PALETTES,f)?f:"base";
}
// Measure the actual head and hair in actor space, not the nominal fighter height.
function headKiBounds(K,n){
 const T=K.T,o=n.o,root=n.b?.head||o,points=[],point=new T.Vector3();
 o.updateWorldMatrix(true,true);
 const inv=o.matrixWorld.clone().invert(),mx=new T.Matrix4();
 let top=-Infinity;
 root.traverseVisible(m=>{
  if(!m.isMesh||!m.geometry||!m.material||[m.material].flat().every(mt=>mt.transparent))return;
  const pos=m.geometry.attributes.position;if(!pos)return;
  mx.multiplyMatrices(inv,m.matrixWorld);
  for(let j=0;j<pos.count;j++){point.fromBufferAttribute(pos,j).applyMatrix4(mx);top=Math.max(top,point.y);points.push(point.y,point.x*point.x+point.z*point.z);}
 });
 if(!Number.isFinite(top))return {top:(n.h||1.65)*1.17,radius:(n.h||1.65)*.19};
 let radius=0;for(let j=0;j<points.length;j+=2)if(points[j]>top-.46)radius=Math.max(radius,points[j+1]);
 return {top,radius:Math.sqrt(radius)};
}
function dragonKi(K,style){
 const T=K.T,steps=28,
  rings=[[-.10,.09,.03],[-.02,.34,.66],[.18,.43,1],[.49,.49,1],[.86,.52,1],[1.17,.49,1],[1.45,.435,.98],[1.66,.405,.98],[1.84,.34,.96],[2.01,.215,.80],[2.19,.11,.53],[2.31,.012,.05]],
  wakeRows=[[.20,.29,.02],[-.10,.32,.45],[-.33,.26,.52],[-.54,.19,.44],[-.77,.11,.31],[-1.01,.049,.16],[-1.19,.003,0]];
 const edgeColor=new T.Color(),coreColor=new T.Color(),color=new T.Color();
 const build=(rows,cols,loop,side,materialAlpha,order)=>{
  const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(rows*cols*3),3).setUsage(T.DynamicDrawUsage),
   c=new T.BufferAttribute(new Float32Array(rows*cols*4),4).setUsage(T.DynamicDrawUsage),indices=[];
  for(let r=0;r<rows-1;r++)for(let j=0;j<(loop?cols:cols-1);j++){
   const a=r*cols+j,b=r*cols+(j+1)%cols;indices.push(a,a+cols,b,b,a+cols,b+cols);
  }
  g.setIndex(indices);g.setAttribute('position',p);g.setAttribute('color',c);
  const m=K.BM(0xffffff,materialAlpha);m.side=side;m.vertexColors=true;m.depthWrite=false;
  const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;mesh.castShadow=false;mesh.renderOrder=order;
  return {mesh,p,c};
 };
 let a;
 return (n,t,k)=>{
  if(!a){
   const root=K.group(),back=build(rings.length,steps,true,T.BackSide,.97,0),front=build(rings.length,steps,true,T.FrontSide,.96,1),
    wake=build(wakeRows.length,5,false,T.DoubleSide,.62,0);
   const flames=build(2,11,false,T.DoubleSide,.91,0);root.add(wake.mesh,back.mesh,front.mesh,flames.mesh);root.userData.dbzFlightAura=true;root.userData.dbzFigure=style.id;root.userData.owner=n.o.uuid;
   a={root,wake,back,front,flames,center:K.V(0,0,0),old:K.V(0,0,0),forward:K.V(0,1,0),side:K.V(1,0,0),view:K.V(0,0,1),localView:K.V(0,0,1),q:new T.Quaternion(),v:K.V(0,0,0),pt:K.V(0,0,0),end:K.V(0,0,0),started:false,head:headKiBounds(K,n)};
   K.add(root,()=>!!n.o.parent&&!n.gone);
  }
  const {root,wake,back,front,flames,center,old,forward,side,view,localView,q,v,pt,end}=a,st=S3._st();
  const form=flightForm(n,style),pal=KI_PALETTES[form];
  edgeColor.setHex(pal.edge);coreColor.setHex(pal.core);
  n.o.updateMatrixWorld(true);n.o.getWorldQuaternion(q);
  center.copy(n.o.position);center.y+=(n.h||1.5)*.48;
  st.cam.getWorldDirection(view).negate();
  localView.copy(view).applyQuaternion(q.clone().invert());
  root.position.copy(n.o.position);const sy=(n.h||1.65)/1.5,sx=Math.sqrt(sy)*(style.width||1)*pal.spread;
  if(a.started){v.copy(center).sub(old);if(v.lengthSq()>.000001)forward.lerp(v.normalize(),.72).normalize()}
  else {forward.set(Math.sin(n.o.rotation.y)*.2,1,Math.cos(n.o.rotation.y)*.2).normalize();a.started=true}
  old.copy(center);side.crossVectors(forward,view).normalize();if(side.lengthSq()<.01)side.set(1,0,0);
  const ignite=clamp01(.55+t/.10),fade=clamp01((1-k)*7),power=ignite*fade,phase=st.rm?0:t*9.5*pal.flow;
  const headTop=a.head.top+Math.max(.095,sy*.09),headWidth=a.head.radius+.065*sy;
  for(let row=0;row<rings.length;row++){
   const [y,R,A]=rings[row];
   for(let j=0;j<steps;j++){
    const h=j/steps*Math.PI*2,cs=Math.cos(h),sn=Math.sin(h),light=clamp01(1-Math.abs(cs*localView.x+sn*localView.z));
    // Jagged tongues are broad enough to read at stage pixel size, with no strobing particles.
    const tongue=Math.pow(.5+.5*Math.cos(h*pal.teeth+phase*.52+row*.90),3);
    const profile=row>=7?[1,1,.66,.39,.04][row-7]:0;
    const radius=Math.max(R*sx,headWidth*profile*1.19);
    const r=radius*(.91+.26*tongue+Math.sin(h*3-phase+row*.88)*.085);
    const wrapY=row>=7?Math.max(y*sy,headTop+[-.28,.065,.16,.235,.32][row-7]*sy):y*sy;
    const H=wrapY+(row>2?1:0)*tongue*(row>=9?.20:row>5?.17:.20)*pal.reach*sy-(row<3?.07*tongue*sy:0);
    v.set(r*cs,H,r*sn).applyQuaternion(q);
    // Let the scene depth hide any below-floor flame during a steep bank; do not flatten the crown.
    const at=row*steps+j,edge=Math.pow(light,3.1),flare=Math.pow(tongue,1.45)*Math.sqrt(light);
    color.copy(edgeColor).lerp(coreColor,clamp01(.24+.64*edge+.53*flare));
    back.p.setXYZ(at,v.x,v.y,v.z);front.p.setXYZ(at,v.x,v.y,v.z);
    back.c.setXYZW(at,color.r,color.g,color.b,power*A*(row>=7?.22+.68*edge+.13*flare:.15+.63*edge+.18*flare));
    front.c.setXYZW(at,color.r,color.g,color.b,power*A*(row>=7?.045+.73*edge+.18*flare:.024+.64*edge+.28*flare));
   }
  }
  for(let i=0;i<wakeRows.length;i++){
   const [d,width,alpha]=wakeRows[i];pt.copy(center).sub(root.position).addScaledVector(forward,(d*(.90+k*.20)-.60)*sy).addScaledVector(view,-.17);
   pt.y=Math.max(.026-root.position.y,pt.y);end.copy(pt).add(root.position);
   for(let j=0;j<5;j++){
    v.copy(pt).addScaledVector(side,width*sx*[-1,-.68,0,.68,1][j]);const at=i*5+j;
    wake.p.setXYZ(at,v.x,v.y,v.z);
    const c=j===0||j===4?edgeColor:coreColor;
    wake.c.setXYZW(at,c.r,c.g,c.b,power*alpha*clamp01((t-.045)*8)*[0,.66,.95,.66,0][j]);
   }
  }
  // Broad tapered flame tongues along the bright outer rim of both sides, not motes.
  const yaw=Math.atan2(localView.z,localView.x)+Math.PI/2;
  for(let j=0;j<11;j++){
   const h=yaw+(j<5?0:Math.PI),J=j<5?j:j-6,sep=j===5,high=(J===1||J===3),cs=Math.cos(h),sn=Math.sin(h);
   const f=st.rm?0:.075*Math.sin(phase+J*1.7+(j<5?0:1.3));
   const y=.18+J*.335, radius=(J===4?.33:.48)+f;
   for(let r=0;r<2;r++){
    const far=r?(high?.22:.025):-.065, hgt=r?(high?.44:.10)*pal.reach:0, at=r*11+j;
    v.set((radius+far)*cs*sx,(y+hgt)*sy,(radius+far)*sn*sx).applyQuaternion(q);
    if(sep)v.set(0,.89*sy,0).applyQuaternion(q);
    // Like the body shell, the flame tongues retain their geometry through rolls.
    flames.p.setXYZ(at,v.x,v.y,v.z);
    flames.c.setXYZW(at,r?edgeColor.r:coreColor.r,r?edgeColor.g:coreColor.g,r?edgeColor.b:coreColor.b,sep?0:power*(r?(high?.49:.075):.39));
   }
  }
  for(const g of [back,front,wake,flames])g.p.needsUpdate=g.c.needsUpdate=true;
  root.userData.stats={k,anchor:center.toArray(),tail:end.toArray(),fullWrap:true,form,headTop:a.head.top,headWidth:a.head.radius,crownFloor:headTop+.065*sy};
 };
}

// Call this after posing when a move already owns the actor\u0027s flight path (e.g. the Ginyu Force).
function kiFlight(K,n,t,k,style={}){if(!n||!n.o||!n.o.parent||n.gone)return;if(!n.dbzFlightAura)n.dbzFlightAura=dragonKi(K,style);n.dbzFlightAura(n,t,k);}

// ----- the exits -----
const KIND={
 // on foot, at a pace (o.speed m/s); o.bob for a heavy tread, o.dust for footfall dust
 walk(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||3.4,dur=D/(o.speed||4.2),b=a.clone().addScaledVector(d,D);faceDir(n,d);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.lerpVectors(a,b,k);if(o.bob)n.o.position.y=a.y+Math.abs(Math.sin(e.t*7))*o.bob;legs(n.b,e.t,o.legs??.8,o.rate||11);if(o.dust&&Math.random()<.08)dustKick(K,n.o.position,o.dustCol,2,.4);if(o.tick)o.tick(n,e.t,k);if(k>=1)gone(n);return k<1})},
 // sprinting off, leaning in, dust off the heels
 run(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||5.5,dur=D/(o.speed||9),b=a.clone().addScaledVector(d,D);faceDir(n,d);n.full=true;n.pose={...REST,lean:o.lean??.35,aR:-.9,aRf:-1.4,aL:.6,aLf:-1.4};dustKick(K,a,o.dustCol,5,.8);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.lerpVectors(a,b,easeIn(Math.min(1,k*1.15))*.0+k);n.o.position.y=a.y+Math.abs(Math.sin(e.t*12))*.05;legs(n.b,e.t,1,20);
   const s=Math.sin(e.t*20);n.pose.aR=-.9*s;n.pose.aL=.9*s;if(Math.random()<.25)dustKick(K,n.o.position,o.dustCol,1,.5);if(o.tick)o.tick(n,e.t,k);if(k>=1)gone(n);return k<1})},
 // a big jump: crouch, spring up and out on an arc off the stage (o.h height, o.dist), dust ring on take-off
 leap(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||7,H=o.h||4,dur=o.d||.85;faceDir(n,d);n.full=true;n.pose={...REST,crouch:.25,lean:.35,aR:.7,aL:.7};
  K.at(.18,()=>{if(!n.o.parent)return;dustKick(K,a,o.dustCol,8,1.1);K.flatRing&&K.flatRing(a.clone().setY(.06),o.ringCol||0xe8e0d0,.9,.25,.4);n.pose={...REST,lean:-.15,aR:-2.6,aRz:-.3,aL:-2.6,aLz:.3,lL:.3,lR:-.5};
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.copy(a).addScaledVector(d,D*k);n.o.position.y=a.y+Math.sin(Math.min(k,.5)*Math.PI)*H*(k>.5?1:1)+(k>.5?(k-.5)*H*.6:0);
    if(o.spin)n.o.rotation.x=-k*Math.PI*2*o.spin;if(o.tick)o.tick(n,e.t,k);if(k>=1)gone(n);return k<1})})},
 // Shunpo (Soul Reapers): a dip of the knees, then a blur along the ground - afterimages left behind, a pale streak,
 // dust kicked where they stood; the body really crosses the distance, just very fast
 shunpo(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||7,dur=o.d||.16;faceDir(n,d);n.full=true;n.pose={...REST,crouch:.12,lean:.3};
  K.at(.14,()=>{if(!n.o.parent)return;ghost(K,n,.45,.5);dustKick(K,a,o.dustCol,6,.8);let last=0;
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);const p0=n.o.position.clone();n.o.position.copy(a).addScaledVector(d,D*easeIn(k));if(o.y)n.o.position.y=a.y+Math.sin(k*Math.PI)*o.y;
    if(e.t-last>.04){last=e.t;ghost(K,n,.3,.35)}streak(K,p0.clone().setY(.9),n.o.position.clone().setY(.9),o.col||0xf0f0f4,.05,.25);if(k>=1)gone(n);return k<1})})},
 // Hirenkyaku (Quincy): glowing reishi discs light up under the feet and he glides fast along them
 hirenkyaku(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||7,dur=o.d||.32,col=o.col||0x9ad8ff;faceDir(n,d);
  for(let i=0;i<6;i++){const p=a.clone().addScaledVector(d,D*i/6).setY(.05);K.at(i*dur/6,()=>{const c=new K.T.Mesh(new K.T.RingGeometry(.18,.42,18),K.BM(col,.8));c.rotation.x=-Math.PI/2;c.position.copy(p);c.castShadow=false;
   K.add(c,(e)=>{c.material.opacity=.8*(1-e.t/.5);c.scale.setScalar(1+e.t*.8);return e.t<.5})})}
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.copy(a).addScaledVector(d,D*ease(k));n.o.position.y=a.y+.06;if(Math.random()<.5)ghost(K,n,.25,.3);if(k>=1)gone(n);return k<1})},
 // a ninja smoke puff (Naruto): the cloud bursts round them, they shrink inside it and are gone as it thins
 smoke(K,n,me,o){const p=n.o.position.clone(),s=o.s||1,col=o.col||0xeeeeea,h=(n.h||1.7);
  for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,r=Math.random();const q=p.clone().add(K.V(Math.cos(a)*.25*s,.15+Math.random()*h*.9,Math.sin(a)*.25*s));puff(K,q,i%3?col:0xd8d8d4,(.16+Math.random()*.12)*s*Math.max(1,h/1.7),.7+Math.random()*.3,K.V(Math.cos(a)*(.8+r)*s,.2+Math.random()*.5,Math.sin(a)*(.8+r)*s))}
  const s0=n.o.scale.x;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.14);n.o.scale.setScalar(s0*(1-k*.95));if(k>=1)gone(n);return k<1})},
 // flight: lift-off and away, climbing (o.flap(n,t) beats wings; o.trail colour leaves a ki/flame/glow trail)
 fly(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||7,H=o.h||5.5,dur=o.d||1.2;faceDir(n,d);n.full=true;n.pose={...REST,...(o.pose||{lean:.4,aR:.3,aL:.3})};
  if(o.lift!==false)dustKick(K,a,o.dustCol,6,.9);
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur),u=o.ease==='out'?easeOut(k):easeIn(k);n.o.position.copy(a).addScaledVector(d,D*u);n.o.position.y=a.y+H*(o.ease==='out'?easeOut(k):Math.pow(k,1.4))+(o.bob?Math.sin(e.t*o.bob)*.08:0);
   if(o.tilt!==false)n.o.rotation.x=(o.tilt||.35)*Math.min(1,k*3);if(o.flap)o.flap(n,e.t,k);if(o.trail&&Math.random()<.7){const q=n.o.position.clone().add(K.V(0,(n.h||1.7)*.45,0));puff(K,q,o.trail,.12*(o.trailS||1),.45,K.V(0,0,0))}
   if(o.tick)o.tick(n,e.t,k);if(k>=1)gone(n);return k<1})},
 // Opt-in only: DBZ/DB Super exits use ki instead of dust. Other flyers keep their normal effects.
 kiFly(K,n,me,o){KIND.fly(K,n,me,{...o,lift:false,trail:null,tick:(n,t,k)=>{if(o.tick)o.tick(n,t,k);kiFlight(K,n,t,k,o.ki||{})}})},
 // psychic / zero-gravity float: drifts up slowly with a soft glow round them, turning lazily
 float(K,n,me,o){o.d=o.d||1.6;o.h=o.h||5;o.dist=o.dist||4;o.ease='in';o.tilt=false;o.lift=false;const col=o.col||0x7af0a0;
  const r=S3.kit.mesh(new S3.kit.T.SphereGeometry(.55,32,20),S3.kit.bubble(col,.18));r.castShadow=false;r.scale.set(1,(n.h||1.7)/1.1,1);K.add(r,(e)=>{if(!n.o.parent)return false;r.position.copy(n.o.position).add(K.V(0,(n.h||1.7)*.5,0));return true});
  const tick=o.tick;o.tick=(n2,t,k)=>{n.o.rotation.y+=(o.spin||.6)*.016;if(tick)tick(n2,t,k)};KIND.fly(K,n,me,o)},
 // ODM gear (Attack on Titan): two anchors fire up and out, the cables snap taut, and they are reeled off into the air
 // with bursts of gas, the body swinging from the lines
 odm(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||9,H=o.h||6,dur=o.d||.9;faceDir(n,d);n.full=true;n.pose={...REST,crouch:.15,lean:.25,aR:-.4,aRf:-.8,aL:-.4,aLf:-.8};
  const side=K.V(d.z,0,-d.x),anc=[a.clone().addScaledVector(d,D).addScaledVector(side,1.2).setY(H+1.5),a.clone().addScaledVector(d,D).addScaledVector(side,-1.2).setY(H+1.5)];
  const T=K.T,cables=anc.map(()=>{const m=new T.Mesh(new T.BoxGeometry(.03,.03,1),K.BM(o.cable||0x2a2a30));m.castShadow=false;return m});
  K.at(.05,()=>cables.forEach((c,i)=>{c.position.copy(a);K.add(c,(e)=>{if(!n.o.parent)return false;const from=n.o.position.clone().add(K.V(0,.85,0)),shot=clamp01(e.t/.16),to=from.clone().lerp(anc[i],shot);const L=from.distanceTo(to);c.scale.z=Math.max(.01,L);c.position.copy(from).lerp(to,.5);c.lookAt(to);return true})}));
  K.at(.22,()=>{if(!n.o.parent)return;dustKick(K,a,o.dustCol,6,.9);n.pose={...REST,lean:.45,aR:-2.2,aRz:-.4,aL:-2.2,aLz:.4,lL:.6,lR:.2};
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur),u=easeIn(k);const tgt=anc[0].clone().lerp(anc[1],.5);n.o.position.lerpVectors(a,tgt.clone().setY(H),u);n.o.position.y+=Math.sin(k*Math.PI)*-.6;
    n.o.rotation.z=Math.sin(e.t*7)*.25;if(Math.random()<.6)puff(K,n.o.position.clone().add(K.V(0,.7,0)).addScaledVector(d,-.2),0xf2f2f2,.12,.5,d.clone().multiplyScalar(-1.2).add(K.V(0,-.2,0)));if(k>=1){gone(n);cables.forEach(c=>c.parent&&c.parent.remove(c))}return k<1})})},
 // into the shadow (Shadow Monarch's soldiers): a black pool spreads under them and they sink down into it
 shadow(K,n,me,o){const p=n.o.position.clone().setY(.04),h=(n.h||1.7)*(o.depth||1.15),dur=o.d||.8;const pool=new K.T.Mesh(new K.T.CircleGeometry(Math.max(.6,(o.r||.6)),24),K.BM(0x0a0614,.9));pool.rotation.x=-Math.PI/2;pool.position.copy(p);pool.castShadow=false;pool.scale.setScalar(.01);
  K.add(pool,(e)=>{const k=e.t<.25?easeOut(e.t/.25):e.t>dur+.1?Math.max(0,1-(e.t-dur-.1)/.3):1;pool.scale.setScalar(Math.max(.01,k));return e.t<dur+.4});
  const y0=n.o.position.y;K.at(.2,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.y=y0-h*easeIn(k);if(Math.random()<.5)puff(K,p.clone().add(K.V((Math.random()-.5)*.8,.1,(Math.random()-.5)*.8)),o.col||0x3a1a6a,.08,.6,K.V(0,.8,0));if(k>=1)gone(n);return k<1}))},
 // through a Gate (Overlord): a black oval opens beside them, they turn and step in, it closes
 gate(K,n,me,o){const Y=camYaw(),d=o.dir?o.dir.clone().normalize():K.V(Math.cos(Y),0,-Math.sin(Y)).multiplyScalar(.55).add(K.V(-Math.sin(Y),0,-Math.cos(Y)).multiplyScalar(.85)).normalize(),a=n.o.position.clone(),gp=a.clone().addScaledVector(d,1.3).setY(0),h=Math.max(2.2,(n.h||1.7)*1.25);
  const G=K.group();const disc=new K.T.Mesh(new K.T.CircleGeometry(.5,28),K.BM(0x060408,.95));disc.scale.set(1.3,h,1);disc.position.y=h*.52;disc.castShadow=false;const rim=new K.T.Mesh(new K.T.RingGeometry(.48,.56,28),K.BM(0x5a3a8a,.7));rim.scale.copy(disc.scale);rim.position.copy(disc.position);rim.position.z=-.012;rim.castShadow=false;disc.material.side=rim.material.side=K.T.DoubleSide;G.add(disc,rim);G.position.copy(gp);G.rotation.y=Math.atan2(d.x,d.z)+Math.PI;G.scale.set(.01,.01,1);
  K.add(G,(e)=>{const k=e.t<.3?easeOut(e.t/.3):e.t>1.25?Math.max(.01,1-(e.t-1.25)/.3):1;G.scale.set(Math.max(.01,k),Math.max(.01,k),1);return e.t<1.6});
  faceDir(n,d);K.at(.35,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.8);n.o.position.lerpVectors(a,gp.clone().addScaledVector(d,.25),k);legs(n.b,e.t,.7,11);if(k>.75)fadeTo(n,(k-.75)/.25);if(k>=1)gone(n);return k<1}))},
 // a ghostly memory fades away, rising a little, with soft motes
 fade(K,n,me,o){const p=n.o.position.clone(),dur=o.d||1.1,col=o.col||0xe8f0ff;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);fadeTo(n,ease(k));n.o.position.y=p.y+k*.4;
  if(Math.random()<.5){const q=p.clone().add(K.V((Math.random()-.5)*.6,Math.random()*(n.h||1.7),(Math.random()-.5)*.6));puff(K,q,col,.05,.8,K.V(0,.5,0))}if(k>=1)gone(n);return k<1})},
 // dissolves into dark mist (undead summons) that boils up and drifts off
 mist(K,n,me,o){const p=n.o.position.clone(),dur=o.d||.7,col=o.col||0x1a1424;for(let i=0;i<14;i++)K.at(i*.04,()=>{const a=Math.random()*Math.PI*2;puff(K,p.clone().add(K.V(Math.cos(a)*.3,Math.random()*(n.h||1.7),Math.sin(a)*.3)),col,.16+Math.random()*.1,.9,K.V(Math.cos(a)*.4,.6,Math.sin(a)*.4))});
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);fadeTo(n,k);if(k>=1)gone(n);return k<1})},
 // swims down into the ground like water (Beam the Shark Fiend): a dive, a splash ring, then a fin cutting away
 dive(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||6,col=o.col||0x7a8a9a;faceDir(n,d);n.full=true;n.pose={...REST,lean:1.2,aR:-2.9,aL:-2.9};
  K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/.45);n.o.position.copy(a).addScaledVector(d,1.2*k);n.o.position.y=a.y+Math.sin(k*Math.PI)*.6-k*k*(n.h||1.7)*1.3;n.o.rotation.x=k*1.3;if(k>=1){gone(n);K.flatRing&&K.flatRing(a.clone().addScaledVector(d,1.2).setY(.06),col,1.1,.3,.5)}return k<1});
  K.at(.45,()=>{const fin=K.cone(.14,.4,o.fin||0x6a7a8e,0,0,0,4);fin.scale.z=.35;fin.castShadow=false;const s=a.clone().addScaledVector(d,1.2).setY(.18);fin.position.copy(s);fin.rotation.y=Math.atan2(d.x,d.z);
   K.add(fin,(e)=>{const k=clamp01(e.t/.9);fin.position.copy(s).addScaledVector(d,D*k);fin.position.y=.18-Math.max(0,k-.8)*1.5;if(Math.random()<.5)dustKick(K,fin.position,col,1,.4);return k<1})})},
 // Thunderclap and Flash (Zenitsu): a low crouch, then a lightning-fast dash leaving a yellow lightning trail
 thunder(K,n,me,o){const d=outDir(K,n,me,o),a=n.o.position.clone(),D=o.dist||8,dur=o.d||.18,col=o.col||0xffe060;faceDir(n,d);n.full=true;n.pose={...REST,crouch:.3,lean:.7,aR:.9,aL:.9};
  K.at(.35,()=>{if(!n.o.parent)return;dustKick(K,a,0xe8e0c0,8,1.1);let prev=a.clone().setY(.5);ghost(K,n,.4,.5);
   K.add(K.group(),(e)=>{if(!n.o.parent)return false;const k=clamp01(e.t/dur);n.o.position.copy(a).addScaledVector(d,D*k);const q=n.o.position.clone().setY(.5+Math.random()*.6);streak(K,prev,q,col,.06,.45);prev=q;if(k>=1)gone(n);return k<1})})},
};
S3.ex=function(K,n,me,t0,kind,o={}){K.at(t0,()=>{if(!n||!n.o||!n.o.parent||n.gone)return;let t=0;if(o.pre)t=pre(K,n,0,o.pre);if(o.say)o.say(n);
 // a friend always leaves (the owner 12-13: Pandora's Actor's double stayed forever): if the exit throws, or something keeps
 // the figure on stage, it is taken off 6 s later
 K.at(t,()=>{if(!n.o.parent||n.gone)return;try{(KIND[kind]||KIND.walk)(K,n,me,o)}catch(e){console.warn('stage exit',e);n.o.parent&&n.o.parent.remove(n.o);return}
  K.at(6,()=>{if(n.o.parent&&!n.stay){console.warn('stage exit backstop',n.fig);K.dust(n.o.position.clone(),2,.15,0xcfcfd8,.3);n.o.parent.remove(n.o)}})})})};
S3.ex.kinds=KIND;S3.ex.kiFlight=kiFlight;S3.ex.puff=puff;S3.ex.dust=dustKick;S3.ex.ghost=ghost;S3.ex.fadeTo=fadeTo;S3.ex.streak=streak;S3.ex.pre=PRE;
})();
