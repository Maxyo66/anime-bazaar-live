// OOMF-1221 (the owner 2026-12-21: "make the effects from skills have more depth, oomf, and closer to the effects in the
// anime, not so flat and dull; the movements have to portray how strong the attack is and the force of it").
// A shared kit of layered effect pieces. Each hero's move still builds its own look from these (never one explosion
// with a colour swap); the kit only supplies the layers that give depth:
//   glowTex/sprite   soft additive light blobs (real falloff instead of flat see-through balls)
//   flowBeam         a beam with a white-hot core, coloured rim (fresnel), energy flowing down its length, a wavy edge,
//                    a churning head, a muzzle flare and sparks peeling off: same setLen/setR API as S3.fx.beam
//   chargeIn         motes and streaks sucked into a point while a move charges, ground dust drawn in
//   burst            a layered hit: hot core pop, fireball shells, two shock rings, ground wave, sparks thrown along
//                    their path, rock debris with gravity, impact lines, lingering smoke, crater; hit-stop + shake
//   bolt             jagged branching lightning that re-forks every few frames, with a glow sheath
//   skid             the user is shoved back by his own attack's force: feet slide, dust spits from the soles
//   speedLines       radial anime impact lines around a point
// Photosensitivity (FLASH-1214): nothing here fills the screen with white; the stage's brightness governor still caps
// every frame. At 2x/4x (s.fast) the counts and shakes drop, as everywhere else (FAST-1213).
(function(){'use strict';const S3=window.STAGE3D;if(!S3||!S3.fx)return;const {clamp01,ease,lerp}=S3.fx;
const TEX={};
function canvasTex(T,key,draw,w=64,h=64){if(TEX[key])return TEX[key];const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.userData={shared:1};return TEX[key]=t}
// soft round light: bright middle, long falloff (what makes a glow read as light, not as a disc)
const glowTex=T=>canvasTex(T,'glow',(g,w,h)=>{const r=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.18,'rgba(255,255,255,.85)');r.addColorStop(.45,'rgba(255,255,255,.28)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h)});
// smoke puff: lumpy, soft-edged
const puffTex=T=>canvasTex(T,'puff',(g,w,h)=>{for(let i=0;i<9;i++){const x=w*(.3+Math.random()*.4),y=h*(.3+Math.random()*.4),rr=w*(.18+Math.random()*.16);const r=g.createRadialGradient(x,y,0,x,y,rr);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h)}});
// ALPHA-1230: the soft glow and smoke shapes are white, so they go in as an alphaMap (the same image on black) rather than
// a colour map: the look is identical, and a textured colour map is what the stage's tests read as a card picture.
const alphaOf=(T,t)=>{const k=t===puffTex(T)?'puff':t===glowTex(T)?'glow':null;if(!k)return null;return canvasTex(T,k+'A',(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);g.drawImage(t.image,0,0,w,h)})};
function sprite(K,col,size,op=1,add=true,tex){const T=K.T,t0=tex||glowTex(T),A=alphaOf(T,t0),m=new T.SpriteMaterial({...(A?{alphaMap:A}:{map:t0}),color:col,transparent:true,opacity:op,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});m.userData.own=true;const s=new T.Sprite(m);s.scale.setScalar(size);s.castShadow=false;return s}
const fast=K=>!!K.s.fast,few=(K,n)=>fast(K)?Math.max(1,Math.round(n*.45)):n;
// ---------- energy material: white-hot where it faces the camera, its colour at the rim, energy flowing along it ----------
const VS=`uniform float uT,uWave,uLen;varying vec3 vN;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;
 float a=atan(p.x,p.y);float w=uWave*(sin(uv.y*uLen*5.-uT*26.+a*2.)*.6+sin(uv.y*uLen*11.-uT*41.-a*3.)*.4);p.xy*=1.+w;
 vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FS=`uniform vec3 uC,uCore;uniform float uT,uOp,uLen,uRim,uFlow;varying vec3 vN;varying vec2 vUv;void main(){float f=abs(vN.z);
 float flow=.5+.5*sin(vUv.x*37.7+vUv.y*uLen*2.2-uT*24.)*sin(vUv.x*12.57-vUv.y*uLen*1.3-uT*9.);float hot=pow(f,uRim);vec3 c=mix(uC,uCore,clamp(hot+uFlow*.35*(flow-.4)*f,0.,1.));
 gl_FragColor=vec4(c,uOp*(.3+.7*pow(f,.5)));}`;
function energyMat(K,col,core,o={}){const T=K.T,m=new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(col)},uCore:{value:new T.Color(core)},uT:{value:0},uOp:{value:o.op??1},uLen:{value:1},uWave:{value:o.wave??.08},uRim:{value:o.rim??2.2},uFlow:{value:o.flow??.6}},
  vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:o.add===false?T.NormalBlending:T.AdditiveBlending,side:o.add===false?T.FrontSide:T.DoubleSide});m.userData.own=true;return m}
// a soft outer sheath: brightest at its middle line, fading to nothing at its edge (no hard cylinder outline)
const HFS=`uniform vec3 uC;uniform float uOp,uT;varying vec3 vN;varying vec2 vUv;void main(){float f=abs(vN.z);gl_FragColor=vec4(uC,uOp*pow(f,2.5)*(.85+.15*sin(uT*50.+vUv.y*30.)));}`;
function haloMat(K,col,op){const T=K.T,m=new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(col)},uOp:{value:op},uT:{value:0},uLen:{value:1},uWave:{value:.05}},vertexShader:VS,fragmentShader:HFS,transparent:true,depthWrite:false,blending:T.AdditiveBlending});m.userData.own=true;return m}
function tube(K,r,mat,radial=18,len=48){const T=K.T,geo=new T.CylinderGeometry(r,r,1,radial,len,true);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);return new T.Mesh(geo,mat)}
// a glowing energy sphere (ball, beam head, orb in the palms)
function orb(K,r,col,core,o={}){const T=K.T,g=K.group();const shell=new T.Mesh(new T.SphereGeometry(r,24,16),energyMat(K,col,core,{wave:o.wave??.1,rim:o.rim??4,flow:.35,op:.9,add:false}));shell.material.uniforms.uLen.value=2;
 const halo=sprite(K,col,r*(o.halo||5.5),o.haloOp??.55),hot=sprite(K,core,r*(o.hot??1.6),o.hotOp??.7);g.add(halo,shell,hot);g.userData={shell,halo,hot};
 g.tick=(t)=>{shell.material.uniforms.uT.value=t;shell.rotation.y=t*7;shell.rotation.x=t*3;const p=1+Math.sin(t*31)*.05;halo.material.opacity=(o.haloOp??.55)*p};return g}
// ---------- flowBeam ----------
// o: {wave, sparks (per second), corona (spikes on the head), spiral (two ribbons wound round the beam), flare}
function flowBeam(K,r,col,core,o={}){const T=K.T,g=K.group();
 const body=tube(K,r,energyMat(K,col,core,{wave:o.wave??.09,rim:o.rim??7,flow:.5,op:.92,add:false})),cor=tube(K,r*.32,energyMat(K,core,0xffffff,{wave:.04,rim:1,flow:.25,op:.85}),12,24),halo=tube(K,r*2.1,haloMat(K,col,o.halo??.45),18,24);
 g.add(halo,body,cor);const mats=[body.material,cor.material,halo.material];
 // head: a churning sphere bigger than the beam, a light blob, spikes of energy fanning forward
 const head=orb(K,r*1.75,col,core,{halo:4.5});g.add(head);const spikes=[];if(o.corona!==false)for(let i=0;i<7;i++){const c=new T.Mesh(new T.ConeGeometry(r*.45,r*3,6),energyMat(K,col,core,{wave:0,rim:1.2,flow:0}));c.geometry.translate(0,r*1.5,0);head.add(c);spikes.push(c)}
 const flare=o.flare!==false?orb(K,r*1.4,col,core,{halo:5}):null;if(flare)g.add(flare);
 // two ribbons wound round the beam (DB beams twist as they pour out)
 const rib=[];if(o.spiral){for(let k=0;k<2;k++){const pts=[];for(let i=0;i<=60;i++){const a=i*.55+k*Math.PI;pts.push(new T.Vector3(Math.cos(a)*r*1.25,Math.sin(a)*r*1.25,i/60))}const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),120,r*.14,5,false);const m=new T.Mesh(geo,energyMat(K,o.ribCol??col,core,{wave:0,rim:3,flow:.5,op:.8,add:false}));g.add(m);rib.push(m);mats.push(m.material)}}
 let L=.01,R=1;g.userData={body,cor,head,halo};
 g.setLen=l=>{L=Math.max(.001,l);for(const m of [body,cor,halo,...rib])m.scale.z=L;for(const m of mats)m.uniforms.uLen.value=L;head.position.z=L};
 g.setR=k=>{R=k;for(const m of [body,cor,halo,...rib]){m.scale.x=m.scale.y=k}head.scale.setScalar(Math.max(.001,k));if(flare)flare.scale.setScalar(Math.max(.001,k))};
 g.tick=(t,dt)=>{for(const m of mats)m.uniforms.uT.value=t;head.tick(t);if(flare)flare.tick(t+1.3);for(const r2 of rib)r2.rotation.z=-t*9;
  spikes.forEach((c,i)=>{const a=i/spikes.length*6.283+t*5;const fl=.75+.35*Math.sin(t*37+i*2.1);c.rotation.set(Math.PI/2+Math.cos(a)*.75,0,Math.sin(a)*.75);c.scale.set(1,fl,1)});
  // sparks peel off the surface and are thrown sideways and back
  const per=(o.sparks??40)*(fast(K)?.4:1);g.userData.acc=(g.userData.acc||0)+per*(dt||.016)*R;while(g.userData.acc>=1&&L>.3){g.userData.acc-=1;const z=Math.random()*L,a=Math.random()*6.283;const p=new T.Vector3(Math.cos(a)*r*R,Math.sin(a)*r*R,z).applyMatrix4(g.matrixWorld);
   const v=new T.Vector3(Math.cos(a),Math.sin(a),-.6-Math.random()).transformDirection(g.matrixWorld).multiplyScalar(2+Math.random()*3);spark(K,p,v,Math.random()<.5?core:col,.25+Math.random()*.2,r*.5)}};
 g.setLen(.01);return g}
// ---------- a spark: a short streak lying along its own velocity, slowing and falling ----------
function spark(K,p,v,col,life=.4,len=.18,grav=3){const T=K.T,m=new T.Mesh(new T.BoxGeometry(.035,.035,1),K.BM(col,.95));m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;m.castShadow=false;m.position.copy(p);const tmp=new T.Vector3();
 K.add(m,(e,dt)=>{dt=dt||.016;v.y-=grav*dt;v.multiplyScalar(Math.exp(-2.5*dt));m.position.addScaledVector(v,dt);tmp.copy(m.position).add(v);m.lookAt(tmp);const k=1-e.t/life;m.scale.set(1,1,Math.max(.01,len*(.3+v.length()*.25)*k));m.material.opacity=.95*k;return e.t<life});return m}
// ---------- chargeIn: energy drawn in from all round toward fn() over dur ----------
function chargeIn(K,fn,col,dur,o={}){const T=K.T,n=few(K,o.n??22),rad=o.r??2.2;
 for(let i=0;i<n;i++)K.at(i/n*dur*.85,()=>{const m=new T.Mesh(new T.BoxGeometry(.04,.04,1),K.BM(i%3?col:o.core??0xffffff,.9));m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;
  const dir=new T.Vector3(Math.random()-.5,Math.random()*.9-.2,Math.random()-.5).normalize(),d0=rad*(.45+Math.random()*.4),life=.26+Math.random()*.14;
  K.add(m,(e)=>{const c=fn();if(!c)return false;const k=clamp01(e.t/life),d=d0*(1-k*k);m.position.copy(c).addScaledVector(dir,d);m.lookAt(c);m.scale.z=Math.max(.02,.08+d*.16);m.material.opacity=.9*Math.sin(k*Math.PI*.95+.1);return k<1})});
 // a ring of light tightening on the point, twice
 for(const d of [0,dur*.5])K.at(d,()=>{const s=sprite(K,col,1,.0);K.add(s,(e)=>{const c=fn();if(!c)return false;const k=clamp01(e.t/(dur*.5));s.position.copy(c);s.scale.setScalar(lerp(rad*1.6,.3,ease(k)));s.material.opacity=.35*Math.sin(k*Math.PI);return k<1})});
 if(o.ground!==false&&o.feet){const f=o.feet;for(let i=0;i<few(K,3);i++)K.at(dur*(.15+i*.28),()=>{K.dust(f.pos.clone(),few(K,4),.14,o.dustCol||0xb8aa90,1.6)})}}
// ---------- burst: a layered hit ----------
// o: {size (1 = a normal big hit), dir (Vector3 the blow travels; sparks and debris go mostly that way), core, ground
//     (debris + ground wave, default on when near the floor), debrisCol, smoke, lines, hs (hit-stop s), shake}
function burst(K,p,col,o={}){const T=K.T,S=o.size??1,core=o.core??0xffffff,dir=o.dir?o.dir.clone().normalize():null,F=fast(K);
 {// IMPACT-1230: one hit-stop per landing. The move itself usually calls K.impact as it lands; a second one on top stalled
 // queued cards at 1x (tests/stage_cast_order.cjs). Only the shake is added then.
 const st=S3._st&&S3._st(),hs=o.hs??.1*Math.min(1.6,S),sh=(o.shake??2.2)*Math.min(1.8,S);if(st&&st.t-(st.impactAt??-9)<.35)K.impact(0,sh);else K.impact(hs,sh)}
 // 1 hot core pop (very short, the "frame" of the hit)
 {const s=sprite(K,core,.4*S,1);s.position.copy(p);K.add(s,(e)=>{const k=e.t/.16;s.scale.setScalar(S*(.6+k*2.6));s.material.opacity=1-k;return k<1})}
 // 2 fireball shells: three layers growing at different speeds (the outer one slower and dimmer) = depth
 for(const [c,sp,op,life] of [[core,3.2,.8*(o.glow??1),.22],[col,2.4,.65*(o.glow??1),.4],[col,1.5,.35*(o.glow??1),.6]]){const s=sprite(K,c,.3*S,op);s.position.copy(p);K.add(s,(e)=>{const k=clamp01(e.t/life);s.scale.setScalar(S*(.5+ease(k)*sp));s.material.opacity=op*(1-k)*(1-k*.3);return k<1})}
 {const sh=new T.Mesh(new T.SphereGeometry(.5,20,14),energyMat(K,col,core,{wave:.18,rim:1.3,flow:.5}));sh.position.copy(p);K.add(sh,(e)=>{const k=clamp01(e.t/.3);sh.material.uniforms.uT.value=e.t;sh.scale.setScalar(S*(.4+ease(k)*1.5));sh.material.uniforms.uOp.value=.9*(1-k);return k<1})}
 // 3 two shock rings facing the camera: a thin fast one and a wider slow one
 shock(K,p,core,3.6*S,.25,.8);K.at(.04,()=>shock(K,p,col,5.5*S,.5,.45));
 // 4 radial impact lines
 if(o.lines!==false)speedLines(K,p,o.lineCol??core,Math.min(S,1.3));
 // 5 sparks thrown out, most of them along the blow
 for(let i=0;i<few(K,Math.round(18*Math.min(1.6,S)));i++){const v=new T.Vector3(Math.random()-.5,Math.random()*.8-.1,Math.random()-.5).normalize();if(dir&&Math.random()<.7)v.lerp(dir,.65).normalize();v.multiplyScalar((4+Math.random()*6)*Math.sqrt(S));spark(K,p.clone(),v,Math.random()<.5?core:col,.35+Math.random()*.3,.22)}
 // 6 on the ground: a wave of dust along the floor, rock debris thrown and bouncing, a crater
 const low=o.ground??(p.y<1.8);if(low){const g=p.clone().setY(.05);K.flatRing(g.clone().setY(.16),o.groundCol??0xd8ccb4,3.4*S,.45,.55);K.dust(g,few(K,Math.round(8*S)),.15*Math.sqrt(S),o.dustCol||0xbcae94,1.4*S);
  if(o.debris!==false)debris(K,g,few(K,Math.round(6*Math.min(1.8,S))),o.debrisCol??0x6e6252,S,dir);if(o.crater!==false)K.scorch(g,.55*S,0x1e1812,.55,5)}
 // 7 smoke left hanging after the light is gone (slow, rising, normal blending = it has body)
 if(o.smoke!==false)for(let i=0;i<few(K,5);i++)K.at(.06+i*.03,()=>{const s=sprite(K,o.smokeCol??0x6a6470,.6,.0,false,puffTex(T));const off=new T.Vector3((Math.random()-.5)*.9,Math.random()*.4,(Math.random()-.5)*.9).multiplyScalar(S);s.position.copy(p).add(off);const life=.9+Math.random()*.5;
  K.add(s,(e)=>{const k=clamp01(e.t/life);s.position.y+=.012;s.scale.setScalar(S*(.8+k*1.6));s.material.opacity=.5*Math.sin(Math.min(1,k*3)*Math.PI*.5)*(1-k);s.material.rotation=e.t*.4;return k<1})});
 if(o.lamp!==0)K.lamp(o.lampCol??col,(e)=>e.t<.45&&[p,e.t<.05?1:1-(e.t-.05)/.4],(o.lamp??1)*2.6*Math.min(1.4,S))}
// a thin shock ring facing the camera, additive, getting thinner as it spreads
// TUNE-1230: the 12-23 anime pass (fxkit.js) already draws its own impact shapes; camera-facing rings and radial starburst
// lines on top read as the same white starburst on every move (the owner dislikes those), so both are off. Kept as no-ops so calls stay valid.
const NOSHAPES=false; // REEL30: shapes on, as in the reel the owner approved
function shock(K,p,c,r1,dur,o=.7){if(NOSHAPES)return null;const T=K.T;const m=new T.Mesh(new T.RingGeometry(.9,1,40),K.BM(c,o));m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;m.position.copy(p);
 K.add(m,(e)=>{const k=e.t/dur;m.quaternion.copy(K.s.cam.quaternion);m.scale.setScalar(.2+ease(k)*r1);m.material.opacity=o*(1-k);return k<1});return m}
// rock chunks (kept out of the fighters' bodies, never through a leg or chest): opaque, tumbling, falling under gravity, one bounce, then sink away
function debris(K,p,n,col,S=1,dir=null){const T=K.T;for(let i=0;i<n;i++){const sz=(.05+Math.random()*.08)*Math.sqrt(S),m=new T.Mesh(new T.DodecahedronGeometry(sz,0),K.M(i%3?col:new T.Color(col).multiplyScalar(.7).getHex()));m.castShadow=true;
 m.position.copy(p).add(new T.Vector3((Math.random()-.5)*.6,.05,(Math.random()-.5)*.6));const v=new T.Vector3(Math.random()-.5,0,Math.random()-.5).normalize();if(dir)v.lerp(new T.Vector3(dir.x,0,dir.z),.5).normalize();v.multiplyScalar((1.5+Math.random()*3)*Math.sqrt(S));v.y=3+Math.random()*4*Math.sqrt(S);
 const spin=new T.Vector3(Math.random()*12,Math.random()*12,Math.random()*12);let b=0;
 K.add(m,(e,dt)=>{dt=dt||.016;v.y-=14*dt;m.position.addScaledVector(v,dt);for(const k in K.s.f){const f=K.s.f[k];if(!f||!f.o||!f.o.visible)continue;const dx=m.position.x-f.pos.x,dz=m.position.z-f.pos.z,r=Math.hypot(dx,dz),R=.32*(f.h||1.8)/1.8;if(r<R&&m.position.y<(f.h||1.8)){const ux=r>1e-4?dx/r:1,uz=r>1e-4?dz/r:0;m.position.x=f.pos.x+ux*R;m.position.z=f.pos.z+uz*R;const vn=v.x*ux+v.z*uz;if(vn<0){v.x-=2*vn*ux;v.z-=2*vn*uz}}}m.rotation.x+=spin.x*dt;m.rotation.y+=spin.y*dt;if(m.position.y<sz){m.position.y=sz;if(b++<1){v.y*=-.35;v.x*=.5;v.z*=.5;spin.multiplyScalar(.5)}else{v.set(0,0,0);spin.set(0,0,0)}}
  if(e.t>.9)m.position.y-=dt*.35;return e.t<1.5})}}
// radial impact lines: thin white wedges flung out from the point, facing the camera
function speedLines(K,p,col=0xffffff,S=1,n=14){if(NOSHAPES)return null;const T=K.T,g=K.group();n=few(K,n);for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.3,len=(.8+Math.random()*.9)*S;const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,-.025*S,0, 0,.025*S,0, len,0,0],3));
 const m=new T.Mesh(geo,K.BM(col,.85));m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;m.material.side=T.DoubleSide;m.rotation.z=a;m.userData.r0=.25*S+Math.random()*.3*S;g.add(m)}
 g.position.copy(p);K.add(g,(e)=>{g.quaternion.copy(K.s.cam.quaternion);const k=clamp01(e.t/.22);g.children.forEach(m=>{const r=m.userData.r0+ease(k)*1.2*S;m.position.set(Math.cos(m.rotation.z)*r,Math.sin(m.rotation.z)*r,0);m.scale.x=1-k*.6;m.material.opacity=.85*(1-k)});return k<1});return g}
// ---------- bolt: jagged lightning from a() to b() (functions or vectors) ----------
// o: {dur, w (thickness), branches, jag (sideways jitter as a fraction of length), every (s between re-forks)}
function bolt(K,a,b,col,o={}){const T=K.T,dur=o.dur??.4,w=o.w??.05,jag=o.jag??.12,every=o.every??.05,core=o.core??0xffffff;const g=K.group();const at=x=>typeof x==='function'?x():x;
 const mk=(pts,ww,c,op,add=true)=>{const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',0),pts.length*2,ww,5,false);const m=new T.Mesh(geo,K.BM(c,op));if(add)m.material.blending=T.AdditiveBlending;m.material.depthWrite=false;m.castShadow=false;return m};
 const zig=(A,B,n)=>{const d=B.clone().sub(A),L=d.length(),side=new T.Vector3(0,1,0).cross(d).normalize();if(side.lengthSq()<.1)side.set(1,0,0);const up=d.clone().cross(side).normalize();const P=[A.clone()];
  for(let i=1;i<n;i++){const k=i/n,amp=L*jag*Math.sin(k*Math.PI);P.push(A.clone().lerp(B,k).addScaledVector(side,(Math.random()-.5)*2*amp).addScaledVector(up,(Math.random()-.5)*2*amp))}P.push(B.clone());return P};
 const build=()=>{for(const c of [...g.children]){g.remove(c);c.geometry.dispose();c.material.dispose()}const A=at(a),B=at(b);if(!A||!B)return;const n=Math.max(6,Math.round(A.distanceTo(B)/.25));const P=zig(A,B,n);
  g.add(mk(P,w*3.2,col,.28),mk(P,w*1.4,col,.8),mk(P,w*.55,core,1));
  for(let i=0;i<(o.branches??3);i++){const s=P[1+Math.floor(Math.random()*(P.length-3))],d=B.clone().sub(A).normalize().add(new T.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.6)).normalize(),L=A.distanceTo(B)*(.15+Math.random()*.2);
   const Q=zig(s,s.clone().addScaledVector(d,L),5);g.add(mk(Q,w*1.6,col,.25),mk(Q,w*.5,core,.85))}};
 let next=0;K.add(g,(e)=>{if(e.t>=next){next=e.t+every;build()}const k=e.t/dur;const fl=k>.7?(1-k)/.3:1;g.children.forEach(m=>{m.material.opacity=Math.min(m.material.opacity,1)*(.7+.3*Math.random())*fl});return k<1});return g}
// ---------- skid: the user is driven back by his own attack ----------
function skid(K,f,dist,dur,o={}){const tw=K.toward(f);f.flags.hold=Math.max(f.flags.hold||0,K.now()+dur+.15);const from=f.pos.clone();let last=0;
 K.add(K.group(),(e)=>{const k=clamp01(e.t/dur),d=dist*(1-Math.pow(1-k,3));f.pos.z=from.z-tw*d;f.vel.x=f.vel.z=0;if(e.t-last>.07&&k<.9){last=e.t;for(const s of [-.12,.12])K.dust(f.pos.clone().add(K.V(s,0,tw*.15)),1,.1,o.dustCol||0xbcae94,.2)}return k<1})}
// a stomp: the ground under a foot cracks a little, a dust ring kicks out (setting a stance before a big release)
function stomp(K,f,S=1,col=0xbcae94){const p=f.pos.clone().setY(.05);K.flatRing(p.clone().setY(.16),0xe0d6c0,1.8*S,.35,.55);K.dust(p,few(K,6),.16,col,.9*S);K.impact(.03,.8*S)}
// wrap(id, extra): keep a move exactly as it is (its poses, timing and hit) and lay extra effect layers over it.
// extra(K,me,foe,o,ret) schedules its own pieces with K.at from the move's start, like the move itself.
// AUDIT-1230: moves where the 12-23 live version already looks better than it does with these extras on top (side-by-side check):
// mugetsu (extras hid the crescent shards), alch_cannon (flash landed above Edward, not at the muzzle), kurohitsugi (no visible gain).
// REEL30-ON (12-30): only the reel moves that still look the way the owner approved them on today's live game are switched on.
// Kamehameha and Spirit Bomb stay live: their reel versions slow the card queue at 1x (tests/stage_cast_order.cjs).
// The other 19 either look different on top of the 12-23 picture look (they wait for the owner) or add nothing over live.
const REEL30_ON=new Set(['dragon_fist','dio_roadroller','fuga','kamish','rasengan','rasenshuriken','spikes','thunder_spear','zoltraak']);S3.oomfOn=REEL30_ON;
const SKIP={has:id=>!REEL30_ON.has(id)};
function wrap(id,extra){const MV=S3.moves,orig=MV[id];if(!orig||orig.__oomf||SKIP.has(id))return;MV[id]=function(K,me,foe,o){const o0=me.o;softScorch(K);const pre=new Set(K.s&&K.s.fxRoot?K.s.fxRoot.children:[]);const r=orig.apply(this,arguments);const added=()=>K.s.fxRoot.children.filter(c=>!pre.has(c));try{extra(K,me,foe,o||{},r,()=>me.o===o0,added)}catch(e){console.warn('oomf',id,e)}return r};MV[id].__oomf=1}
// a dark smoke/energy cloud (normal blending: it has body and darkens what is behind it)
function dark(K,p,col,size,life=.6,rise=.4){const s=sprite(K,col,size*.5,0,false,puffTex(K.T));s.position.copy(p);K.add(s,(e,dt)=>{const k=clamp01(e.t/life);s.position.y+=rise*(dt||.016);s.scale.setScalar(size*(.5+k));s.material.opacity=.85*Math.sin(Math.min(1,k*4)*Math.PI*.5)*(1-k);return k<1});return s}
// ---------- fire ----------
// a billowing fireball: one lumpy sphere whose surface boils with 3D noise; colour comes from a heat value (hot where it
// faces the camera and where the noise is high, cooling with age), so it reads as rolling flame with a soft, torn edge
// instead of stacked flat-coloured shells. Normal blending: it occludes like real fire and never washes out to white.
const NZ=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n3(p)*.55+n3(p*2.1)*.3+n3(p*4.3)*.15;}`;
const FVS=`uniform float uT,uAmp,uSeed;varying vec3 vN;varying float vNz;${NZ}void main(){vec3 q=position*1.6+vec3(0,-uT*2.2,0)+uSeed;float n=fbm(q);vNz=n;vec3 p=position*(1.+(n-.5)*uAmp*2.);
 vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const FFS=`uniform float uT,uAge,uOp,uSeed;uniform vec3 uHot,uMid,uLow,uChar;varying vec3 vN;varying float vNz;void main(){float f=abs(vN.z);
 float heat=f*.85+(vNz-.5)*1.1-uAge*.9+.15;vec3 c=heat>.75?mix(uMid,uHot,clamp((heat-.75)/.35,0.,1.)):heat>.4?mix(uLow,uMid,(heat-.4)/.35):mix(uChar,uLow,clamp(heat/.4,0.,1.));
 float e0=uAge*.75;float a=smoothstep(e0,e0+.4,f+(vNz-.5)*.9)*uOp;gl_FragColor=vec4(c,a);}`;
function fireMat(K,o={}){const T=K.T,m=new T.ShaderMaterial({uniforms:{uT:{value:0},uAge:{value:0},uOp:{value:o.op??1},uAmp:{value:o.amp??.28},uSeed:{value:Math.random()*40},
  uHot:{value:new T.Color(o.hot??0xfff2b0)},uMid:{value:new T.Color(o.mid??0xff8a1a)},uLow:{value:new T.Color(o.low??0xc8260a)},uChar:{value:new T.Color(o.char??0x3a0e06)}},
  vertexShader:FVS,fragmentShader:FFS,transparent:true,depthWrite:false});m.userData.own=true;return m}
let FGEO=null;
function fireBall(K,r,o={}){const T=K.T;if(!FGEO)FGEO=new T.IcosahedronGeometry(1,4);const m=new T.Mesh(FGEO,fireMat(K,o));m.castShadow=false;m.scale.setScalar(r);
 m.tick=(t,age,op)=>{const u=m.material.uniforms;u.uT.value=t;u.uAge.value=age;if(op!=null)u.uOp.value=op};return m}
const GVS=`uniform float uT;varying vec3 vN;varying vec3 vP;void main(){vP=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const GFS=`uniform vec3 uC,uL;uniform float uT,uOp;varying vec3 vN;varying vec3 vP;void main(){float r=1.-abs(vN.z);float st=.5+.5*sin(vP.z*9.+vP.y*4.-uT*14.);
 vec3 c=mix(uC,uL,clamp(pow(r,1.6)+st*.25,0.,1.));gl_FragColor=vec4(c,uOp*(.18+.82*pow(r,1.4))*(.8+.2*st));}`;
function ghostMat(K,col,lit,op=.9){const T=K.T,m=new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(col)},uL:{value:new T.Color(lit)},uT:{value:0},uOp:{value:op}},vertexShader:GVS,fragmentShader:GFS,transparent:true,depthWrite:false,blending:T.AdditiveBlending});m.userData.own=true;return m}
function smoothDragon(K,dh,col=0x7a48ff,lit=0xe8dcff,o={}){const T=K.T,mats=[];const M=(o=.9)=>{const m=ghostMat(K,col,lit,o);mats.push(m);return m};
 const SPH=new T.SphereGeometry(1,20,14),CON=new T.ConeGeometry(1,1,12);CON.translate(0,.5,0);
 const blob=(par,x,y,z,sx,sy,sz,rx=0,op)=>{const m=new T.Mesh(SPH,M(op));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.x=rx;par.add(m);return m};
 const cone=(par,x,y,z,r,h,rx,ry=0,rz=0,op)=>{const m=new T.Mesh(CON,M(op));m.position.set(x,y,z);m.scale.set(r,h,r);m.rotation.set(rx,ry,rz);par.add(m);return m};
 const tubeAlong=(par,pts,r,op)=>{const c=new T.CatmullRomCurve3(pts.map(q=>K.V(...q)));const m=new T.Mesh(new T.TubeGeometry(c,40,r,12,false),M(op));par.add(m);return c};
 for(const c of dh.children.slice())if(c!==dh.jaw)dh.remove(c);const oj=dh.jaw;if(oj)dh.remove(oj);
 // skull, snout, brows, eyes, nostrils
 blob(dh,0,0,0,.4,.32,.42);blob(dh,0,-.03,.62,.27,.2,.55,.06);blob(dh,0,-.05,1.05,.19,.14,.3,.12);
 for(const sd of [-1,1]){blob(dh,sd*.22,.2,.32,.12,.07,.28,-.25);const ey=new T.Mesh(SPH,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));ey.position.set(sd*.24,.12,.48);ey.scale.set(.07,.025,.06);dh.add(ey);
  blob(dh,sd*.08,.04,1.3,.04,.03,.04,0,1);
  // the great horns sweep back from the crown and curl up; a smaller pair from the cheeks
  tubeAlong(dh,[[sd*.2,.25,-.1],[sd*.32,.45,-.45],[sd*.38,.62,-.9],[sd*.32,.85,-1.25]],.075);cone(dh,sd*.32,.85,-1.25,.075,.35,-.35,0,0);
  tubeAlong(dh,[[sd*.33,-.05,-.05],[sd*.5,0,-.35],[sd*.56,.08,-.65]],.045);
  // fangs down from the upper jaw
  for(let i=0;i<4;i++)cone(dh,sd*.17,-.15,.45+i*.2,.035,.16,Math.PI,0,0,1)}
 // a crest of spines down the back of the head, and the neck rising from behind him
 for(let i=0;i<5;i++)cone(dh,0,.3-i*.06,-.2-i*.25,.06,.22-i*.02,-.9);
 if(o.neck!==false){const nk=tubeAlong(dh,[[0,-.15,-.35],[0,-.55,-1.0],[0,-1.3,-1.35],[0,-2.1,-1.1],[0,-2.6,-.5]],.3,.7);
 for(let i=1;i<8;i++){const q=nk.getPoint(i/8),tg=nk.getTangent(i/8);const c=cone(dh,0,q.y+.25,q.z,.06,.25,0);c.quaternion.setFromUnitVectors(K.V(0,1,0),K.V(0,tg.z,-tg.y).normalize().negate())}}
 // the lower jaw on the same hinge, its own fangs
 const jaw=K.group();jaw.position.set(0,-.24,.1);dh.add(jaw);blob(jaw,0,-.04,.5,.22,.08,.55,.04);for(const sd of [-1,1])for(let i=0;i<4;i++)cone(jaw,sd*.15,.02,.3+i*.2,.03,.14,0,0,0,1);
 if(oj)jaw.rotation.copy(oj.rotation);dh.jaw=jaw;
 const hal=sprite(K,col,o.halo??3.2,o.haloOp??.35);hal.position.set(0,-.2,-.2);dh.add(hal);
 dh.traverse(m=>{if(m.isMesh)m.castShadow=false});return t=>{for(const m of mats)m.uniforms.uT.value=t}}
