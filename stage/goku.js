// Son Goku on the pixel stage: his figure (base, Super Saiyan, Ultra Instinct), the friends who run in for their cards
// (Krillin, Piccolo, kid Gohan, Chi-Chi, Master Roshi), and one staged move per card. Every move is its own animation.
// Looks checked against the Dragon Ball Z anime (dragonball.fandom.com appearance notes): Goku's orange gi over a dark
// blue undershirt, blue obi and wristbands, dark blue boots with yellow trim; Chi-Chi's purple dress with an orange cloth
// at the top and a yellow sash; Piccolo's purple gi, blue sash, white turban and cape. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const SKIN=0xf1d1b4,OR=0xf0862a,BLU=0x22408f,BOOT=0x1d2c66,YEL=0xe2b93b;
const lerp=(a,b,k)=>a+(b-a)*k,clamp01=k=>Math.max(0,Math.min(1,k)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const side=(K,f,x,d=0,y=0)=>f.pos.clone().add(K.V(x,y,K.toward(f)*d));
function summon(K,fig,pos,faceZ){const o=F[fig].build(K);if(S3.addNeck)S3.addNeck(K,o);o.userData.fighter=1;o.userData.h=F[fig].height;o.traverse(m=>{if(m.isMesh)m.castShadow=true});o.position.copy(pos);o.rotation.y=faceZ>0?0:Math.PI;return {o,b:o.userData.b,h:F[fig].height}}
function legs(b,t,amt){if(b.lL){b.lL.rotation.x=Math.sin(t*16)*.7*amt;b.lR.rotation.x=-Math.sin(t*16)*.7*amt}}
// a friend runs in from Goku's side to a spot, does their bit (act(e,t) from arrival), then runs back out
function friend(K,me,fig,spot,actLen,act){const enter=spot.clone().add(K.V(me.home.x>=0?2.6:-2.6,0,K.toward(me)*.6)),n=summon(K,fig,enter,K.toward(me));
 const runIn=.4,runOut=.4;K.add(n.o,(e)=>{const t=e.t;if(t<runIn){n.o.position.lerpVectors(enter,spot,t/runIn);n.o.rotation.y=t<runIn*.85?Math.atan2(spot.x-enter.x,spot.z-enter.z):(K.toward(me)>0?0:Math.PI);legs(n.b,t,1)}
  else if(t<runIn+actLen){legs(n.b,0,0);act(n,t-runIn)}else{const X=S3.ex&&FEX[fig];if(X){if(!e.ex){e.ex=1;legs(n.b,0,0);S3.ex(K,n,me,0,X[0],X[1])}return !!n.o.parent&&!n.gone}const k=(t-runIn-actLen)/runOut;n.o.position.lerpVectors(spot,enter,k);n.o.rotation.y=Math.atan2(enter.x-spot.x,enter.z-spot.z);legs(n.b,t,1);return k<1}return true});return n}
// how each friend leaves (stage/exits.js): the Z Fighters fly off on a ki trail, the Straw Hats each in their own way
const FEX={krillin:['kiFly',{h:5,dist:6,d:1.0,ki:{id:'krillin'},tilt:false,say:n=>{if(n.flightKi)n.flightKi.ready(n)},tick:(n,t,k)=>{if(n.flightKi)n.flightKi.tick(n,t,k)}}],piccolo:['kiFly',{h:6,dist:4,d:1.1,tilt:.1,ki:{id:'piccolo'}}],gohan:['kiFly',{h:5.5,dist:7,d:.9,tilt:false,tick:gohanZip,ki:{id:'gohan'}}],
 chichi:['walk',{speed:3.4,bob:.05,rate:12}],roshi:['walk',{speed:2,legs:.5,rate:8,bob:.03}],chopper:['run',{speed:6,tick:(n,t)=>{n.o.position.y=Math.abs(Math.sin(t*12))*.12}}],
 nami:['walk',{speed:3.8}],usopp:['run',{speed:12}],franky:['walk',{speed:3,bob:.05,dust:true,rate:8}],bulma:['walk',{speed:3.6}],nappa:['kiFly',{h:4,dist:8,d:1.1,ki:{id:'nappa',width:1.19}}]};
// glowing energy ball: soft halo + bright core
const ADD=(m,K)=>{m.material.blending=K.T.AdditiveBlending;m.material.depthWrite=false;m.material.transparent=true;return m};
function kiBall(K,r,col,core){const o=K.glow(r,col,.85),c=K.glow(r*.6,core),h=ADD(K.glow(r*1.7,col,.25),K);o.add(c,h);return o}
// a beam along +z from its origin, length set by scale.z: translucent body + bright core + rounded head
function beam(K,r,col,core){const T=K.T,g=K.group();const mk=(rr,c,o)=>{const geo=new T.CylinderGeometry(rr,rr,1,10,1,true);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);const m=new T.Mesh(geo,K.BM(c,o));return m};
 const body=mk(r,col,.72),cor=mk(r*.55,core,1),outer=ADD(mk(r*1.7,col,.18),K);body.add(outer);g.add(body,cor);const head=K.glow(r*1.6,col,.88);head.add(K.glow(r*.9,core),ADD(K.glow(r*2.6,col,.25),K));g.add(head);g.userData={body,cor,head};
 g.setLen=L=>{body.scale.z=cor.scale.z=Math.max(.001,L);head.position.z=L};g.setR=k=>{body.scale.x=body.scale.y=cor.scale.x=cor.scale.y=k;head.scale.setScalar(k)};g.setLen(.01);return g}
const aimAt=(o,from,to)=>{o.position.copy(from);o.lookAt(to)};
function ghost(o,K,op){const c=new K.T.Color();o.traverse(m=>{if(m.isMesh){c.copy(m.material.color).lerp(new K.T.Color(0xffffff),.35);m.material=K.BM(c.getHex(),op);m.castShadow=false;m.material.depthWrite=false;m.castShadow=false}});return o}

// Krillin flight: load onto planted feet, release upward, then tuck into the travel line.
function krillinFlight(K){
 const T=K.T,dir=K.V(0,0,1),wing=K.V(1,0,0),sole=K.V(0,0,0);
 const smooth=(a,b,t)=>{const u=clamp01((t-a)/(b-a));return u*u*(3-2*u)};
 let start,baseYaw,goalYaw,initial=null,legs=null;
 const parts=['body','head','aL','aR','aLf','aRf','handL','handR','lL','lR'],rest={};
 function ready(n){
  start=n.o.position.clone();baseYaw=n.o.rotation.y;initial=n.o.rotation.clone();
  for(const key of parts)rest[key]=n.b[key].rotation.clone();
  legs=['lL','lR'].map(key=>n.b[key].children.filter(o=>o.isMesh).map(mesh=>{
   const p=mesh.geometry.getAttribute('position');return {mesh,p,rest:new Float32Array(p.array)};
  }));
 }
 function bend(items,theta,ankle){
  const knee=-.32,heel=-.566;
  for(let j=0;j<items.length;j++){
   const {mesh,p,rest}=items[j];for(let i=0;i<p.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2],w=smooth(-.237,-.397,y),a=theta*w;
    const cy=Math.cos(a),sz=Math.sin(a);let Y=knee+(y-knee)*cy-z*sz,Z=(y-knee)*sz+z*cy;
    if(ankle&&j>0){const ay=knee+(heel-knee)*Math.cos(theta),az=(heel-knee)*Math.sin(theta),r=Y-ay,s=Z-az;
     Y=ay+r*Math.cos(ankle)-s*Math.sin(ankle);Z=az+r*Math.sin(ankle)+s*Math.cos(ankle);}
    p.setXYZ(i,x,Y,Z);
   }
   p.needsUpdate=true;mesh.geometry.computeVertexNormals();
  }
 }
 function tick(n,t,k){
  if(!start)ready(n);
  if(goalYaw==null){goalYaw=n.o.rotation.y;dir.set(Math.sin(goalYaw),0,Math.cos(goalYaw));wing.set(dir.z,0,-dir.x);}
  const b=n.b,root=n.o,p=clamp01((k-.17)/.83),load=smooth(0,.108,k)*(1-smooth(.123,.29,k)),
   push=smooth(.11,.26,k)*(1-smooth(.26,.46,k)),stream=smooth(.22,.58,k),blend=smooth(0,.11,k),
   steer=smooth(.085,.385,k),bank=.12*smooth(.20,.42,k)*(1-smooth(.47,.82,k));
  const dyaw=Math.atan2(Math.sin(goalYaw-baseYaw),Math.cos(goalYaw-baseYaw));
  const lean=.18*load+.27*push+.97*stream;
  root.rotation.set(lerp(initial.x,lean,blend),baseYaw+dyaw*steer,initial.z*(1-blend)+bank,'YXZ');
  root.position.copy(start).addScaledVector(dir,6*Math.pow(p,1.64)).addScaledVector(wing,.34*Math.sin(Math.PI*p)*p);
  const height=5*Math.pow(p,1.48);
  root.position.y=start.y+height;
  const pose=(key,x,y=0,z=0)=>{const e=rest[key];b[key].rotation.set(lerp(e.x,x,blend),lerp(e.y,y,blend),lerp(e.z,z,blend));};
  pose('body',.11*load+.06*stream,-.1*stream,-.055*stream);
  pose('head',-.12*load-.24*push-.88*stream,dyaw*.16*(1-steer),.05*stream);
  pose('aL',.32*load-.18*push+.19*stream,-.13*stream,-.13-.06*stream);
  pose('aR',.45*load+.07*push+.31*stream,.10*stream,.15+.05*stream);
  pose('aLf',-.54*load-1.12*push-.47*stream);
  pose('aRf',-.62*load-.83*push-.61*stream);
  pose('handL',.08*stream);pose('handR',.10*stream);
  pose('lL',-.44*load-.22*push+.07*stream,0,-.09+.06*stream);
  pose('lR',-.40*load+.26*push+.15*stream,0,.12-.052*stream);
  const theta1=.80*load+.13*push+.19*stream,theta2=.75*load+.36*push+.31*stream;
  bend(legs[0],theta1,-.36*load);bend(legs[1],theta2,-.32*load);
  // Compensate the hips through the load and push so neither boot slides into the floor.
  if(k<.33){
   root.updateMatrixWorld(true);let lowest=Infinity;
   for(const list of legs){
    const {mesh,p}=list[list.length-1];
    for(let i=0;i<p.count;i++){sole.fromBufferAttribute(p,i);mesh.localToWorld(sole);lowest=Math.min(lowest,sole.y);}
   }
   const lock=1-smooth(.17,.30,k);
   root.position.y=Math.max(root.position.y+(start.y+height-lowest)*lock,root.position.y-lowest);
  }
  root.updateMatrixWorld(true);const localUp=K.V(0,1,0).applyQuaternion(root.quaternion).normalize();
  const currentDir=dir.clone().multiplyScalar(6*1.64*Math.pow(Math.max(.001,p),.64)).addScaledVector(wing,.34*(Math.sin(Math.PI*p)+Math.PI*p*Math.cos(Math.PI*p)));currentDir.y=5*1.48*Math.pow(Math.max(.001,p),.48);
  root.userData.flightPose={phase:k,height,lean,yaw:root.rotation.y,goal:goalYaw,stream,load,knees:[theta1,theta2],alignment:localUp.dot(currentDir.normalize())};
 }
 return {ready,tick};
}

