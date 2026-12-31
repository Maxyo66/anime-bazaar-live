// OOMF-1221 batch 4: Goku (Dragon Fist), Naruto (Tailed Beast Bomb), Madara (Tengai Shinsei), Ichigo (Mugetsu), Misaka
// (Lightning Spear), Aizen (Kurohitsugi). Built after the owner's review of batches 1-3 (12-21): no flat stacked shells, no
// blocky shapes, no hard dark ovals on the ground and no stock starburst, so these moves swap their blocky or flat
// pieces for smooth, shaded ones (golden scales, chakra, molten rock, void energy) and add the force on top. Each move
// keeps its own choreography, timing and hit.
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.oomf)return;const O=S3.oomf,{wrap,burst,bolt,skid,stomp,spark,chargeIn,speedLines,shock,debris,dark,sprite,orb,flowBeam,fireBall,fireMat,ghostMat,smoothDragon,few}=O;const {clamp01,ease}=S3.fx;
const fwdOf=(K,me)=>K.other(me).pos.clone().sub(me.pos).setY(0).normalize();
const NZ=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}`;
const own=m=>{m.userData.own=true;return m};

// ---------- a tapered tube that follows a moving path (dragon bodies) ----------
// one geometry, rewritten in place each frame: rings along the points, radius per point, frames carried along the
// curve (parallel transport) so the body never twists or flips; uv.x runs head to tail for scale bands
function taperTube(K,n,radial=12){const T=K.T,g=new T.BufferGeometry(),pos=new Float32Array(n*radial*3),uv=new Float32Array(n*radial*2),idx=[];
 for(let i=0;i<n;i++)for(let j=0;j<radial;j++){uv[(i*radial+j)*2]=i/(n-1);uv[(i*radial+j)*2+1]=j/radial;if(i<n-1){const a=i*radial+j,b=i*radial+(j+1)%radial,c=a+radial,d=b+radial;idx.push(a,c,b,b,c,d)}}
 g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);
 const t=new T.Vector3(),nr=new T.Vector3(1,0,0),bn=new T.Vector3(),tmp=new T.Vector3();
 g.setPath=(pts,rad)=>{nr.set(0,1,0);for(let i=0;i<n;i++){const p=pts[i];t.copy(pts[Math.min(i+1,n-1)]).sub(pts[Math.max(i-1,0)]).normalize();
   tmp.copy(t).multiplyScalar(nr.dot(t));nr.sub(tmp);if(nr.lengthSq()<1e-6)nr.set(1,0,0).sub(tmp.copy(t).multiplyScalar(t.x));nr.normalize();bn.crossVectors(t,nr);
   for(let j=0;j<radial;j++){const a=j/radial*6.283,r=rad[i],x=Math.cos(a)*r,y=Math.sin(a)*r,k=(i*radial+j)*3;pos[k]=p.x+nr.x*x+bn.x*y;pos[k+1]=p.y+nr.y*x+bn.y*y;pos[k+2]=p.z+nr.z*x+bn.z*y}}
  g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()};return g}
// golden dragon scales: bands of scales down the body, a dark belly line, the silhouette lit bright gold
const SVS=`varying vec3 vN;varying vec2 vUv;void main(){vUv=uv;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const SFS=`uniform vec3 uA,uB,uRim;uniform float uT;varying vec3 vN;varying vec2 vUv;void main(){float f=abs(vN.z);
 float band=smoothstep(.15,.5,fract(vUv.x*34.-uT*3.))*smoothstep(.95,.6,fract(vUv.x*34.-uT*3.));float scl=.5+.5*sin(vUv.y*6.283*6.+vUv.x*60.);
 vec3 c=mix(uA,uB,.55+band*.3+scl*.15);c=mix(c,uRim,pow(1.-f,2.2));gl_FragColor=vec4(c*(.75+.35*f),.97);}`;
function scaleMat(K){const T=K.T;return own(new T.ShaderMaterial({uniforms:{uA:{value:new T.Color(0xc07a10)},uB:{value:new T.Color(0xffd23a)},uRim:{value:new T.Color(0xfff6c8)},uT:{value:0}},vertexShader:SVS,fragmentShader:SFS,transparent:true,depthWrite:true}))}

// ---------- Goku: Dragon Fist ----------
// (DBZ movie 13 / GT) the punch goes clean through, and a vast golden Eastern dragon of ki bursts out of it, coils round
// the enemy and spirals up into the sky with them. The dragon was a chain of boxes (gaps fixed 12-19); now it is one
// continuous tapering body with golden scale bands and a smooth head (horns, whiskers, fangs), the punch lands with a
// shock of gold and the dash tears the ground. Same path, timing and hit as goku.js.
S3.moves.dragon_fist=(K,me,foe)=>{const tw=K.toward(me);const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.6));me.flags.hold=K.now()+1.7;K.pose(me,{aR:-1.6,aL:.6,lean:.3},.9);
 K.add(K.group(),(e)=>{me.pos.lerpVectors(start,end,ease(clamp01(e.t/.3)));return e.t<.3});
 K.at(.02,()=>{const f=fwdOf(K,me);speedLines(K,K.chest(me),0xffe8a0,1,10);for(let i=0;i<6;i++)K.at(i*.04,()=>K.dust(me.pos.clone(),few(K,2),.12,0xbcae94,.7))});
 const N=44,tube=taperTube(K,N,12),mat=scaleMat(K),body=new K.T.Mesh(tube,mat);body.castShadow=false;body.frustumCulled=false;body.visible=false;K.s.fxRoot.add(body);
 const head=K.group();smoothDragon(K,head,0xffb020,0xfff4c0,{neck:false,halo:2.6,haloOp:.45});head.scale.setScalar(1.15);head.visible=false;K.s.fxRoot.add(head);
 head.traverse(m=>{if(m.material&&m.material.uniforms&&m.material.uniforms.uOp)m.material.uniforms.uOp.value=1});
 // whiskers: two long gold strands trailing from the snout
 const wh=[0,1].map(()=>{const g=taperTube(K,10,5),m=new K.T.Mesh(g,mat);m.frustumCulled=false;K.s.fxRoot.add(m);return {g,m}});
 const c=()=>foe.pos.clone();const P=u=>{if(u<.25){const k=u/.25;return end.clone().add(K.V(0,1,0)).lerp(c().add(K.V(0,1,tw*1.2)),k)}const k=(u-.25)/.75,a=k*Math.PI*3.2;return c().add(K.V(Math.sin(a)*1.15,1+k*2.6,Math.cos(a)*1.15*tw))};
 const pts=Array.from({length:N},()=>K.V()),rad=new Array(N),wp=Array.from({length:10},()=>K.V()),wr=Array.from({length:10},(_,i)=>.025*(1-i/10)+.004),tmp=K.V();
 K.lamp(0xffc040,(e)=>e.t<1.8&&[head.position.clone(),e.t<.28?0:e.t<1.5?.9:Math.max(0,.9-(e.t-1.5)*3)],1.6);
 K.add(head,(e,dt)=>{const t=e.t-.28;if(t<0)return true;const u=t/1.4;
  if(!e.hit){e.hit=1;const p=K.chest(foe),f=fwdOf(K,me);K.impact(.16,2.6);burst(K,p,0xffc030,{size:1.6,dir:f,core:0xfff4c8,lines:false,smoke:false,debris:false,glow:.6,lamp:.5});shock(K,p,0xffe27a,2.6,.3,.7);foe.vel.y+=3;foe.hover=1.6;
   for(let i=0;i<few(K,20);i++)spark(K,p.clone(),f.clone().multiplyScalar(4+Math.random()*4).add(K.V((Math.random()-.5)*4,Math.random()*4,(Math.random()-.5)*4)),i%2?0xffe080:0xffffff,.4,.12)}
  const vis=u<1.15;head.visible=vis;body.visible=vis;wh.forEach(w=>w.m.visible=vis);
  const hp=P(Math.min(1.1,u));head.position.copy(hp);tmp.copy(P(Math.min(1.1,u+.02)));head.lookAt(tmp);head.updateMatrixWorld(true);
  for(let i=0;i<N;i++){const uu=Math.max(0,u-.02-.016*i);pts[i].copy(P(Math.min(1.1,uu)));if(uu<=0)pts[i].lerp(K.chest(foe),.0);const k=i/(N-1);rad[i]=uu<=0?.001:.3*(k<.08?.6+k*5:1-Math.pow(k,1.3)*.92)}
  // the body starts just behind the skull
  pts[0].copy(head.localToWorld(K.V(0,-.1,-.35)));tube.setPath(pts,rad);mat.uniforms.uT.value=e.t;
  wh.forEach((w,s)=>{const sd=s?1:-1;for(let i=0;i<10;i++){wp[i].copy(head.localToWorld(K.V(sd*(.18+i*.06),-.05-i*.02,1.25-i*.12+Math.sin(e.t*9+i*.7)*.05*i)))}w.g.setPath(wp,wr)});
  // sparks of ki shed off the coils
  if(Math.random()<dt*40){const q=pts[Math.floor(Math.random()*N*.7)];spark(K,q.clone(),K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2),0xffe080,.35,.07,-1)}
  if(u>1.15){[body,...wh.map(w=>w.m)].forEach(m=>{K.s.fxRoot.remove(m);m.geometry.dispose()});K.s.fxRoot.remove(head);foe.hover=0;return false}return true});
 K.at(1.75,()=>{foe.hover=0});return .3};