// the owner 12-21 ("as well as the shadows"): K.scorch's decal is a hard-edged dark disc. Give every scorch a soft, ragged
// edge (an alpha map: solid in the middle, fading out through blotches), so burns read as burnt ground, not a dark oval.
let SCT=null;function scorchTex(T){if(SCT)return SCT;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 x.fillStyle='#000';x.fillRect(0,0,128,128);const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#fff');g.addColorStop(.4,'#ccc');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,128,128);
 for(let i=0;i<70;i++){const a=Math.random()*6.283,r=26+Math.random()*36,s=3+Math.random()*9;x.fillStyle='rgba(0,0,0,'+(.3+Math.random()*.6)+')';x.beginPath();x.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,s,0,6.283);x.fill()}
 SCT=new T.CanvasTexture(c);return SCT}
function softScorch(K){if(K.__softScorch||!K.scorch)return;K.__softScorch=1;const old=K.scorch;K.scorch=(...a)=>{const m=old(...a);if(m&&m.material){m.material.alphaMap=scorchTex(K.T);m.material.transparent=true;m.material.depthWrite=false;m.material.needsUpdate=true;if(m.geometry&&m.geometry.parameters&&m.geometry.parameters.segments<24){const r=m.geometry.parameters.radius;m.geometry.dispose();m.geometry=new K.T.CircleGeometry(r,32)}}return m}}
S3.oomf={smoothDragon,ghostMat,softScorch,fireMat,fireBall,wrap,dark,puffTex,shock,glowTex,sprite,orb,energyMat,haloMat,flowBeam,spark,chargeIn,burst,debris,speedLines,bolt,skid,stomp,few};
})();