// ---------- figures ----------
// Goku's hair, built to his anime silhouette: a wide, palm-like spray of big spikes. Two tall spikes on top leaning
// apart, long spikes sticking straight out past each side of his head, a fan of spikes down the back, and bangs hanging
// over his forehead (three on one side, two on the other). Each entry: base x,y,z on the head, direction x,y,z, length,
// base radius.
const HAIR_BASE=[[-.05,.36,0,-.3,1,-.25,.44,.11],[.07,.36,-.02,.4,1,-.2,.4,.1],[0,.35,-.1,0,.75,-.85,.46,.11],
 [-.15,.31,-.02,-1,.5,-.1,.42,.095],[-.15,.21,-.07,-1,.08,-.3,.32,.085],[.15,.31,-.02,1,.55,-.1,.42,.095],[.15,.21,-.07,1,.08,-.3,.32,.085],
 [-.08,.27,-.15,-.45,.15,-1,.38,.1],[.08,.27,-.15,.45,.2,-1,.38,.1],[0,.15,-.15,0,-.45,-1,.32,.09],
 [-.11,.33,.14,-.25,-1,.3,.19,.055],[-.05,.34,.155,-.05,-1,.3,.21,.055],[-.135,.3,.12,-.6,-1,.15,.16,.05],[.06,.34,.155,.15,-1,.3,.17,.05],[.12,.33,.14,.5,-1,.2,.15,.05]];
// Super Saiyan: gold, every spike swept up and back, one long bang hanging over the forehead
const HAIR_SSJ=[[-.05,.37,0,-.15,1,-.2,.52,.11],[.07,.37,-.02,.2,1,-.15,.5,.11],[0,.36,-.1,0,1,-.5,.52,.11],
 [-.15,.31,-.03,-.75,1,-.15,.44,.095],[.15,.31,-.03,.75,1,-.15,.44,.095],[-.15,.22,-.08,-.8,.6,-.35,.34,.085],[.15,.22,-.08,.8,.6,-.35,.34,.085],
 [-.08,.28,-.15,-.3,.7,-1,.4,.1],[.08,.28,-.15,.3,.7,-1,.4,.1],[0,.16,-.15,0,.3,-1,.32,.09],[.04,.34,.155,.1,-1,.35,.22,.05]];
function spike(K,col,[x,y,z,dx,dy,dz,len,r]){const c=K.cone(r,len,col,0,0,0,4);const d=K.V(dx,dy,dz).normalize();c.quaternion.setFromUnitVectors(K.V(0,1,0),d);c.position.set(x,y,z).addScaledVector(d,len*.42);return c}
function gokuBuild(K,hair,hairCol,eye,aura){const {g,b}=human(K,{hip:.84,leg:OR,shoe:BOOT,lw:.17,ld:.2,lx:.11,arm:SKIN,aw:.14,al:.56,sx:.32,sy:.62,neck:.86});
 for(const l of [b.lL,b.lR])l.add(K.box(.2,.26,.23,BOOT,0,-.66,.01),K.box(.21,.04,.24,YEL,0,-.53,.01),K.box(.05,.12,.02,0xc0303a,0,-.68,.125));
 b.body.add(K.box(.5,.66,.3,OR,0,.36,0),K.box(.16,.22,.02,BLU,0,.6,.155),K.box(.52,.08,.32,BLU,0,.06,0),K.box(.09,.16,.04,BLU,.13,-.04,.16));
 // arms with elbows (for the Kamehameha wind-up): upper arm with the blue sleeve, forearm with the wristband and hand
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,.3,.16,SKIN,0,-.15,0),K.box(.17,.17,.18,BLU,0,-.06,0));
  const fo=K.group();fo.position.y=-.29;fo.add(K.box(.135,.29,.155,SKIN,0,-.14,0),K.box(.16,.1,.17,BLU,0,-.2,0),K.box(.12,.12,.14,SKIN,0,-.33,0));fo.userData.len=.36;a.add(fo);b[k]=fo}
 b.head.add(K.box(.3,.33,.3,SKIN,0,.16,0),K.box(.06,.035,.02,eye,-.07,.19,.155),K.box(.06,.035,.02,eye,.07,.19,.155),K.box(.07,.015,.02,0x6a3b20,0,.07,.155));
 // hair mass first, so no scalp shows between the spikes: a cap over the crown, the back of the head and the hairline
 b.hair=K.group(K.box(.34,.12,.34,hairCol,0,.36,-.01),K.box(.34,.26,.1,hairCol,0,.23,-.13),K.box(.05,.17,.28,hairCol,-.165,.27,-.03),K.box(.05,.17,.28,hairCol,.165,.27,-.03),K.box(.33,.05,.05,hairCol,0,.32,.145));
 for(const h of hair)b.hair.add(spike(K,hairCol,h));b.head.add(b.hair);
 if(aura){b.halo=K.glow(.45,aura,.12);b.halo.scale.set(.75,1.35,.75);b.halo.position.y=.05;b.body.add(b.halo)}return g}
F.goku={height:1.75,build:K=>gokuBuild(K,HAIR_BASE,0x141418,0x16161c)};
F.goku_ssj={height:1.8,build:K=>gokuBuild(K,HAIR_SSJ,0xf6d33c,0x2fb7a8,0xffe27a),idle:(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=.1+Math.sin(t*9)*.03}};
F.goku_ui={height:1.75,build:K=>gokuBuild(K,HAIR_BASE,0xd2d9e8,0xc9d2e6,0xcfe0ff),idle:(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=.08+Math.sin(t*5)*.03}};
// Krillin, Android/Cell era: compact build, bare scalp, crossed Turtle School gi and soft kung-fu shoes.
function krLoft(K,col,rings){
 const T=K.T,p=[],ix=[],N=20;
 for(const [y,w,d,x=0,z=0,fold=0] of rings)for(let j=0;j<N;j++){
  const a=j*2*Math.PI/N,f=1+fold*Math.cos(3*a+.75)+fold*.4*Math.sin(5*a);
  p.push(x+w*Math.cos(a)*f,y,z+d*Math.sin(a)*f);
 }
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;ix.push(a,b,a+N,b,b+N,a+N)}
 for(let j=1;j<N-1;j++){const k=(rings.length-1)*N;ix.push(0,j+1,j,k,k+j,k+j+1)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,K.M(col));return mesh;
}
F.krillin={height:1.5,build:K=>{
 const skin=0xf4bc91,deep=0xcf875e,gi=0xff752b,fold=0xc9501d,ink=0x35222b,blue=0x263b83;
 const {g,b}=human(K,{hip:.64,leg:gi,shoe:blue,lw:.2,ld:.25,lx:.117,arm:skin,aw:.13,al:.41,sx:.238,sy:.47,neck:.54});
 const jewel=(col,x,y,z,rx,ry,rz)=>{const m=K.ball(1,col,x,y,z,2);m.scale.set(rx,ry,rz);return m};
 const skinPart=(j,r)=>j.add(krLoft(K,skin,r));
 b.noNeck=true;
 b.body.add(krLoft(K,gi,[[.50,.134,.077],[.473,.213,.126],[.4,.224,.152],[.29,.201,.146,0,.007,.024],[.13,.171,.121],[.057,.176,.126],[-.045,.193,.133]]),
  krLoft(K,gi,[[.10,.17,.13],[.014,.197,.147],[-.067,.202,.143],[-.104,.161,.116]]),
  krLoft(K,blue,[[.12,.176,.128],[.098,.185,.139],[.044,.184,.14],[.026,.177,.133]]),
  krLoft(K,skin,[[.597,.068,.065],[.533,.079,.068],[.45,.077,.063]]));
 // Surface-following neckline insert, crossing cloth lapel, and small shell crest (no lettering).
 const patch=(pts,tris,col)=>{const q=new K.T.BufferGeometry();q.setAttribute('position',new K.T.Float32BufferAttribute(pts.flat(),3));q.setIndex(tris);q.computeVertexNormals();const m=new K.T.Mesh(q,K.M(col));m.material=m.material.clone();m.material.side=K.T.DoubleSide;m.userData.speckOK=1;return m};
 const chestProfile=[[.30,.204,.150,.007],[.40,.224,.152,0],[.473,.213,.126,0],[.50,.134,.077,0]];
 const onGi=(x,y,extra=0)=>{let i=1;while(i<chestProfile.length-1&&y>chestProfile[i][0])i++;const a=chestProfile[i-1],c=chestProfile[i],k=clamp01((y-a[0])/(c[0]-a[0]));const w=lerp(a[1],c[1],k),d=lerp(a[2],c[2],k),z=lerp(a[3],c[3],k);return [x,y,z+d*Math.sqrt(Math.max(0,1-(x/w)**2))+.012+extra]};
 const ribbon=(col,rows,layer)=>{const pts=[],tri=[];for(const [y,x0,x1] of rows)for(let j=0;j<=6;j++)pts.push(onGi(lerp(x0,x1,j/6),y,layer));for(let i=0;i<rows.length-1;i++)for(let j=0;j<6;j++){const a=i*7+j;tri.push(a,a+7,a+1,a+1,a+7,a+8)}b.body.add(patch(pts,tri,col))};
 ribbon(blue,[[.326,-.008,.017],[.36,-.037,.039],[.399,-.058,.058],[.435,-.084,.087],[.473,-.109,.111],[.49,-.09,.094]],0);
 ribbon(fold,[[.322,.013,.062],[.36,-.028,.013],[.399,-.065,-.027],[.435,-.098,-.056],[.473,-.134,-.083],[.488,-.118,-.076]],.004);
 const crest=jewel(0xf5e8cb,.133,.355,.128,.044,.043,.019);crest.rotation.y=.44;
 const shell=jewel(0x473b38,.142,.352,.144,.025,.019,.009);shell.rotation.y=.44;crest.userData.speckOK=shell.userData.speckOK=1;b.body.add(crest,shell);
 const knot=jewel(blue,-.099,.071,.136,.065,.041,.035);b.body.add(knot);
 const sash=krLoft(K,blue,[[.09,.025,.022,-.105,.136],[.038,.036,.022,-.123,.156],[-.101,.033,.018,-.136,.154],[-.138,.028,.015,-.151,.138]]);
 b.body.add(sash);
 for(const [l,s] of [[b.lL,-1],[b.lR,1]]){
  l.clear();l.add(krLoft(K,gi,[[.035,.094,.125,-s*.022],[-.069,.11,.144,-s*.012,0,.02],[-.18,.105,.138,s*.008,.002,.047],[-.335,.09,.116,s*.019,.017,.04],[-.48,.087,.105,s*.022,.004,.079],[-.548,.073,.083,s*.024,-.005,.091],[-.567,.061,.075,s*.025,-.005]]),
   krLoft(K,0xece1c9,[[-.535,.072,.086,s*.025],[-.571,.074,.087,s*.026],[-.59,.068,.084,s*.026]]),
   krLoft(K,blue,[[-.553,.072,.093,s*.025,.007],[-.581,.085,.12,s*.027,.049],[-.622,.087,.141,s*.028,.067],[-.644,.082,.133,s*.028,.067]]));
 }
 for(const [a,k,s] of [[b.aL,'L',-1],[b.aR,'R',1]]){
  a.clear();skinPart(a,[[.03,.035,.035],[.012,.067,.068],[-.049,.076,.073],[-.128,.065,.067],[-.205,.055,.056],[-.224,.049,.052]]);
  a.add(krLoft(K,gi,[[.074,.035,.041,-s*.04],[.05,.064,.063,-s*.023],[.007,.084,.087,-s*.01],[-.041,.088,.085],[-.079,.075,.079]]));
  const e=b['a'+k+'f']=K.group();e.position.y=-.198;a.add(e);
  skinPart(e,[[.043,.046,.046],[.006,.058,.061],[-.052,.064,.061],[-.13,.051,.047],[-.181,.04,.042]]);
  e.add(krLoft(K,blue,[[-.125,.056,.055],[-.143,.059,.057],[-.194,.054,.052],[-.204,.043,.043]]));
  const w=b['hand'+k]=K.group();w.position.y=-.196;e.add(w);
  const fist=jewel(skin,0,-.043,.006,.058,.062,.051);w.add(fist);
  const palm=K.group(jewel(skin,0,-.04,0,.056,.059,.033),jewel(skin,-s*.052,-.032,.018,.027,.041,.026));
  // Fingers share a broad base at game resolution but fan out at the knuckles.
  for(let i=0;i<4;i++){const f=jewel(skin,(i-1.5)*.024,-.095+(i===0||i===3?.012:0),.005,.017,.044,.02);f.rotation.z=(i-1.5)*.15;palm.add(f)}
  w.add(palm);palm.visible=false;w.userData={fist,palm};
 }
 const h=b.head,rx=.169,ry=.204,rz=.15,cy=.159,cz=-.004;
 h.add(jewel(skin,0,cy,cz,rx,ry,rz));
 for(const s of [-1,1]){
  const e=jewel(skin,s*.157,.122,.009,.047,.065,.043);e.rotation.z=-s*.16;
  const inner=jewel(deep,s*.176,.123,.042,.021,.033,.013);inner.rotation.z=-s*.16;h.add(e,inner);
 }
 const skinZ=(x,y)=>cz+rz*Math.sqrt(Math.max(.1,1-(x/rx)**2-((y-cy)/ry)**2));
 // Put all identifying marks on the curved face instead of floating squares.
 const face=(col,points)=>{let x=0,y=0;for(const p of points){x+=p[0];y+=p[1]}x/=points.length;y/=points.length;
  const pts=[[x,y,skinZ(x,y)+.005],...points.map(([x,y])=>[x,y,skinZ(x,y)+.004])],tri=[];
  for(let i=0;i<points.length;i++)tri.push(0,i+1,(i+1)%points.length+1);
  const m=patch(pts,tri,col);m.castShadow=false;h.add(m);
 };
 const oval=(col,x,y,w,r)=>face(col,Array.from({length:14},(_,i)=>[x+w*Math.cos(i*Math.PI/7),y+r*Math.sin(i*Math.PI/7)]));
 for(const s of [-1,1]){
  const eye=[[.026,.142],[.036,.192],[.091,.209],[.128,.173],[.117,.138],[.077,.129]].map(([x,y])=>[x*s,y]);
  face(ink,eye);face(0xfff2e9,eye.map(([x,y])=>[s*.075+(x-s*.075)*.86,.169+(y-.169)*.8]));
  oval(ink,s*.065,.167,.021,.031);
  face(ink,[[.02,.197],[.112,.222],[.134,.204],[.092,.204],[.026,.181]].map(([x,y])=>[x*s,y]));
 }
 for(const y of [.253,.299])for(const x of [-.059,0,.059])oval(0x664538,x,y,.018,.017);
 face(ink,[[-.058,.081],[-.022,.065],[.034,.069],[.066,.092],[.037,.079],[-.022,.079]]);
 return g;
}};
// Piccolo: very tall, green skin with pink muscle patches on his arms, pointed ears, two antennae, dark eyes under a
// heavy brow; a white turban with a purple top and a heavy white weighted cape with big rounded shoulder pads; a
// purple gi with a light blue sash knotted at his waist, brown boots
F.piccolo={height:2.15,build:K=>{const GR=0x6cb84a,GR2=0x5aa03c,PU=0x5b3d8c,PU2=0x4a2f74,PK=0xe48aa0,PK2=0xc86a84,WC=0xf2f0e8,WC2=0xd8d6ce,SB=0x5aa8e0;
 const {g,b}=human(K,{hip:1.0,leg:PU,shoe:0x6b4223,lw:.18,ld:.21,lx:.12,arm:GR,aw:.15,al:.66,sx:.36,sy:.74,neck:1.02,hand:GR});
 // gi top crossing at the chest, the sash with its knot and hanging ends
 b.body.add(K.box(.54,.78,.32,PU,0,.4,0),K.box(.56,.09,.34,SB,0,.06,0),K.box(.1,.08,.04,SB,.12,.06,.17),K.box(.06,.2,.02,SB,.1,-.06,.17),K.box(.06,.17,.02,SB,.16,-.05,.168));
 for(const sd of [-1,1]){const l=K.box(.06,.44,.02,PU2,sd*.07,.56,.162);l.rotation.z=sd*.35;b.body.add(l)}b.body.add(K.box(.16,.14,.012,GR,0,.7,.163));
 // the weighted cape: big rounded shoulder pads, a high collar, the cape hanging to his calves
 for(const sd of [-1,1]){const p=K.ball(.2,WC,sd*.33,.8,0,1);p.scale.set(1,.55,1.1);b.body.add(p)}
 b.body.add(K.box(.62,.12,.4,WC,0,.84,0),K.box(.74,1.3,.04,WC,0,.2,-.22),K.box(.74,.05,.045,WC2,0,-.44,-.22));
 // arms: pink muscle patches (upper arm and forearm), wristbands
 for(const a of [b.aL,b.aR]){a.add(K.box(.11,.15,.04,PK,0,-.2,.075),K.box(.12,.18,.04,PK,0,-.46,.075),K.box(.165,.06,.17,0xc82a2a,0,-.62,0))}
 // boots
 for(const l of [b.lL,b.lR])l.add(K.box(.2,.24,.23,0x6b4223,0,-.86,.01));
 // head: green face, heavy brow ridge, dark eyes, mouth, pointed ears, antennae; turban with its purple top
 b.head.add(K.box(.3,.34,.3,GR,0,.17,0),K.box(.03,.04,.02,GR2,0,.15,.16),K.box(.08,.018,.02,0x2a3a1a,0,.08,.152));
 for(const x of [-.07,.07])b.head.add(K.box(.07,.04,.02,0xffffff,x,.195,.152),K.box(.03,.036,.022,0x111111,x+(x<0?.012:-.012),.193,.155),K.box(.08,.02,.02,0x2a4a1a,x,.222,.156));
 b.head.add(K.box(.34,.14,.34,WC,0,.37,0),K.box(.18,.07,.18,PU,0,.47,0),);
 for(const s of [-1,1]){const e=K.cone(.05,.2,GR,s*.2,.2,0,4);e.rotation.z=-s*1.3;b.head.add(e);
  const a1=K.box(.025,.14,.025,GR,s*.06,.5,.13);a1.rotation.x=.25;const a2=K.box(.022,.12,.022,GR,s*.06,.6,.19);a2.rotation.x=1.0;b.head.add(a1,a2)}return g}};