const CFS=`uniform float uT,uOp;varying vec3 vN;varying vec3 vP;${NZ}void main(){float f=abs(vN.z);float n=fbm(vP*2.2+vec3(0.,-uT*2.5,0.));float rim=pow(1.-f,1.8);
 vec3 c=mix(vec3(1.,.45,.04),vec3(1.,.82,.3),clamp(rim*1.2+(n-.5)*.6,0.,1.));c=mix(c,vec3(1.,.97,.8),pow(rim,3.));gl_FragColor=vec4(c,uOp*(.45+.5*rim+.15*(n-.5)));}`;
function chakraMat(K,op){const T=K.T;return own(new T.ShaderMaterial({uniforms:{uT:{value:0},uOp:{value:op}},vertexShader:`varying vec3 vN;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:CFS,transparent:true,depthWrite:false}))}
// ---------- Naruto: Tailed Beast Bomb ----------
// (Shippuden) Kurama's chakra body re-shaded: one glowing shell of golden chakra, brightest at its edges and flickering
// like flame, instead of stacked flat orange layers; the bomb is a black sphere churning with a purple rim, drawn
// together from red and blue specks, and it lands in a dome of violet-white energy that throws rock and dust right
// across the stage. Same choreography and timing as naruto.js.
wrap('tb_bomb',(K,me,foe,o,r,live,added)=>{const fox=added().find(g=>g.isGroup&&g.children.length>3);
 if(fox){const mats=[];fox.traverse(m=>{if(!m.isMesh)return;const s=m.scale.x;
   // inner shells of the head would stack up again under a see-through skin: hide them, the outer shell carries the look
   if(m.geometry&&m.geometry.type==='IcosahedronGeometry'&&s<.95&&m.parent&&m.parent.children.filter(c=>c.isMesh&&c.geometry===m.geometry).length>1){m.visible=false;return}
   const op=m.material&&m.material.opacity!=null?m.material.opacity:1,nm=chakraMat(K,Math.min(1,op*1.3));mats.push(nm);m.material=nm});
  K.add(K.group(),(e)=>{for(const m of mats)m.uniforms.uT.value=e.t;return !!fox.parent})}
 // red and blue chakra drawn into the jaws as the bomb forms, and the bomb itself: black core, violet rim
 K.at(.46,()=>{if(!live())return;const ball=added().find(g=>g.isGroup&&g.children.length===2&&g.children[0].material&&g.children[0].material.color&&g.children[0].material.color.getHex()===0x14101e);if(!ball)return;
  ball.children.forEach(m=>m.visible=false);const b=orb(K,.3,0x7a4aff,0x07040c,{halo:3.2,haloOp:.35,hot:.01,hotOp:0,wave:.14,rim:1.6});ball.add(b);K.add(K.group(),(e)=>{b.tick(e.t);return !!ball.parent});
  for(let i=0;i<few(K,24);i++)K.at(i*.025,()=>{if(!ball.parent)return;const st=ball.position.clone().add(K.V((Math.random()-.5)*2.4,(Math.random()-.5)*1.6,(Math.random()-.5)*2.4)),s=sprite(K,i%2?0xff3030:0x3a8aff,.18,1);s.position.copy(st);K.add(s,(e2)=>{s.position.lerpVectors(st,ball.position,Math.min(1,e2.t/.22));return e2.t<.22})})});
 K.at(1.27,()=>{const c=K.chest(foe),f=fwdOf(K,me),T=K.T;
  const dome=new T.Mesh(new T.SphereGeometry(1,32,20),O.energyMat(K,0x8a5aff,0xf4ecff,{wave:.06,rim:1.4,flow:.5,op:.85}));dome.position.copy(foe.pos);dome.castShadow=false;
  K.add(dome,(e)=>{const k=clamp01(e.t/.5);dome.scale.set(.3+ease(k)*3.2,(.3+ease(k)*3.2)*.8,.3+ease(k)*3.2);dome.material.uniforms.uT.value=e.t;dome.material.uniforms.uOp.value=.85*(1-clamp01((e.t-.35)/.4));return e.t<.75});
  burst(K,c,0xa080ff,{size:2.6,dir:f,core:0xffffff,lines:false,hs:.16,shake:3.8,glow:.7,lamp:.8,smokeCol:0x1e1830});
  for(let i=0;i<few(K,8);i++)K.at(.1+i*.04,()=>dark(K,foe.pos.clone().add(K.V((Math.random()-.5)*3,.5+Math.random()*1.5,(Math.random()-.5)*3)),0x241c30,2.4,1.3,.7));
  debris(K,foe.pos.clone().setY(.05),few(K,14),0x6e6252,2,null)})});

// ---------- Madara: Tengai Shinsei ----------
// (Shippuden, the meteor that blots out the sky) the meteor was a faceted see-through ball; now it is a craggy rock
// whose cracks glow with heat, its belly white-hot from the fall, trailing fire and smoke across the sky; it lands in a
// fireball that rolls out over the ground with a shock ring, a pall of dust and rock thrown everywhere.
const RVS=`uniform float uT;varying vec3 vN;varying vec3 vWN;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vWN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const RFS=`uniform float uT,uHeat;varying vec3 vN;varying vec3 vWN;varying vec3 vP;${NZ}void main(){float n=fbm(vP*1.4);float cr=1.-smoothstep(.0,.045,abs(n-.5));
 float l=.3+.7*max(0.,dot(vWN,normalize(vec3(.4,.85,.3))));vec3 rock=mix(vec3(.18,.14,.13),vec3(.36,.29,.25),fbm(vP*4.))*l;
 float belly=smoothstep(.2,-.7,vWN.y)*uHeat;vec3 hot=mix(vec3(1.,.35,.05),vec3(1.,.85,.45),belly);
 vec3 c=mix(rock,hot,clamp(cr*(.6+.5*uHeat)+belly*.85*(.6+.4*n),0.,1.));gl_FragColor=vec4(c,1.);}`;
function rockify(K,mesh,R){const T=K.T,g=new T.IcosahedronGeometry(R,4),p=g.attributes.position,v=new T.Vector3();const seed=Math.random()*10;
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const d=v.clone().normalize();const n=Math.sin(d.x*3.1+seed)*Math.sin(d.y*2.7+seed*.7)*Math.sin(d.z*3.4)*.5+Math.sin(d.x*7.3+d.z*5.1)*.12+Math.sin(d.y*9.1+d.x*6.)*.06;v.multiplyScalar(.9+n*.35);p.setXYZ(i,v.x,v.y,v.z)}
 g.computeVertexNormals();mesh.geometry.dispose();mesh.geometry=g;mesh.material=own(new T.ShaderMaterial({uniforms:{uT:{value:0},uHeat:{value:0}},vertexShader:RVS,fragmentShader:RFS}));return mesh.material}
wrap('meteor',(K,me,foe,o,r,live,added)=>{const big=added().find(g=>g.isGroup&&g.children.length===2&&g.children[0].geometry&&g.children[0].geometry.parameters&&g.children[0].geometry.parameters.radius>1.5);if(!big)return;
 const rm=rockify(K,big.children[0],1.8);big.children[0].castShadow=true;big.children[1].visible=false;
 // the burning belly: a fire shell that hugs the underside, flaring as it falls
 const fb=fireBall(K,1.9,{amp:.35});fb.position.y=-.5;fb.scale.set(1.9,1.4,1.9);big.add(fb);
 K.add(K.group(),(e,dt)=>{if(!big.parent)return false;const k=Math.min(1,e.t/1.55);rm.uniforms.uHeat.value=.3+.7*k;rm.uniforms.uT.value=e.t;fb.tick(e.t,.15+(1-k)*.3,k<1?.35+.5*k:Math.max(0,.85-(e.t-1.55)*3));
  // hide the old grey smoke cubes it sheds; fire and dark smoke stream off the top instead
  K.s.fxRoot.children.forEach(m=>{if(m.isMesh&&m.geometry&&m.geometry.type==='BoxGeometry'&&m.material&&m.material.color&&m.material.color.getHex()===0x6a5a50)m.visible=false});
  if(k>.1&&k<1&&Math.random()<dt*14){const q=big.position.clone().add(K.V((Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2));const b=fireBall(K,.5);b.position.copy(q);K.add(b,(e2)=>{const kk=e2.t/.6;b.scale.setScalar(.5+kk*1.2);b.position.y+=.02;b.tick(e2.t,kk,1-kk*kk);return kk<1});
   dark(K,q.clone().add(K.V(0,1.2,0)),0x2a2220,2.6,1.4,1.2)}
  return e.t<2});
 K.at(1.55,()=>{const p=foe.pos.clone(),f=fwdOf(K,me);burst(K,p.clone().setY(.8),0xff7a2a,{size:3,core:0xfff0b0,lines:false,hs:.2,shake:4.2,lamp:.8,smokeCol:0x2a2220,dustCol:0x8a7058,debrisCol:0x5a4a44});
  for(let i=0;i<9;i++){const a=i/9*6.283,v=K.V(Math.cos(a),0,Math.sin(a));const b=fireBall(K,.4);b.position.copy(p).add(K.V(0,.6,0));K.add(b,(e,dt)=>{const kk=e.t/1;b.position.addScaledVector(v,dt*4.5*(1-kk));b.position.y=.4+kk*.6;b.scale.setScalar(.5+kk*1.3);b.tick(e.t,kk,1-kk);return kk<1})}
  shock(K,p.clone().setY(.2),0xffc080,5,.4,.6);K.flatRing(p.clone().setY(.17),0xc8a070,5,.6,.5);
  for(let i=0;i<few(K,10);i++)K.at(.1+i*.05,()=>dark(K,p.clone().add(K.V((Math.random()-.5)*4,.5+Math.random()*2,(Math.random()-.5)*4)),0x3a302a,3,1.8,.6))})});

// ---------- void energy (Mugetsu) ----------
// black that is never flat: a black body whose edges burn crimson, flickering, so the darkness has shape and depth
const VFS=`uniform float uT,uOp;uniform vec3 uRim;varying vec3 vN;varying vec3 vP;${NZ}void main(){float f=abs(vN.z);float n=fbm(vP*2.+vec3(0.,-uT*1.6,0.));
 float rim=pow(1.-f,2.2)*(.6+.8*n);vec3 c=mix(vec3(.012,.006,.016),uRim,clamp(rim,0.,1.));gl_FragColor=vec4(c,uOp*(.8+.2*rim));}`;
const VVS=`varying vec3 vN;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
function voidify(K,m,rim=0xb0142a){const T=K.T,old=m.material;const nm=own(new T.ShaderMaterial({uniforms:{uT:{value:0},uOp:{value:old.opacity??1},uRim:{value:new T.Color(rim)}},vertexShader:VVS,fragmentShader:VFS,transparent:true,depthWrite:false,side:old.side}));
 nm.opacity=old.opacity??1;m.material=nm;m.onBeforeRender=()=>{nm.uniforms.uOp.value=nm.opacity;nm.uniforms.uT.value=performance.now()/1000};
 // tall blocks (the pillars) become tapering columns
 const P=m.geometry&&m.geometry.parameters;if(m.geometry&&m.geometry.type==='BoxGeometry'&&P&&P.height>P.width*3){m.geometry=new T.CylinderGeometry(P.width*.3,P.width*.6,P.height,12,8)}
 return nm}
const isDark=m=>m.isMesh&&m.material&&!m.material.isShaderMaterial&&m.material.color&&(()=>{const c=m.material.color;return c.r+c.g+c.b<.12})();
wrap('mugetsu',(K,me,foe,o,r,live,added)=>{const done=new WeakSet();
 K.add(K.group(),(e)=>{added().forEach(g=>g.traverse(m=>{if(done.has(m)||!isDark(m))return;done.add(m);voidify(K,m)}));return e.t<3.2});
 K.at(.55,()=>{if(live())chargeIn(K,()=>live()&&K.chest(me),0x2a0a14,.6,{n:16,r:1.8,core:0x8a1020,feet:me,dustCol:0x3a3036})});
 K.at(1.3,()=>{if(!live())return;stomp(K,me,1.2);skid(K,me,.2,.2);speedLines(K,K.chest(me),0x8a1020,1.2,10)});
 // where the darkness lands: no flash, the light goes out (a deep red rim, black smoke pouring up, the ground torn)
 K.at(1.52,()=>{const c=K.chest(foe),f=fwdOf(K,me);K.impact(.14,3.6);shock(K,c,0xc0142a,3,.3,.6);debris(K,foe.pos.clone().setY(.05),few(K,12),0x3a3036,1.6,f);
  for(let i=0;i<few(K,12);i++)K.at(i*.05,()=>dark(K,foe.pos.clone().add(K.V((Math.random()-.5)*3,.4+Math.random()*2.5,(Math.random()-.5)*3)),0x0a0608,2.6,1.6,1.2))})});

// ---------- Misaka: Lightning Spear ----------
// (Railgun) a lance of a billion volts: arcs crawl over her hand as she winds up, the spear is a white-hot core in a
// blue sheath with forked bolts writhing round it, it hammers the enemy back in a blue-white burst, and static keeps
// arcing over them while they're locked up
wrap('lightning_spear',(K,me,foe,o,r,live)=>{const EL=0x58b8ff,W=0xf0fbff;
 for(let i=0;i<5;i++)K.at(.06+i*.06,()=>{if(!live())return;const h=K.hand(me,'aL');bolt(K,h.clone().add(K.V((Math.random()-.5)*.5,(Math.random()-.2)*.5,(Math.random()-.5)*.5)),h,EL,{dur:.08,jag:.06,w:.02})});
 K.at(.42,()=>{if(!live())return;const a=K.hand(me,'aL'),b=K.chest(foe),d=b.clone().sub(a).normalize(),L=a.distanceTo(b)+.5;
  const bm=flowBeam(K,.09,EL,W,{wave:.04,corona:false,sparks:50,rim:2.5,halo:.6,flare:true});bm.position.copy(a);bm.lookAt(a.clone().add(d));
  K.add(bm,(e,dt)=>{bm.updateMatrixWorld(true);bm.setLen(L*ease(clamp01(e.t/.04)));bm.setR(e.t<.2?1+Math.sin(e.t*90)*.25:Math.max(.001,1-(e.t-.2)/.1));bm.tick(e.t,dt);return e.t<.3});
  for(let i=0;i<4;i++)K.at(i*.05,()=>bolt(K,a,b.clone().addScaledVector(d,.4),i%2?W:EL,{dur:.12,jag:.22,w:.035,branches:3}));
  skid(K,me,.15,.2);burst(K,b,EL,{size:1.3,dir:d,core:W,lines:false,smoke:false,ground:false,hs:.1,shake:2.4,glow:.5,lamp:.6});
  for(let i=0;i<few(K,18);i++)spark(K,b.clone(),d.clone().multiplyScalar(5+Math.random()*4).add(K.V((Math.random()-.5)*5,(Math.random()-.2)*4,(Math.random()-.5)*5)),i%2?W:EL,.3,.12);
  // static lock: short arcs jumping over the enemy's body
  for(let i=0;i<9;i++)K.at(.1+i*.07,()=>{const c=K.chest(foe),q=()=>c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*1.1,(Math.random()-.5)*.6));bolt(K,q(),q(),i%2?W:EL,{dur:.07,jag:.07,w:.018})})})});

// ---------- Aizen: Kurohitsugi ----------
// (Bleach, Hado 90) the coffin keeps its black slabs (that is its shape in the anime) but the violet fire on its crown
// is real fire now, not little bars; a dark violet haze bleeds out of the seams while it holds, and when it breaks the
// pressure inside bursts out in violet-black, flinging the slab fragments
wrap('kurohitsugi',(K,me,foe,o,r,live,added)=>{let coffin=null,H=(foe.h||1.8)+.55;const c0=foe.pos.clone();
 K.at(.32,()=>{coffin=added().find(g=>g.isGroup&&g.children.length>=6);});
 K.add(K.group(),(e)=>{if(coffin){coffin.traverse(m=>{if(m.isMesh&&m.parent&&m.parent.children.length===14&&m.geometry&&m.geometry.type==='BoxGeometry'&&m.position.y>.1)m.visible=false})}return e.t<2.2});
 const VF={hot:0xf8e8ff,mid:0xb060f0,low:0x5a1aa0,char:0x12061e};
 for(let i=0;i<few(K,22);i++)K.at(.95+i*.028,()=>{const a=Math.random()*6.283,rr=.3+Math.random()*.3,q=c0.clone().add(K.V(Math.cos(a)*rr,H+.1,Math.sin(a)*rr));const b=fireBall(K,.2,VF);b.position.copy(q);
  K.add(b,(e)=>{const k=e.t/.55;b.position.y=q.y+k*.7;b.scale.set(.18+k*.15,.25+k*.55,.18+k*.15);b.tick(e.t,k,1-k*k);return k<1})});
 for(let i=0;i<few(K,10);i++)K.at(.7+i*.08,()=>dark(K,c0.clone().add(K.V((Math.random()-.5)*1.6,.3+Math.random()*1.6,(Math.random()-.5)*1.6)),0x2a1040,1.4,1,.4));
 K.at(1.55,()=>{const c=c0.clone().add(K.V(0,1,0)),f=fwdOf(K,me);burst(K,c,0x9a50f0,{size:1.9,dir:f,core:0xf0e0ff,lines:false,hs:.14,shake:3.2,glow:.5,lamp:.6,smokeCol:0x1a0c28,debrisCol:0x1a1420,groundCol:0x5a2a8a});
  for(let i=0;i<few(K,8);i++)K.at(i*.04,()=>dark(K,c.clone().add(K.V((Math.random()-.5)*1.8,(Math.random()-.3)*1.2,(Math.random()-.5)*1.8)),0x140a20,1.8,1.2,.5))})});
})();