// Kid Gohan: Saiyan Saga training gi, swept black locks, red wrap and tied ankle shoes.
function ghLoft(K,c,rows,N=18){
 const P=[],I=[];
 for(const [y,w,d,x=0,z=0,fold=0] of rows)for(let j=0;j<N;j++){
  const a=j*Math.PI*2/N,f=1+fold*Math.cos(a*4+.8);P.push(x+w*Math.cos(a)*f,y,z+d*Math.sin(a)*f);
 }
 for(let r=0;r<rows.length-1;r++)for(let j=0;j<N;j++){const a=r*N+j,b=r*N+(j+1)%N;I.push(a,b,a+N,b,b+N,a+N);}
 for(let j=1;j<N-1;j++){const q=(rows.length-1)*N;I.push(0,j+1,j,q,q+j,q+j+1);}
 const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return new K.T.Mesh(g,K.M(c));
}
F.gohan={height:1.25,build:K=>{
 const skin=0xf3bb94,deep=0xcc805e,gi=0x67498d,shade=0x4b326b,red=0xa34756,bright=0xa64b57,sole=0x714438,boot=0x714438,hair=0x16151f,ink=0x2c2027;
 const {g,b}=human(K,{hip:.512,leg:gi,shoe:boot,lw:.16,ld:.20,lx:.096,arm:skin,aw:.1,al:.35,sx:.184,sy:.394,neck:.460});
 const orb=(col,x,y,z,L,H,D)=>{const m=K.ball(1,col,x,y,z,2);m.scale.set(L,H,D);return m};
 const panel=(P,I,c)=>{const a=new K.T.BufferGeometry();a.setAttribute('position',new K.T.Float32BufferAttribute(P.flat(),3));a.setIndex(I);a.computeVertexNormals();const m=K.M(c).clone();m.userData.own=true;m.side=K.T.DoubleSide;const o=new K.T.Mesh(a,m);o.userData.speckOK=1;return o;};
 b.noNeck=true;
 b.body.add(ghLoft(K,gi,[[.419,.096,.072],[.392,.174,.092],[.341,.186,.123],[.236,.164,.109,0,.007,.052],[.109,.142,.107],[.037,.15,.111],[-.082,.161,.116]]),
 ghLoft(K,gi,[[.005,.142,.115],[-.048,.161,.118],[-.096,.141,.103]]),
 ghLoft(K,skin,[[.49,.062,.057],[.437,.065,.058],[.382,.060,.055]]),
 ghLoft(K,red,[[.104,.15,.115],[.081,.158,.123],[.028,.156,.124],[.010,.147,.118]]));
 const sash=b.sash=K.group();sash.position.set(-.094,.052,.105);b.body.add(sash);
 sash.add(orb(bright,0,0,0,.048,.041,.026),ghLoft(K,red,[[.012,.022,.023],[-.044,.031,.021,-.018,.015],[-.128,.029,.016,-.033,.016],[-.172,.018,.012,-.046,.019]]),
 ghLoft(K,bright,[[.005,.02,.015,.026,-.002],[-.051,.026,.017,.032,.014],[-.103,.024,.013,.045,.017]]));
 for(const [l,s] of [[b.lL,-1],[b.lR,1]]){
  l.clear();l.add(ghLoft(K,gi,[[.032,.079,.104,-s*.017],[-.057,.088,.113],[-.149,.087,.111,s*.006,.011,.049],[-.267,.073,.094,s*.016,.005,.053],[-.36,.071,.079,s*.018,-.003,.08],[-.426,.058,.069,s*.017,-.008]]),
   ghLoft(K,boot,[[-.383,.062,.074,s*.018],[-.436,.066,.090,s*.018,.026],[-.465,.073,.103,s*.019,.05],[-.504,.077,.112,s*.02,.053],[-.512,.069,.107,s*.02,.049]]),
   ghLoft(K,sole,[[-.481,.076,.11,s*.02,.053],[-.516,.077,.111,s*.02,.054],[-.526,.072,.103,s*.02,.053]]));
 }
 for(const [a,s,tag] of [[b.aL,-1,'L'],[b.aR,1,'R']]){
  a.clear();a.rotation.z=s*.45;a.add(ghLoft(K,skin,[[.028,.031,.034],[.002,.049,.055],[-.051,.052,.056],[-.108,.047,.049],[-.172,.045,.046],[-.198,.035,.038]]),
   ghLoft(K,gi,[[.068,.032,.044,-s*.03],[.043,.059,.068,-s*.02],[.004,.073,.071,-s*.007],[-.104,.059,.065]]));
  const e=b['a'+tag+'f']=K.group();e.position.y=-.169;a.add(e);
  e.add(ghLoft(K,skin,[[.039,.033,.035],[.008,.046,.049],[-.046,.050,.051],[-.114,.040,.042],[-.174,.038,.037]]));
  const w=b['hand'+tag]=K.group();w.position.y=-.168;e.add(w);
  const fist=orb(skin,0,-.022,0,.043,.053,.041),palm=K.group(orb(skin,0,-.042,.004,.050,.060,.026),orb(skin,-s*.039,-.043,.019,.024,.040,.023));
  for(let j=0;j<4;j++){const f=orb(skin,(j-1.5)*.021,-.078+(j===0||j===3?.008:0),.004,.015,.041,.019);f.rotation.z=(j-1.5)*.08;palm.add(f)}
  w.add(fist,palm);palm.visible=false;w.userData={fist,palm};
 }
 // Jaw narrows into the chin; the eyes and angry brows sit on the curved face.
 const h=b.head,rx=.161,ry=.174,rz=.137,cy=.134,cz=.005;
 h.add(orb(skin,0,cy,cz,rx,ry,rz));
 for(const s of [-1,1])h.add(orb(skin,s*.149,.133,.009,.037,.052,.036));
 // Broad, low-detail features read cleanly in the native pixel camera.
 const eyeCol=0x70483f;
 for(const x of [-.064,.064]){const e=orb(eyeCol,x,.159,.134,.029,.039,.015);e.rotation.y=x*4;b.head.add(e);}
 const brow1=orb(0x654339,-.065,.197,.129,.049,.019,.014);brow1.rotation.z=.25;h.add(brow1);
 const brow2=orb(0x654339,.065,.197,.129,.049,.019,.014);brow2.rotation.z=-.25;h.add(brow2);
 h.add(orb(0x935746,0,.068,.128,.041,.015,.012));
 // The pointed locks share one colour and overlap a single hair mass.
 h.add(ghLoft(K,hair,[[.346,.039,.041,-.014,-.039],[.319,.118,.104,-.012,-.037],[.263,.163,.144,-.007,-.025],[.204,.155,.128,0,-.049],[.139,.126,.105,0,-.082],[.055,.073,.055,0,-.099]]));
 for(const v of [[-.10,.267,-.013,-.69,.66,-.15,.235,.076],[-.056,.306,-.042,-.43,1,-.24,.260,.086],[.010,.314,-.062,-.055,.77,-.59,.275,.090],[.085,.269,-.071,.52,.39,-.69,.265,.089],[-.078,.208,-.079,-.4,-.22,-.96,.246,.073],[.080,.201,-.084,.49,-.20,-1,.23,.074],[-.08,.237,.103,-.47,-.76,.49,.124,.047],[.015,.274,.114,-.30,-.75,.49,.154,.053],[.077,.248,.106,.31,-.66,.36,.133,.043]]){
  const [x,y,z,dx,dy,dz,L,r]=v,D=K.V(dx,dy,dz).normalize();
  const m=ghLoft(K,hair,[[L*.60,.011,.009],[L*.37,r*.53,r*.42],[L*.08,r,r*.67],[-L*.25,r*.62,r*.45]],10);
  m.position.set(x,y,z);m.quaternion.setFromUnitVectors(K.V(0,1,0),D);h.add(m);
 }
 return g;
}};

// Chi-Chi: black hair in a high bun with locks at the sides, purple dress with an orange cloth at the top, yellow sash
F.chichi={height:1.6,build:K=>{const PU=0x7d4fa8;const {g,b}=human(K,{hip:.74,leg:PU,shoe:0x2a1a14,lw:.13,ld:.16,lx:.09,arm:PU,aw:.12,al:.5,sx:.27,sy:.56,neck:.78});
 b.body.add(K.box(.4,.6,.26,PU,0,.32,0),K.box(.46,.34,.3,PU,0,-.06,0),K.box(.42,.12,.28,0xe8862e,0,.62,0),K.box(.42,.06,.28,0xf0c838,0,.14,0));
 b.head.add(K.box(.28,.31,.28,SKIN,0,.15,0),K.box(.3,.1,.3,0x141418,0,.32,-.01),K.ball(.12,0x141418,0,.44,-.04,1),K.box(.05,.22,.06,0x141418,-.15,.15,.08),K.box(.05,.22,.06,0x141418,.15,.15,.08),
  K.box(.06,.03,.02,0x16161c,-.065,.18,.145),K.box(.06,.03,.02,0x16161c,.065,.18,.145));return g}};
// Master Roshi: small old man, bald, long white beard and moustache, sunglasses, turtle shell on his back, cane
F.roshi={height:1.45,build:K=>{const SH=0xe2783a;const {g,b}=human(K,{hip:.62,leg:0xc8b48a,shoe:0x7a5a34,lw:.13,ld:.15,lx:.09,arm:SKIN,aw:.11,al:.44,sx:.27,sy:.5,neck:.68});
 b.body.add(K.box(.42,.56,.27,SH,0,.3,0),K.box(.1,.08,.02,0x2f8c4a,-.1,.4,.14),K.box(.1,.08,.02,0xf2e04a,.1,.2,.14));
 const shell=K.ball(.3,0x3c8a3c,0,.36,-.22,1);shell.scale.set(1,1.15,.5);const rim=K.box(.6,.06,.3,0xd8b04a,0,.36,-.2);b.body.add(shell,rim);
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.26,.24,.06,0xf4f4f0,0,-.05,.13),K.box(.3,.05,.04,0xf4f4f0,0,.08,.15),K.box(.11,.06,.02,0x0c0c0e,-.065,.18,.145),K.box(.11,.06,.02,0x0c0c0e,.065,.18,.145),K.box(.05,.02,.02,0x0c0c0e,0,.19,.145));
 b.cane=K.box(.04,.72,.04,0x8a5a2b,0,-.25,.05);b.aR.add(b.cane);b.body.rotation.x=.12;return g}};
S3.fighterFor.goku='goku';
// shared building blocks for the later hero files (each move still builds its own look)
S3.fx={side,summon,legs,friend,kiBall,beam,aimAt,ghost,spike,ADD,lerp,clamp01,ease};

// ---------- moves ----------
// Every Kamehameha Goku fires uses the same signature movement (Max 2026-12-09): a wind-up with the elbows drawn back
// and both hands cupping the orb together at his right hip (left hand crossing over on top), then he swings round and
// thrusts both arms straight out. kameCharge/kameFire set those poses; kameOrb grows the orb between his palms.
const kameCharge=(K,me,dur,extra={})=>{const sd=me.home.x>=0?1:-1;K.pose(me,{twist:sd*.95,lLz:-.35,lRz:.35,crouch:.14,aR:.5,aRz:-.2,aRf:-1.3,aL:.35,aLz:1.15,aLf:-.7,lean:-.05,...extra},dur)};
// release: both arms straight out, wrists together and hands still cupped around where the orb was, held for the whole beam
const kameFire=(K,me,dur,extra={})=>K.pose(me,{twist:0,lLz:-.3,lRz:.3,aL:-1.25,aR:-1.25,aLf:-.2,aRf:-.2,aLz:.45,aRz:-.45,crouch:.1,lean:.1,...extra},dur);
function kameOrb(K,me,t0,t1,size,col){const ball=kiBall(K,.05,col,0xe8f6ff);K.add(ball,(e)=>{if(e.t<t0){ball.visible=false;return true}ball.visible=true;const h1=K.hand(me,'aL'),h2=K.hand(me,'aR');ball.position.lerpVectors(h1,h2,.5);ball.scale.setScalar(1+Math.min(1,(e.t-t0)/(t1-t0))*size*(1+Math.sin(e.t*30)*.06));return e.t<t1})}
// Kamehameha: Goku crouches with cupped hands drawn back at his hip, a blue ball of ki swells between the palms, then he
// thrusts both hands forward and a blue beam with a round head crosses the field and slams the enemy back.
MV.kamehameha=(K,me,foe)=>{const tw=K.toward(me),sd=me.home.x>=0?1:-1;
 K.lamp(0x4aa0ff,(e)=>e.t<2.1&&[ (e.t<1.3?K.chest(me):K.chest(me).lerp(K.chest(foe),.5)), e.t<1?e.t*.5:e.t<1.3?.5+(e.t-1)*1.6:e.t<1.75?1:Math.max(0,1-(e.t-1.75)/.35)]);
 kameCharge(K,me,1);kameOrb(K,me,0,1,3.3,0x2f86ff);
 // then he swings round and thrusts both arms straight out, palms together, as the beam fires
 K.at(1,()=>{kameFire(K,me,1.15);const from=K.chest(me).add(K.V(0,-.05,tw*.6)),to=K.chest(foe);const bm=beam(K,.24,0x2f86ff,0xf2faff);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{const k=clamp01(e.t/.3);bm.setLen(L*k);bm.setR(e.t<.75?1+Math.sin(e.t*40)*.06:Math.max(.01,1-(e.t-.75)/.25));if(e.t>=.3&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2.4,.6);K.ring(to,0x9fd0ff,2.2,.5,.6);K.dust(foe.pos,8,.24)}return e.t<1})});
 return 1.3};
// Ki Charge: fists clenched at his sides, Goku powers up. One white ki aura wraps him, pebbles lift off the ground around
// his feet and the ground under him cracks into a dust ring.
MV.ki_charge=(K,me)=>{K.pose(me,{aL:.25,aR:.25,aLz:-.35,aRz:.35,crouch:.1},1);K.aura(me,1.1,1.15,0xf4f8ff,0xbfe0ff);
 for(let i=0;i<7;i++){const r=K.box(.12+Math.random()*.08,.1,.13,0x8a7d62);const a=Math.random()*6.28,d=.5+Math.random()*.5;r.position.copy(me.pos).add(K.V(Math.cos(a)*d,.05,Math.sin(a)*d));const sp=.8+Math.random()*.8;
  K.add(r,(e,dt)=>{if(e.t<.9){r.position.y=.05+e.t*sp;r.rotation.x+=dt*3}else r.position.y=Math.max(.05,r.position.y-dt*5);return e.t<1.2})}
 K.flatRing(me.pos.clone().setY(.17),0xcfc6b0,1.8,.6,.5);return 0};
// Senzu Bean: Goku flicks a small green bean into the air, catches it in his mouth and crunches it; a quick green-white
// shimmer runs up his body and he bounces back up on his toes.
MV.senzu=(K,me)=>{const bean=K.ball(.09,0x8ad04a,0,0,0,1);bean.scale.set(.8,1.1,.8);const p0=K.hand(me,'aR');K.pose(me,{aR:-1.2},.4);
 K.add(bean,(e)=>{const k=clamp01(e.t/.5),hd=K.head(me).add(K.V(0,-.07,K.toward(me)*.16));bean.position.lerpVectors(p0,hd,k);bean.position.y+=Math.sin(k*Math.PI)*.7;bean.rotation.z+=.3;return k<1});
 K.at(.5,()=>{K.pose(me,{crouch:.06},.2);const sh=K.glow(.3,0xc8ffb0,.25);sh.scale.set(1,2.4,1);K.add(sh,(e)=>{sh.position.copy(me.pos).add(K.V(0,.2+e.t*1.6,0));sh.material.opacity=.25*(1-e.t/.6);return e.t<.6})});
 K.at(.75,()=>{me.vel.y+=2.2});return 0};
// Power Pole: Goku swings the red Power Pole level with both hands and it shoots out to full length, ramming the enemy in
// the chest, then snaps back to staff size.
MV.power_pole=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{lean:-.12,twist:.35,crouch:.1,lL:.22,lR:-.16}],[.35,{lean:.25,twist:-.35,crouch:.14,lL:-.4,lR:.3}],[.85,{lean:.12,twist:-.18,crouch:.06,lL:-.2,lR:.15}],[1.2,{}]]);const tw=K.toward(me);K.pose(me,{aR:-1.45,aL:-1.3,lean:.08},1);const T=K.T;const geo=new T.CylinderGeometry(.075,.075,1,6);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);
 const pole=new T.Mesh(geo,K.M(0xc8262e));const cap1=K.box(.17,.17,.1,0xd8a63a),cap2=K.box(.17,.17,.1,0xd8a63a);pole.add(cap1,cap2);const base=K.V();
 let L=1.1;K.add(pole,(e)=>{base.copy(K.hand(me,'aR'));pole.position.copy(base).add(K.V(0,0,-tw*.5));const tgt=K.chest(foe);const full=pole.position.distanceTo(tgt);
  if(e.t<.3)L=1.1;else if(e.t<.45)L=lerp(1.1,full,ease((e.t-.3)/.15));else if(e.t<.7)L=full;else L=lerp(full,1.1,clamp01((e.t-.7)/.18));
  pole.lookAt(tgt.x,pole.position.y,tgt.z);pole.scale.z=L;cap1.position.z=0;cap2.position.z=1;cap1.scale.z=cap2.scale.z=1/L;
  if(e.t>=.45&&!e.hit){e.hit=1;K.impact(.08,1.4);K.knock(foe,2,.3);K.ring(tgt,0xffd9a0,1.2,.35,.6)}return e.t<1});return .45};
// Flying Nimbus: Goku whistles up the golden cloud, which swoops in low; he hops on, rides a fast loop over the stage
// and hops off as it zooms away.
MV.nimbus=(K,me)=>{const cl=K.group();for(const [x,y,z,r] of [[0,0,0,.32],[.3,.02,.05,.24],[-.3,0,-.05,.25],[.12,.1,-.2,.22],[-.15,.08,.2,.22],[.5,-.03,0,.15],[-.5,-.02,.05,.16]])cl.add(K.ball(r,0xf6d84a,x,y,z,1));
 cl.scale.set(1.4,.85,1.4);const out=me.home.clone().add(K.V(me.home.x>=0?-5:5,1.5,0));const P=t=>{const a=t*Math.PI*2;return me.home.clone().add(K.V(Math.sin(a)*1.3,1.1+Math.sin(a*2)*.25,(1-Math.cos(a))*.8*K.toward(me)))};
 K.pose(me,{aR:-2.8},.3);me.flags.hold=K.now()+1.9;
 K.add(cl,(e)=>{const t=e.t;if(t<.4)cl.position.lerpVectors(out,me.home.clone().add(K.V(0,.15,0)),ease(t/.4));
  else if(t<.55){cl.position.copy(me.home).add(K.V(0,.15,0));if(!e.on){e.on=1;me.hover=.45;me.vel.y+=2}}
  else if(t<1.65){const k=(t-.55)/1.1;cl.position.copy(P(k));me.pos.copy(cl.position).add(K.V(0,.2,0));me.vel.set(0,0,0);cl.rotation.y=k*6.28}
  else{if(!e.off){e.off=1;me.hover=0;me.pos.copy(me.home).add(K.V(0,.6,0));e.from=cl.position.clone()}const k=(t-1.65)/.5;cl.position.lerpVectors(e.from,out,ease(k));return k<1}return true});return 0};
// Spirit Bomb: Goku raises both arms high and specks of energy stream in from every edge of the stage into a pale blue
// sphere above him that swells to several times his size; he hurls it and it sinks onto the enemy, pressing them into
// the ground until it bursts into a wide, slow dome of light.
MV.spirit_bomb=(K,me,foe)=>{S3.tj.body(K,me,[[.4,{lL:-.15,lR:.15,crouch:.06}],[1.9,{lL:-.18,lR:.18,crouch:.08}],[2.15,{lL:-.3,lR:.22,twist:-.2}],[2.6,{lL:-.25,lR:.18}],[2.9,{}]],{own:true});
 let sbPos=null;K.lamp(0x9fd8ff,(e)=>e.t<3.8&&[sbPos||K.head(me),e.t<1.9?e.t/1.9*.8:e.t<3.1?.8+(e.t-1.9)*.17:Math.max(0,1-(e.t-3.1)/.7)],2.6);K.pose(me,{aL:-3,aR:-3,aLz:.25,aRz:-.25},2.3);const core=K.glow(.5,0xdff4ff,.9),sh=K.glow(1,0x8fd0ff,.5);sh.add(core);core.scale.setScalar(.75);
 const top=()=>K.head(me).add(K.V(0,.35+sh.scale.x*1,0));
 for(let i=0;i<26;i++){K.at(i*.06,()=>{const m=K.glow(.09,0xc8ecff,.9);const a=Math.random()*6.28,from=me.pos.clone().add(K.V(Math.cos(a)*6,2+Math.random()*3,Math.sin(a)*6));K.add(m,(e)=>{const k=clamp01(e.t/.6);m.position.lerpVectors(from,top(),k*k);return k<1})})}
 let from;K.add(sh,(e)=>{const t=e.t;sbPos=sh.position;if(t<1.9){sh.scale.setScalar(.05+ease(clamp01(t/1.9))*1.55);sh.position.copy(top());core.material.opacity=.8+Math.sin(t*20)*.1}
  else if(t<2.6){if(!from){from=sh.position.clone();K.pose(me,{aL:-1.9,aR:-1.9,lean:.15},.5)}const k=ease((t-1.9)/.7);sh.position.lerpVectors(from,K.chest(foe).add(K.V(0,.6,0)),k)}
  else if(t<3.1){if(!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,.6,-1);K.scorch(foe.pos,1.4,0x2a2a3a,.45,6)}sh.position.copy(K.chest(foe)).add(K.V(0,.4-(t-2.6)*.8,0));sh.scale.setScalar(1.6+(t-2.6)*.5)}
  else{if(!e.burst){e.burst=1;K.flatRing(foe.pos.clone().setY(.18),0xcfeaff,4.5,.9,.55);K.dust(foe.pos,12,.3)}const k=(t-3.1)/.6;sh.scale.setScalar(1.85+k*1.6);sh.material.opacity=.5*(1-k);core.material.opacity=.9*(1-k);return k<1}return true});
 return 2.6};
// Weighted Gi: Goku pulls off his heavy weighted undershirt and wristbands and drops them; they hit the ground with a
// thud that dents it and throws up dust, and he rolls his shoulders, lighter.
MV.weighted_gi=(K,me)=>{S3.tj.body(K,me,[[.2,{crouch:.18,lL:-.15,lR:.15}],[.5,{crouch:.05,lean:-.1}],[.9,{}]],{own:true});K.pose(me,{aL:-2.9,aR:-2.9,aLz:.3,aRz:-.3},.5);const tw=K.toward(me);
 // his own gi top, as he wears it: orange with the dark blue undershirt at the collar and the blue obi, short sleeves
 const top=K.group(K.box(.5,.5,.26,OR,0,0,0),K.box(.16,.2,.02,BLU,0,.13,.14),K.box(.52,.08,.28,BLU,0,-.22,0),K.box(.09,.14,.04,BLU,.13,-.3,.15),K.box(.18,.17,.2,OR,-.32,.14,0),K.box(.18,.17,.2,OR,.32,.14,0));
 const bands=[K.box(.16,.1,.17,BLU),K.box(.16,.1,.17,BLU)],boots=[K.group(K.box(.2,.26,.23,BOOT,0,0,0),K.box(.21,.04,.24,YEL,0,.13,0)),K.group(K.box(.2,.26,.23,BOOT,0,0,0),K.box(.21,.04,.24,YEL,0,.13,0))];
 const drop=(o,land,delay,spin)=>{let v=0;o.visible=false;K.add(o,(e,dt)=>{if(e.t<delay)return true;if(!o.visible){o.visible=true;o.position.copy(K.chest(me))}const t=e.t-delay;
   if(t<.3){o.position.lerpVectors(K.head(me).add(K.V(0,.35,0)),land.clone().setY(1.3),t/.3);o.rotation.z=t*spin;return true}
   v-=16*dt;o.position.y=Math.max(.13,o.position.y+v*dt);o.rotation.z+=dt*spin*.5;
   if(o.position.y<=.13&&!o.hit){o.hit=1;o.rotation.set(-Math.PI/2*(o===top?1:0),o.rotation.y,0);const big=o===top;K.impact(big?.08:.04,big?1.5:.7);K.dust(land.clone().add(K.V(0,0,-.3)),big?4:2,big?.2:.14);K.scorch(land,big?.5:.25,0x3a3226,.5,5);K.flatRing(land.clone().setY(.17),0xb8a888,1.5,.45,.5)}return e.t<delay+2.4})};
 const base=me.pos.clone(),R=K.V(1,0,0);
 top.scale.setScalar(1.3);drop(top,base.clone().add(K.V(1.1,0,tw*.5)),0,3);drop(bands[0],base.clone().add(K.V(.55,0,tw*1.0)),.35,6);drop(bands[1],base.clone().add(K.V(1.5,0,tw*1.1)),.45,-6);
 drop(boots[0],base.clone().add(K.V(1.7,0,tw*.2)),.6,4);drop(boots[1],base.clone().add(K.V(.6,0,tw*1.6)),.7,-4);
 K.at(.55,()=>K.pose(me,{aL:-.6,aR:-.6,aLz:-.2,aRz:.2},.3));K.at(.95,()=>K.pose(me,{aL:-.2,aR:-.2,aLz:-.6,aRz:.6,crouch:.05},.5));return 0};
// Instant Transmission: two fingers to his forehead, Goku vanishes in a vertical shimmer, flickers into sight right
// behind the enemy for a moment, then is back home in another shimmer.
MV.instant_transmission=(K,me,foe)=>{K.pose(me,{aR:-2.75,aRz:-.35},.35);const flick=p=>{const m=K.box(.04,2,.04,0xf2f8ff);m.material=K.BM(0xf2f8ff,.8);m.castShadow=false;m.position.copy(p).add(K.V(0,1,0));K.add(m,(e)=>{m.scale.x=m.scale.z=1+e.t*14;m.material.opacity=.8*(1-e.t/.3);return e.t<.3})};
 K.at(.35,()=>{flick(me.pos);me.o.visible=false});const behind=()=>foe.pos.clone().add(K.V(.35,0,-K.toward(foe)*.9));
 K.at(.55,()=>{const p=behind();me.pos.copy(p);me.vel.set(0,0,0);me.flags.hold=K.now()+.6;me.o.visible=true;me.o.rotation.y=me.face+Math.PI;flick(p)});
 K.at(1.15,()=>{flick(me.pos);me.o.visible=false});K.at(1.3,()=>{me.pos.copy(me.home);delete me.flags.hold;me.o.rotation.y=me.face;me.o.visible=true;flick(me.pos)});return 0};
// Kaio-ken: a crimson aura bursts around Goku in two quick pulses (the "Kaio-ken!" ignition) and stays roaring for a
// moment, with red ki streaks shooting up and the ground blowing away in a ring.
MV.kaioken=(K,me)=>{K.pose(me,{aL:.2,aR:.2,aLz:-.5,aRz:.5,crouch:.12,lean:-.08},.9);K.aura(me,1.4,1.3,0xff3030,0xffb0a0);
 for(const d of [0,.22])K.at(d,()=>{K.flatRing(me.pos.clone().setY(.17),0xff5a4a,2.6,.4,.5);const pulse=K.glow(.6,0xff4a3a,.35);pulse.scale.set(.6,1.1,.6);K.add(pulse,(e)=>{pulse.position.copy(K.chest(me));pulse.scale.set(.6+e.t*3,1.1+e.t*4,.6+e.t*3);pulse.material.opacity=.35*(1-e.t/.3);return e.t<.3})});
 for(let i=0;i<8;i++)K.at(.2+i*.1,()=>{const s=K.box(.05,.55,.05,0xff6a5a);s.material=K.BM(0xff7a6a,.7);s.castShadow=false;const a=Math.random()*6.28;s.position.copy(me.pos).add(K.V(Math.cos(a)*.35,.3,Math.sin(a)*.35));K.add(s,(e)=>{s.position.y+=.06;s.material.opacity=.7*(1-e.t/.35);return e.t<.35})});
 K.dust(me.pos,6,.22);return 0};
// Super Kamehameha: Goku leaps high into the air, winds up with the same cupped-hands Kamehameha stance and fires a much bigger Kamehameha down at an
// angle; the beam drills the enemy into the ground and leaves a crater.
MV.super_kame=(K,me,foe)=>{const tw=K.toward(me);
 K.lamp(0x3290ff,(e)=>e.t<2.6&&[(e.t<1.1?K.chest(me):K.chest(me).lerp(foe.pos,.6)),e.t<.35?0:e.t<1.1?(e.t-.35)*.6:e.t<1.3?.45+(e.t-1.1)*2.75:e.t<2.0?1:Math.max(0,1-(e.t-2)/.5)],2.8);me.hover=2.2;me.vel.y+=7;K.pose(me,{lL:-.9,lR:.4},2);
 K.at(.35,()=>kameCharge(K,me,.75,{lLz:-.15,lRz:.15,crouch:0}));kameOrb(K,me,.35,1.1,4.6,0x3290ff);
 K.at(1.1,()=>{kameFire(K,me,1.15,{aL:-.8,aR:-.8,lean:.3,lLz:-.1,lRz:.1,crouch:0});const from=K.chest(me).add(K.V(0,-.2,tw*.5)),to=foe.pos.clone().add(K.V(0,.5,0));const bm=beam(K,.42,0x3290ff,0xf6fbff);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{bm.setLen(L*clamp01(e.t/.25));bm.setR(e.t<.8?1+Math.sin(e.t*36)*.07:Math.max(.01,1-(e.t-.8)/.25));if(e.t>=.25&&!e.hit){e.hit=1;K.impact(.18,2.8);K.knock(foe,1.6,-.5);K.scorch(foe.pos,1.1,0x2a2a3a,.55,6);K.flatRing(foe.pos.clone().setY(.18),0x9fd0ff,3.2,.6,.55);K.dust(foe.pos,12,.28)}
   if(e.t>.3&&e.t<.8&&Math.random()<.3)K.dust(foe.pos,1,.2);return e.t<1.05})});
 K.at(2,()=>{me.hover=0});return 1.35};
// Ultra Instinct: the first time, Goku goes still, a silver-blue aura wisps up around him and his hair and eyes turn
// silver (his model changes). After that the card is a calm dodge: he sways aside from a flurry of ki shots without
// looking, each one passing through the space he just left.
MV.ultra_instinct=(K,me,foe)=>{if(me.fig!=='goku_ui'){K.pose(me,{aL:-.3,aR:-.3,aLz:-.25,aRz:.25},1.5);K.aura(me,1.6,1.15,0xbfd8ff,0xffffff);
  for(let i=0;i<10;i++)K.at(i*.12,()=>{const w=K.box(.03,.3,.03,0xffffff);w.material=K.BM(0xe8f2ff,.8);w.castShadow=false;const a=Math.random()*6.28;w.position.copy(me.pos).add(K.V(Math.cos(a)*.4,.2,Math.sin(a)*.4));K.add(w,(e)=>{w.position.y+=.035;w.position.x+=Math.sin(e.t*14)*.01;w.material.opacity=.8*(1-e.t/.6);return e.t<.6})});
  K.at(.8,()=>{K.setFig(me,'goku_ui');K.impact(.06,.8);K.flatRing(me.pos.clone().setY(.17),0xd8e8ff,2.4,.7,.5)});return 0}
 for(let i=0;i<3;i++)K.at(i*.34,()=>{const from=K.chest(foe),to=K.chest(me).add(K.V(0,0,K.toward(me)*-2));const ball=kiBall(K,.13,0xffd04a,0xffffff);const dx=i%2?.75:-.75;
  K.at(.13,()=>{const cp=ghost(summon(K,'goku_ui',me.pos.clone(),K.toward(me)).o,K,.45);K.add(cp,(e)=>{cp.traverse(m=>{if(m.isMesh)m.material.opacity=.45*(1-e.t/.35)});return e.t<.35});
   me.pos.x=me.home.x+dx;me.flags.hold=K.now()+.25;K.pose(me,{lean:-.15},.25)});
  K.fly(ball,from,to,.38,0,()=>{});K.at(.4,()=>{delete me.flags.hold})});return 0};
// Kaio-ken Times Twenty: the red aura explodes to several times Goku's size, the ground splits under him, and he rockets
// across the stage in a crimson streak to bury one enormous punch in the enemy, launching them away.
MV.kaioken20=(K,me,foe)=>{const tw=K.toward(me);
 K.lamp(0xff3a2a,(e)=>e.t<1.6&&[K.chest(me),e.t<.3?e.t/.3*.7:e.t<1.1?.7:Math.max(0,.7-(e.t-1.1)*1.4)],2);K.pose(me,{aR:.6,aL:-.4,crouch:.16,lean:.2},.6);K.aura(me,1.4,1.75,0xff2424,0xffc0b0);
 K.scorch(me.pos,.9,0x3a1a12,.45,4);K.dust(me.pos,8,.24);
 K.at(.55,()=>{const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.65));me.flags.hold=K.now()+.9;K.pose(me,{aR:-1.6,aL:.5,lean:.35},.6);
  // red speed lines streaming off him as he rockets in (thin, at several heights), no solid slab
  const lines=[];for(let i=0;i<7;i++){const l=K.box(.035,.035,1,0xff6a5a);l.material=K.BM(0xff6a5a,.75);l.castShadow=false;l.userData.y=.3+i*.2;l.userData.x=(i%3-1)*.16;lines.push(l);K.s.fxRoot.add(l)}
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.18);me.pos.lerpVectors(start,end,k);const a=Math.max(0,1-(e.t-.18)/.3);
   lines.forEach((l,i)=>{const len=Math.max(.01,start.distanceTo(me.pos)*(.5+(i%3)*.2));l.scale.z=len;l.position.copy(me.pos).add(K.V(l.userData.x,l.userData.y,-tw*len/2));l.material.opacity=.75*a});
   if(e.t>=.48){lines.forEach(l=>{K.s.fxRoot.remove(l);l.geometry.dispose();l.material.dispose()});return false}return true});
  K.at(.18,()=>{K.impact(.16,2.8);K.knock(foe,3.6,1.6,4);K.ring(K.chest(foe),0xff7a6a,2.6,.45,.7);K.ring(K.chest(foe),0xffd0c0,1.6,.3,.6);K.dust(foe.pos,8,.25)})});
 return .73};
// Super Saiyan: the first time, Goku clenches and roars, a golden aura blasts up around him and his hair flares gold and
// stands on end (his model changes). After that the card is a golden flare: the aura blazes up and blows a ring of dust.
MV.super_saiyan=(K,me)=>{if(me.fig==='goku'){K.pose(me,{aL:.3,aR:.3,aLz:-.6,aRz:.6,crouch:.16,lean:-.15},1.3);K.aura(me,1.5,1.4,0xffd84a,0xfff4b0);
  K.at(.75,()=>{K.setFig(me,'goku_ssj');K.impact(.1,1.6);K.flatRing(me.pos.clone().setY(.17),0xffe27a,3,.6,.55);K.dust(me.pos,10,.26)});return 0}
 K.pose(me,{aL:.2,aR:.2,aLz:-.45,aRz:.45,crouch:.08},.7);K.aura(me,.9,1.25,0xffd84a,0xfff4b0);K.at(.15,()=>{K.flatRing(me.pos.clone().setY(.17),0xffe27a,2.2,.5,.5);K.dust(me.pos,6,.22)});return 0};
// Afterimage Technique: Goku blurs to the side so fast that a see-through copy of him is left standing in his spot; the
// copy flickers and thins away while he is already somewhere else.
MV.zanzoken=(K,me)=>{const copy=ghost(summon(K,me.fig,me.pos.clone(),K.toward(me)).o,K,.7);const dx=me.home.x>=0?-1.1:1.1;
 me.pos.x=me.home.x+dx;me.flags.hold=K.now()+.8;K.at(.8,()=>{delete me.flags.hold});
 K.add(copy,(e)=>{copy.visible=e.t<.35||Math.floor(e.t*18)%2===0;copy.traverse(m=>{if(m.isMesh)m.material.opacity=.7*(1-e.t/1)});copy.scale.x=1+e.t*.15;return e.t<1});return 0};
// Krillin's Destructo Disc: palm tracks the charge, then the wrist snaps through and the disc crosses the hit point.
MV.krillin=(K,me,foe)=>{
 const T=K.T,spot=side(K,me,1.2,.15),disc=K.group(),radius=.61;
 disc.userData.krillinDisc=true;
 const surf=(geo,col,op)=>{const m=new T.Mesh(geo,K.BM(col,op));m.material.side=T.DoubleSide;return m};
 disc.add(surf(new T.CylinderGeometry(radius*.965,radius*.965,.025,48),0xffe16a,.67));
 const rim=surf(new T.RingGeometry(radius*.84,radius,64),0xfff8b0,.95);rim.rotation.x=-Math.PI/2;rim.position.y=.016;disc.add(rim);
 const arcs=K.group();for(let i=0;i<4;i++){const a=surf(new T.RingGeometry(radius*.57,radius*.92,18,1,i*Math.PI/2,.57),0xffb623,.66);a.rotation.x=-Math.PI/2;a.position.y=.027;arcs.add(a)}disc.add(arcs);
 const halo=surf(new T.RingGeometry(radius*.92,radius*1.13,48),0xffc02f,.24);halo.rotation.x=-Math.PI/2;halo.position.y=.022;disc.add(ADD(halo,K));
 const keys=[
  [0,-.47,.12,-.68,.32,-.57,-.27,0,.03,.05,.02],
  [.16,-2.08,.39,-1.01,.67,-.85,-.38,-.39,-.17,.04,-.08],
  [.34,-2.78,-.40,-.27,1.18,-.94,-.28,-.64,-.20,.06,-.10],
  [.52,-2.85,-.41,-.18,1.2,-.88,-.39,-.68,-.17,.12,-.12],
  [.60,-2.45,-.29,-.16,1.05,-.96,-.38,-.45,.05,.07,.025],
  [.72,-1.15,-.52,-.39,.21,-.63,-.53,-.24,.27,-.16,.15],
  [.85,-.73,-.39,-.6,.19,-.43,-.27,-.36,.09,-.04,.05],
  [1.09,-.2,.04,-.17,.20,-.34,-.17,-.29,0,0,0]
 ];
 let n;
 const palmAt=()=>{n.o.updateMatrixWorld(true);return n.b.handL.localToWorld(K.V(0,-.05,0.022))};
 let from=null,contact=null,tail=null,dp=null;
 const flash=(to)=>{K.impact(.08,1.4);K.knock(foe,.8,.2);for(let i=0;i<6;i++){const sp=K.box(.04,.04,.04,0xfff2a0);sp.position.copy(to);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt);v.y-=8*dt;return e2.t<.4})}};
 K.add(disc,(e)=>{
  const t=e.t-.4;if(t<.095){disc.visible=false;return true}disc.visible=true;dp=disc.position;arcs.rotation.y=e.t*29;
  if(t<.6){
   const palm=palmAt();disc.position.copy(palm).add(K.V(0,.074,0));disc.rotation.set(-.13,0,.14*K.toward(me));
   const s=lerp(.045,1,ease(clamp01((t-.095)/.47)));disc.scale.set(s,1,s);disc.userData.charge=disc.position.distanceTo(palm);
  }else{
   if(!from)from=disc.position.clone();
   const k=(t-.6)/.4,to=contact||K.chest(foe);
   if(k<.45){const f=k/.45;disc.position.lerpVectors(from,to,f);disc.position.x+=Math.sin(Math.PI*f)*.28}
   else{
    if(!contact){contact=to.clone();tail=contact.clone().add(contact.clone().sub(from).setLength(4));disc.userData.impactFrame=e.t;disc.position.copy(contact);flash(contact)}
    else disc.position.lerpVectors(contact,tail,clamp01((k-.45)/.55));
   }
   disc.rotation.set(.14,0,.2);disc.scale.set(1,1,1);
   return k<1;
  }return true;
 });
 n=friend(K,me,'krillin',spot,1.1,(n,t)=>{
  let i=1;while(i<keys.length-1&&t>keys[i][0])i++;
  const a=keys[i-1],c=keys[i],v=a.map((x,j)=>lerp(x,c[j],ease(clamp01((t-a[0])/(c[0]-a[0]))))),b=n.b;
  // Own right is -x. Charge elbow bends back; opposite arm braces in front of the torso.
  b.aL.rotation.set(v[1],.12,v[2]);b.aLf.rotation.x=v[3];b.handL.rotation.x=v[4];
  b.aR.rotation.set(v[5],-.12,-v[6]);b.aRf.rotation.x=v[7];
  b.body.rotation.set(v[10],v[9],v[8]*.29);b.head.rotation.set(Math.min(.12,t*.8)-.16,-v[9]*.68,-v[8]*.17);
  b.lL.rotation.x=.11+Math.sin(Math.PI*clamp01(t/.85))*.21;b.lR.rotation.x=-.13;b.lL.rotation.z=-.09;b.lR.rotation.z=.11;
  n.o.position.y=-Math.sin(Math.PI*clamp01(t/1.09))*.035;
  b.handL.userData.palm.visible=t>.095&&t<.82;b.handL.userData.fist.visible=!b.handL.userData.palm.visible;
 });
 n.o.userData.krillinRig=true;n.flightKi=krillinFlight(K);
 K.lamp(0xffe24a,e=>[dp||K.chest(me),dp?Math.min(1,(e.t-.495)*2.6)*Math.max(0,1-(e.t-1.15)*3):0],1.6);
 return 1.18;
};
// Piccolo: Special Beam Cannon. Piccolo strides in, two fingers pressed to his forehead crackling as the charge builds at
// the fingertips, then thrusts them forward: a thin yellow beam with a tight spiral wound around it drills the enemy.
MV.piccolo=(K,me,foe)=>{const spot=side(K,me,1.4,.3);let tip=null;
 K.lamp(0xffe46a,(e)=>e.t<2.6&&[tip||spot.clone().add(K.V(0,1.9,0)),e.t<.4?0:e.t<1.55?(e.t-.4)*.35:e.t<2.15?.9:Math.max(0,.9-(e.t-2.15)/.4)],2);
 const n=friend(K,me,'piccolo',spot,1.9,(n,t)=>{if(t<1.1){n.b.aR.rotation.x=-2.75;n.b.aR.rotation.z=-.3}else{n.b.aR.rotation.x=-1.55;n.b.aR.rotation.z=0}});
 K.at(.4,()=>{const sp=K.glow(.04,0xfff2a0);K.add(sp,(e)=>{n.o.updateMatrixWorld(true);tip=n.b.aR.localToWorld(K.V(0,-.78,0));sp.position.copy(tip);sp.scale.setScalar(1+Math.min(1,e.t/1.1)*5*(1+Math.sin(e.t*50)*.2));
   if(e.t<1.1&&Math.random()<.4){const j=K.box(.03,.03,.35,0xfff8c0);j.position.copy(tip).add(K.V((Math.random()-.5)*.25,(Math.random()-.5)*.25,(Math.random()-.5)*.25));j.rotation.set(Math.random()*3,Math.random()*3,0);K.add(j,(e2)=>e2.t<.06)}return e.t<1.15})});
 K.at(1.55,()=>{n.o.updateMatrixWorld(true);const from=n.b.aR.localToWorld(K.V(0,-.78,0)),to=K.chest(foe);const bm=beam(K,.075,0xffe46a,0xffffff);aimAt(bm,from,to);const L=from.distanceTo(to);
  const coil=K.group();for(let i=0;i<40;i++){const s=K.box(.06,.06,.12,0xb46aff);s.material=K.BM(0xc68aff,.9);s.castShadow=false;coil.add(s)}aimAt(coil,from,to);
  K.add(bm,(e)=>{const len=L*clamp01(e.t/.18);bm.setLen(len);coil.children.forEach((s,i)=>{const z=i/40*L;s.visible=z<len;const a=z*7-e.t*25;s.position.set(Math.cos(a)*.2,Math.sin(a)*.2,z);s.rotation.z=a});
   const r=e.t<.6?1:Math.max(.01,1-(e.t-.6)/.2);bm.setR(r);coil.scale.set(r,r,1);
   if(e.t>=.18&&!e.hit){e.hit=1;K.impact(.12,2.2);K.knock(foe,2,.4);K.ring(to,0xd8a6ff,1.6,.4,.6)}return e.t<.8});K.add(coil,(e)=>e.t<.8)});
 return 1.73};
function gohanZip(n,t,k){
 const b=n.b,prep=1-ease(clamp01(k/.26)),drive=ease(clamp01((k-.06)/.39));
 n.o.rotation.set(.12*prep+.95*drive,n.o.rotation.y,.12*Math.sin(Math.PI*k),'YXZ');
 b.body.rotation.set(.12*prep+.04*drive,0,-.09*drive);b.head.rotation.set(-.1*prep-.80*drive,0,.03);
 b.lL.rotation.set(-.29*prep+.14*drive,0,-.05);b.lR.rotation.set(.24*prep+.27*drive,0,.075);
 b.aL.rotation.set(-1.05*prep+.27*drive,0,-.11);b.aR.rotation.set(-.75*prep+.49*drive,0,.11);
 b.aLf.rotation.x=-.83*prep-.24*drive;b.aRf.rotation.x=-.56*prep-.31*drive;
 for(const h of [b.handL,b.handR]){h.rotation.set(0,0,0);h.userData.palm.visible=false;h.userData.fist.visible=true;}
 b.sash.rotation.set(.24+.37*drive,0,.18*drive);
}
// Gohan's Masenko: one palm over the other at the forehead, then both hands drive the burst.
function gohanHands(K,n,t){
 const b=n.b,T=K.T,S=(a,c)=>{const f=clamp01((t-a)/(c-a));return f*f*(3-2*f)};
 const raise=S(0,.23),snap=S(.72,.89),recoil=S(.86,.98)*(1-S(1.08,1.29)),down=S(1.19,1.49);
 b.body.rotation.set(.08*raise+.29*snap-.25*recoil-.12*down,.085*(raise-snap),-.075*raise+.07*snap);
 b.head.rotation.set(-.05*raise-.13*snap+.12*recoil,-.055*(raise-snap),.06*raise-.055*snap);
 b.sash.rotation.set(-.13*snap+.27*recoil,0,.23*raise-.37*snap+.26*recoil);
 b.lL.rotation.set(.11+.04*snap,0,-.12);b.lR.rotation.set(-.22-.12*recoil,0,.10);
 n.o.position.y=-.027*raise+.021*snap-.023*recoil;
 for(const [tag,side] of [['L',-1],['R',1]]){
  const a=b['a'+tag],f=b['a'+tag+'f'],h=b['hand'+tag];
  const P=K.V(side*.205,.068,.087).lerp(K.V(side*.030,side>0?.674:.621,side>0?.156:.179),raise);
  P.lerp(K.V(side*.048,.390+side*.038,.341-.042*recoil),snap);
  P.lerp(K.V(side*.203,.047,.086),down);
  const finger=K.V(-side*.60,.78,0).lerp(K.V(-side*.22,.90,.38),snap).normalize();
  const Y=finger.clone().negate(),X=Y.clone().cross(K.V(0,0,1)).normalize(),Z=X.clone().cross(Y).normalize(),Q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));
  const wrist=P.clone().sub(K.V(0,-.042,.004).applyQuaternion(Q));
  const A=a.position.clone(),D=wrist.clone().sub(A),L=Math.min(.335,Math.max(.04,D.length()));D.normalize();wrist.copy(A).addScaledVector(D,L);
  const pole=K.V(side,.10-.56*snap,-.31).addScaledVector(D,-K.V(side,.10-.56*snap,-.31).dot(D)).normalize();
  const l1=.169,l2=.168,mid=(L*L+l1*l1-l2*l2)/(2*L);
  const E=A.clone().addScaledVector(D,mid).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-mid*mid)));
  const qa=new T.Quaternion().setFromUnitVectors(K.V(0,-1,0),E.clone().sub(A).normalize()),qb=new T.Quaternion().setFromUnitVectors(K.V(0,-1,0),wrist.clone().sub(E).normalize());
  a.quaternion.copy(qa);f.quaternion.copy(qa.clone().invert().multiply(qb));h.quaternion.copy(qb.clone().invert().multiply(Q));
  h.userData.palm.visible=raise>.18&&down<.75;h.userData.fist.visible=!h.userData.palm.visible;
 }
 n.o.updateMatrixWorld(true);
 const L=b.handL.localToWorld(K.V(0,-.042,.004)),R=b.handR.localToWorld(K.V(0,-.042,.004));
 return {L,R,center:L.clone().lerp(R,.5),raise,snap};
}
MV.gohan=(K,me,foe)=>{
 const spot=side(K,me,1.1,.35);
 let n,chargeAt=null,fireAt=null;
 K.add(K.group(),e=>{
  if(e.t>=.4)return false;
  const b=n.b,k=e.t/.4,sw=Math.sin(e.t*16),s=Math.sin(Math.PI*k);
  b.aL.rotation.x=-sw*.45*s;b.aR.rotation.x=sw*.45*s;b.aLf.rotation.x=b.aRf.rotation.x=-.48*s;
  b.body.rotation.x=.21*s;b.body.rotation.y=.12*sw*s;b.sash.rotation.x=.29*s;n.o.position.y=Math.abs(sw)*.09*s;return true;
 });
 n=friend(K,me,'gohan',spot,1.5,(n,t)=>{
  const p=gohanHands(K,n,t),forward=K.V(0,0,1).applyQuaternion(n.o.getWorldQuaternion(new K.T.Quaternion()));
  chargeAt=p.center.clone().addScaledVector(forward,.065);
  fireAt=p.center.clone().addScaledVector(forward,.11);
  n.o.userData.masenkopose={t,L:p.L.toArray(),R:p.R.toArray(),charge:chargeAt.toArray(),fire:fireAt.toArray(),forehead:n.b.head.localToWorld(K.V(0,.211,.14)).toArray()};
 });
 n.o.userData.gohanDraft=true;
 K.lamp(0xffd756,e=>[e.t<1.25?(chargeAt||spot):(fireAt||spot),e.t<.43?0:e.t<1.25?.5*clamp01((e.t-.43)/.45):Math.max(0,.95-(e.t-1.25)*1.6)],2.3);
 K.at(.40,()=>{
  const g=kiBall(K,.054,0xffc32a,0xfffbde);g.userData.gohanCharge=true;
  K.add(g,e=>{
   if(chargeAt)g.position.copy(chargeAt);
   g.visible=e.t>.12&&!!chargeAt;g.scale.setScalar(.62+1.77*ease(clamp01((e.t-.12)/.57)));
   return e.t<.85;
  });
 });
 K.at(1.25,()=>{
  const w=beam(K,.225,0xffcf2a,0xfff5c4),to=K.chest(foe);w.userData.gohanBeam=true;
  const launch=kiBall(K,.073,0xffb933,0xffffda);w.add(launch);
  K.add(w,e=>{
   if(fireAt){aimAt(w,fireAt,to);w.userData.start=w.position.toArray()}
   const L=w.position.distanceTo(to),grow=clamp01(e.t/.25),fade=1-.995*clamp01((e.t-.55)/.20);
   w.setLen(L*grow);w.userData.body.scale.x=1.68*fade;w.userData.body.scale.y=.68*fade;w.userData.cor.scale.x=1.33*fade;w.userData.cor.scale.y=.65*fade;
   w.userData.head.scale.set(1.48*fade,.83*fade,1.08*fade);launch.scale.setScalar(fade*(1.03+.22*(1-grow)));
   if(e.t>=.25&&!e.hit){e.hit=1;w.userData.gohanHit=e.t;K.impact(.1,1.8);K.knock(foe,1.8,.5);K.ring(to,0xffe27a,1.8,.4,.6);K.dust(foe.pos,5,.2);}
   return e.t<.78;
  });
 });
 return 1.5;
};

// Chi-Chi's Feast: Chi-Chi marches in carrying a low table loaded with a mountain of food; Goku wolfs it down, the plates
// stacking up empty one after another, and a warm glow runs over him.
MV.chichi=(K,me)=>{S3.tj.body(K,me,[[.3,{lean:.1,twist:.15}],[1.9,{lean:.05,twist:.1}],[2.4,{}]],{own:true});const tw=K.toward(me);const spot=me.home.clone().add(K.V(.35,0,tw*.75));
 const table=K.group(K.box(.9,.06,.5,0x8a5a2b,0,.34,0),K.box(.06,.32,.06,0x6b4223,-.38,.16,-.18),K.box(.06,.32,.06,0x6b4223,.38,.16,-.18),K.box(.06,.32,.06,0x6b4223,-.38,.16,.18),K.box(.06,.32,.06,0x6b4223,.38,.16,.18));
 const food=[];const FOOD=[[0xf4efe2,.13],[0xb8642a,.12],[0xe2c06a,.11],[0x6aa84a,.1],[0xc8452a,.11],[0xf2d8a0,.12]];FOOD.forEach(([c,r],i)=>{const plate=K.cyl(.14,.12,.03,0xe8eef2,-.3+(i%3)*.3,.39,(i<3?-.1:.12),10);const d=K.ball(r*.8,c,0,.07,0,1);d.scale.y=.6;plate.add(d);table.add(plate);food.push(d)});
 const n=friend(K,me,'chichi',spot.clone().add(K.V(.95,0,-tw*.2)),1.9,(n,t)=>{n.b.aL.rotation.x=n.b.aR.rotation.x=t<.25?-1.4:-.2});
 const enter=spot.clone().add(K.V(3,0,tw*.6));table.scale.setScalar(1.35);
 K.add(table,(e)=>{const t=e.t;if(t<.4)table.position.lerpVectors(enter,spot,t/.4);else if(t<2.3){table.position.copy(spot);const k=Math.floor((t-.65)/.22);food.forEach((d,i)=>{d.visible=i>=k});
   if(t>.6&&t<1.9){K.pose(me,{aR:Math.sin(t*22)*.6-1.3,aL:Math.cos(t*22)*.6-1.3},.1)}}else{const k=(t-2.3)/.4;table.position.lerpVectors(spot,enter,k);return k<1}return true});
 K.at(1.9,()=>{const gl=K.glow(.5,0xffe2a0,.22);gl.scale.set(.8,1.6,.8);K.add(gl,(e)=>{gl.position.copy(K.chest(me));gl.material.opacity=.22*(1-e.t/.6);return e.t<.6});me.vel.y+=1.8});return 0};
// Dragon Fist: Goku dashes in and drives his fist straight through the enemy; a golden Eastern dragon bursts out of the
// punch, coils around the enemy and rises into the sky with them caught in its body.
MV.dragon_fist=(K,me,foe)=>{const tw=K.toward(me);const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.6));me.flags.hold=K.now()+1.7;K.pose(me,{aR:-1.6,aL:.6,lean:.3},.9);
 K.add(K.group(),(e)=>{me.pos.lerpVectors(start,end,ease(clamp01(e.t/.3)));return e.t<.3});
 const GOLD=0xf2c230,DARK=0xc98e1a,N=22;const segs=[];for(let i=0;i<N;i++){const s=.55*(1-i/N*.6);const m=K.box(s,s,s*1.2,i%2?GOLD:DARK);const fin=K.box(.03,s*.6,s*.5,0xe85a2a,0,s*.6,0);m.add(fin);segs.push(m);K.s.fxRoot.add(m)}
 const head=K.group(K.box(.42,.32,.5,GOLD,0,0,0),K.box(.34,.12,.34,0xe8b02a,0,-.16,.2),K.box(.08,.06,.02,0xd8102a,-.13,.08,.25),K.box(.08,.06,.02,0xd8102a,.13,.08,.25));
 for(const s of [-1,1]){const h=K.cone(.05,.4,0xfff1c8,s*.14,.28,-.12,4);h.rotation.x=-.9;const w=K.box(.02,.02,.55,0xfff1c8,s*.18,-.05,.4);w.rotation.y=s*.4;head.add(h,w)}head.scale.setScalar(1.5);K.s.fxRoot.add(head);
 const c=()=>foe.pos.clone();const P=u=>{if(u<.25){const k=u/.25;return end.clone().add(K.V(0,1,0)).lerp(c().add(K.V(0,1,tw*1.2)),k)}const k=(u-.25)/.75,a=k*Math.PI*3.2;return c().add(K.V(Math.sin(a)*1.15,1+k*2.6,Math.cos(a)*1.15*tw))};
 const tmp=K.V();K.add(head,(e)=>{const t=e.t-.28;if(t<0){head.visible=false;segs.forEach(s=>s.visible=false);return true}const u=t/1.4;
  if(!e.hit){e.hit=1;K.impact(.16,2.4);K.ring(K.chest(foe),0xffe27a,2,.4,.6);foe.vel.y+=3;foe.hover=1.6}
  head.visible=u<1.15;const hp=P(Math.min(1.1,u));head.position.copy(hp);tmp.copy(P(Math.min(1.1,u+.02)));head.lookAt(tmp);
  segs.forEach((s,i)=>{const uu=u-.03*(i+1);s.visible=uu>0&&uu<1.1;if(s.visible){s.position.copy(P(uu));tmp.copy(P(uu+.02));s.lookAt(tmp)}});
  if(u>1.15){segs.forEach(s=>{K.s.fxRoot.remove(s);s.geometry.dispose()});foe.hover=0;return false}return true});
 K.at(1.75,()=>{foe.hover=0});return .3};
// Master Roshi: the old master hobbles in on his cane, throws off the act and bulks up into his huge MAX POWER form
// right in front of Goku, a shell-shaped green barrier rising behind his guard, then deflates and toddles off.
MV.master_roshi=(K,me)=>{const spot=me.pos.clone().add(K.V(.9,0,K.toward(me)*.9));let shield;
 friend(K,me,'roshi',spot,1.6,(n,t)=>{const k=t<.35?ease(t/.35):t>1.3?1-ease((t-1.3)/.3):1;n.b.body.scale.set(1+k*.9,1+k*.45,1+k*.8);n.b.lL.scale.set(1+k*.6,1,1+k*.6);n.b.lR.scale.set(1+k*.6,1,1+k*.6);n.b.body.rotation.x=.12*(1-k);n.b.aL.rotation.x=n.b.aR.rotation.x=-1.3*k;n.b.aL.rotation.z=.4*k;n.b.aR.rotation.z=-.4*k;
  if(t>.35&&!shield){shield=K.glow(1,0x6ad88a,.001);shield.scale.set(1.5,1.2,.5);K.add(shield,(e)=>{shield.position.copy(n.o.position).add(K.V(0,1,K.toward(me)*.45));shield.material.opacity=.32*Math.min(1,e.t/.15)*(e.t>.9?Math.max(0,1-(e.t-.9)/.3):1);return e.t<1.2})}});
 return 0};
// Solar Flare: Goku spreads his fingers on either side of his face and his head gives off a burst of white light (only a
// glow around him, never the whole screen); the enemy reels back shielding their eyes and stays dazed for a moment.
MV.solar_flare=(K,me,foe)=>{S3.tj.body(K,me,[[.15,{lean:-.12,crouch:.08,lL:.1,lR:-.1}],[.35,{lean:-.22,crouch:.14,lL:.15,lR:-.15}],[.9,{lean:-.1,crouch:.06}],[1.2,{}]]);K.pose(me,{aL:-2.7,aR:-2.7,aLz:.55,aRz:-.55},.9);
 K.at(.35,()=>{const g=K.glow(.3,0xfff8d8,.001);K.add(g,(e)=>{g.position.copy(K.head(me));const k=e.t<.12?e.t/.12:Math.max(0,1-(e.t-.12)/.6);g.scale.setScalar(1+e.t*6);g.material.opacity=.45*k;return e.t<.72});
  for(let i=0;i<10;i++){const r=K.box(.03,.03,1.3,0xfff4c0);r.material=K.BM(0xfff4c0,.6);r.castShadow=false;const a=i/10*Math.PI*2;K.add(r,(e)=>{r.position.copy(K.head(me));r.rotation.set(Math.cos(a),a,0);r.translateZ(.4+e.t*2.2);r.material.opacity=.6*(1-e.t/.5);return e.t<.5})}
  K.at(.15,()=>{K.pose(foe,{aL:-2.6,aR:-2.6,aLz:.3,aRz:-.3,lean:-.25},1.2);K.knock(foe,.5);
   for(let i=0;i<3;i++){const s=K.box(.07,.07,.07,0xffe27a);K.add(s,(e)=>{const a=e.t*5+i*2.1;s.position.copy(K.head(foe)).add(K.V(Math.cos(a)*.3,.22,Math.sin(a)*.3));s.rotation.y+=.2;return e.t<1.2})}})});
 return .5};

// How each move uses the stage (see S3.use): d = seconds until it lands, len = seconds Goku's body is taken,
// quick = small self effect that can overlap, big = never overlaps another big move.
const Q={k:'quick'};
Object.assign(S3.meta,{ki_charge:Q,senzu:Q,weighted_gi:Q,kaioken:Q,zanzoken:Q,
 kamehameha:{d:1.3,len:1.95},power_pole:{d:.45,len:1.1},nimbus:{d:0,len:2.1},spirit_bomb:{k:'big',d:2.6,len:3.4},instant_transmission:{d:0,len:1.4},
 super_kame:{k:'big',d:1.35,len:2.3},kaioken20:{d:.73,len:1.5},krillin:{d:1.18,len:1.6},piccolo:{d:1.73,len:2.2},gohan:{d:1.5,len:1.9},chichi:{d:0,len:2.4},
 dragon_fist:{k:'big',d:.3,len:1.8},master_roshi:{d:0,len:1.5},solar_flare:{d:.5,len:1.1},
 // first use transforms (takes the body, never overlaps a big move); later uses are quick
 super_saiyan:(K,me)=>me.fig==='goku'?{k:'big',d:0,len:1.3}:Q,
 ultra_instinct:(K,me)=>me.fig!=='goku_ui'?{k:'big',d:0,len:1.6}:{d:0,len:1.1}});
// win pose: Goku scratches the back of his head with a big carefree grin, other hand loose at his side
S3.wins=S3.wins||{};
S3.wins.goku=(K,me)=>{K.pose(me,{aR:-2.75,aRz:-.35,aRf:-2.25,aL:-.15,aLz:.15,aLf:-.25,look:.12,lean:-.06,twist:-.1})};

 // These detailed friends use softly baked costume shades at diorama resolution.
 for(const id of ["krillin","gohan"]){
  const def=F[id],build=def.build;
  def.build=K=>{
   const g=build(K),m=new K.T.MeshBasicMaterial({vertexColors:true});m.userData.own=true;
   const normal=new K.T.Vector3(),light=new K.T.Vector3(-.40,.80,.45),basis=new K.T.Matrix3();g.updateMatrixWorld(true);
   g.traverse(o=>{
    if(!o.isMesh||!o.geometry?.attributes?.normal||!o.material?.color||o.material.map||o.material.transparent||o.material.vertexColors)return;
    const G=o.geometry,N=G.attributes.normal,C=[],c=o.material.color;
    basis.getNormalMatrix(o.matrixWorld);
    for(let i=0;i<N.count;i++){normal.fromBufferAttribute(N,i).applyNormalMatrix(basis);const k=.88+.16*normal.dot(light);C.push(k*c.r,k*c.g,k*c.b);}
    G.setAttribute('color',new K.T.Float32BufferAttribute(C,3));o.material=m;
   });
   return g;
  };
 }
})();
