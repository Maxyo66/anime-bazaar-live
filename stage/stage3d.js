// Pixel diorama fight stage (the owner 2026-12-09, "Restyle battles as pixel dioramas" thread).
// Style from x.com/awwbhi2/status/2114406293700321696: a real 3D scene of simple blocks, drawn tiny and blown up with sharp
// pixels; fixed camera 45 deg around, 30 deg down; one low sun with long shadows; real gravity in metres; big hits freeze
// for a few frames. the owner picked: Stage strip layout, Finer pixels, damage numbers on (player can switch them off), and
// transformations (first use swaps the model, later uses = power flare).
// Rules kept: photosensitivity-safe (no full-screen flashes, small shake, translucent glows only), no Japanese text,
// every card its own move (no recolours), figures and moves match the anime.
// Needs window.THREE (vendor/three.min.js, three r149). Figures live in stage/figures.js, moves in stage/moves.js.
(function(){
'use strict';
const S3={figs:{},moves:{},grounds:{},fighterFor:{},version:1};window.STAGE3D=S3;
// READ-1217 (the owner 12-17: card effects too small to see at fight size): S3.READ[id]=k draws every effect object a card's
// move makes (props, projectiles, sparks, rings; anything added with K.add while the move or its timers run, never a summoned figure) k times
// bigger about its own centre. Moves keep their own code and motion; the scale is re-applied after each update.
S3.READ={kunai:1.8,shooting_star:1.6,misaka_10032:1.6};
let st=null;
const TOON=[80,150,215];
const PBUD=150;
S3.has=fig=>!!S3.figs[fig];
S3.active=()=>!!st;
// ---------- mount / unmount ----------
S3.mount=function(el,cfg){
 S3.unmount();try{tagFigs()}catch(e){}const T=window.THREE;if(!T)return false;
 const cv=document.createElement('canvas');cv.className=cfg.smooth?'s3-cv s3-smooth':'s3-cv';cv.setAttribute('aria-hidden','true');el.appendChild(cv);
 const pops=document.createElement('div');pops.className='s3-pops';el.appendChild(pops);
 let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'low-power'});R.debug.checkShaderErrors=false}catch(e){cv.remove();pops.remove();return false}
 R.shadowMap.enabled=true;R.shadowMap.type=cfg.smooth?T.PCFSoftShadowMap:T.BasicShadowMap;R.setPixelRatio(1);
 const scene=new T.Scene();
 const grad=new T.DataTexture(new Uint8Array(TOON),3,1,T.RedFormat);grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true;
 const LU={abT:{value:0},abCloud:{value:0},abCS:{value:.11},abSoft:{value:cfg.smooth?.05:0},abCO:{value:new T.Vector2(3.1,7.7)},abSunXZ:{value:new T.Vector2()},abRimDir:{value:new T.Vector2(-.7,.7)},abRimCol:{value:new T.Color(0,0,0)},abWind:{value:new T.Vector2()},
  // LOOK2-1214: fighters' feet (grass bends away), practical lights from the arena's own lamps and fires, ground-contact
  // shade on props, leaf backlight
  abFP:{value:[new T.Vector4(0,0,0,0),new T.Vector4(0,0,0,0)]},abPL:{value:[new T.Vector4(0,-99,0,1),new T.Vector4(0,-99,0,1)]},abPC:{value:[new T.Color(0,0,0),new T.Color(0,0,0)]},abAO:{value:0},abBack:{value:0},
  // LOOK3-1217: window light on indoor floors (gobo), sky/moon fill on fighters
  abGobo:{value:new T.Vector4(0,1,0,0)},abGoboB:{value:new T.Vector4(0,0,1,1)},abGoboC:{value:new T.Color(0,0,0)},abFillC:{value:new T.Color(0,0,0)},abFillD:{value:new T.Vector3(0,1,0)}};
 const mats={},mkT=(c,v)=>{const m=new T.MeshToonMaterial({color:c,gradientMap:grad});m.userData.abKey=c;return lookMat({LU},m,v)},mat=c=>mats[c]||(mats[c]=mkT(c)),matV=(c,v)=>mats[v+':'+c]||(mats[v+':'+c]=mkT(c,v));
 const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100);
 const camBase=new T.Vector3(),camRight=new T.Vector3(),camUp=new T.Vector3();
 const sun=new T.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(cfg.smooth?4096:1024,cfg.smooth?4096:1024);sun.shadow.bias=-.002;sun.shadow.normalBias=.09;Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:60});
 const hemi=new T.HemisphereLight(0xffffff,0x444444,.5);scene.add(sun,sun.target,hemi);
 // two coloured lights kept in the scene from the start (intensity 0) so energy moves can light up the stage around them
 // without adding lights mid-fight (that would recompile every shader and hitch)
 const lamps=[0,1].map(()=>{const l=new T.PointLight(0xffffff,0,7,1.4);scene.add(l);return {l,until:0}});
 const world=new T.Group(),fxRoot=new T.Group(),decals=new T.Group();scene.add(world,decals,fxRoot);
 st={T,el,cv,pops,R,scene,cam,camBase,camRight,camUp,sun,hemi,lamps,world,fxRoot,decals,mat,matV,mats,grad,cfg,LU,
  t:0,timers:[],FX:[],POPS:[],AMB:[],stop:0,shake:0,run:true,raf:0,last:performance.now(),unit:.02,rm:!!cfg.reducedMotion,fine:cfg.fine!==false,smooth:!!cfg.smooth,flags:{}};
 const K=st.K=makeK(st);
 st.groundId=S3.grounds[cfg.ground]?cfg.ground:"market";(S3.grounds[cfg.ground]||S3.grounds.market)(K);
 world.updateMatrixWorld(true);world.traverse(o=>{o.matrixAutoUpdate=false});world.matrixWorldAutoUpdate=false; // static scenery: no per-frame matrix work
 try{st.unfought=0;let mv=null;for(let i=0;i<8;i++){mv=unfight(st,mv);if(!mv)break}}catch(e){console.warn('stage unfight',e)}
 st.f={a:makeFighter(K,'a',cfg.a),b:makeFighter(K,'b',cfg.b)};
 try{lookSetup(st);rimSweep(st);lookAim(st)}catch(e){console.warn('stage look',e)}
 try{warmUp(st)}catch(e){console.warn('stage warm-up',e)}
 // a true giant on the stage (UMA Autumn...): the camera pulls back so its whole body fits, keeping real proportions
 st.gz=Math.max(1,...['a','b'].map(k=>{const d=st.f[k].def;return d&&d.top?1:((d&&d.height)||1.8)/5.6}));
 // a Titan standing at the far side reaches higher up the picture than one at the near side: widen and raise the view
 // just enough that its head (def.top) and the feet of the fighter in front of it are both inside the frame
 if(['a','b'].some(k=>st.f[k].def&&st.f[k].def.top)){const up=(f,y)=>.866*y-.354*f.home.z,F=[st.f.a,st.f.b],hi=Math.max(...F.map(f=>.866*((f.def&&f.def.top)||(f.h||1.8)*1.1)-.354*Math.min(f.home.z,f.def&&f.def.top?-1:9)))+.3,lo=Math.min(...F.map(f=>up(f,0)))-.4;st.gz=Math.max(st.gz,(hi-lo)/6.1);st.cyUp=Math.max(0,(hi+lo)/2-S3.CAMY*st.gz)}
 if(st.gz>1)size();
 // set dressing for each fighter's finisher (a wall to be smashed through, a tree, a pillar...): it stands on the stage
 // from the start of the fight, so nothing pops into being when the finisher runs (stage/finishers.js S3.finSet)
 if(S3.finSet)for(const k of ['a','b']){const me=st.f[k],foe=st.f[k==='a'?'b':'a'];const fs=S3.finSet[me.fig]||S3.finSet[String(me.fig).split('_')[0]];if(fs)try{me.finProp=fs(K,me,foe)}catch(e){console.warn('stage finSet',e)}}
 aimCam(st);dragCam(st);
 st.ro=new ResizeObserver(()=>size());st.ro.observe(el);size();
 st.io=new IntersectionObserver(es=>{st&&(st.vis=es[0].isIntersecting,wake())});st.io.observe(el);st.vis=true;
 st.onVis=()=>wake();document.addEventListener('visibilitychange',st.onVis);
 st.raf=requestAnimationFrame(frame);return true;
};
// ---------- camera: players can drag the stage to turn it (left/right = around, up/down = higher/lower);
// double-click puts it back. The angle is remembered between fights.
const VIEW0={yaw:Math.PI/4,pitch:Math.PI/6};
S3.view=(()=>{try{const v=JSON.parse(localStorage.getItem('ab_s3view')||'null');if(v&&isFinite(v.yaw)&&isFinite(v.pitch))return v}catch(e){}return {...VIEW0}})();
// shadow speckle ("acne"): rounded shapes (cylinders, cones, lathes, faceted balls) shade themselves in stripes and dots
// where the low sun grazes them. They still CAST shadows, but never receive them; boxes and the floor keep both.
const CURVED={CylinderGeometry:1,ConeGeometry:1,LatheGeometry:1,SphereGeometry:1,IcosahedronGeometry:1,DodecahedronGeometry:1,OctahedronGeometry:1,TubeGeometry:1,TorusGeometry:1,CapsuleGeometry:1};
// thin floor pieces (tiles, planks, cracks, decals) cast a one-pixel shadow line round their edges that the shadow map
// breaks into dotted dashes: anything flat lying on the ground casts no shadow
let _av=null,_inv=null;
function noAcne(scene){scene.traverse(m=>{if(!m.isMesh||m.userData.acne)return;m.userData.acne=1;const g=m.geometry;if(!g)return;if(m.receiveShadow&&(CURVED[g.type]||g.userData&&g.userData.curved))m.receiveShadow=false;
 // see-through effects (glows, domes, smoke, wind rings) never cast shadows: at this shadow-map resolution a pale
 // translucent shape throws a hard dotted shadow over whatever is under it (Naruto's jacket under the Rasenshuriken)
 // characters never take shadows on their own bodies: their limbs' shadows on the small box faces alias into dot
 // patterns (the owner 12-11, Naruto's jacket); anything parented under a fighter counts, props and forms included
 if(m.receiveShadow){let q=m.parent,n=0;while(q&&n<8){if(q.userData&&q.userData.fighter){m.receiveShadow=false;break}q=q.parent;n++}}
 {const ms=[].concat(m.material||[]);if(ms.length&&ms.every(x=>x&&x.transparent&&x.opacity<.99))m.castShadow=false}
 if(m.castShadow&&!m.isInstancedMesh){const p=g.parameters,v=_av||(_av=new THREE.Vector3());if(g.type==='BoxGeometry'&&p){m.getWorldScale(v);const h=p.height*v.y;m.getWorldPosition(v);if(h<.07&&v.y<.2){m.castShadow=false;
  // and their one-pixel side faces alias into dotted outlines at this resolution: draw only the top face
  if(h<.045&&!Array.isArray(m.material)&&!m.userData.figPart){const inv=_inv||(_inv=new THREE.MeshBasicMaterial({visible:false}));m.material=[inv,inv,m.material,inv,inv,inv]}}}else if(g.type==='PlaneGeometry'||g.type==='CircleGeometry'||g.type==='RingGeometry')m.castShadow=false}})}
function aimCam(s){const v=S3.view,Y=v.yaw,P=v.pitch,CD=30;s.camBase.set(CD*Math.cos(P)*Math.sin(Y),CD*Math.sin(P),CD*Math.cos(P)*Math.cos(Y));s.cam.position.copy(s.camBase);s.cam.lookAt(0,0,0);
 s.camRight.set(Math.cos(Y),0,-Math.sin(Y));s.camUp.set(0,1,0).applyQuaternion(s.cam.quaternion);s.dirty=1;if(s.LU)lookAim(s)}
function dragCam(s){const cv=s.cv;cv.style.cursor='grab';cv.style.touchAction='pan-y';let d=null;
 const save=()=>{try{localStorage.setItem('ab_s3view',JSON.stringify(S3.view))}catch(e){}};
 cv.addEventListener('pointerdown',e=>{if(e.button!==0||s.finLock)return;d={x:e.clientX,y:e.clientY,id:e.pointerId,touch:e.pointerType==='touch'};try{cv.setPointerCapture(e.pointerId)}catch(_){}cv.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id||st!==s||s.finLock)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;d.x=e.clientX;d.y=e.clientY;const v=S3.view;
  v.yaw=Math.max(VIEW0.yaw-1.35,Math.min(VIEW0.yaw+1.35,v.yaw-dx*.008));if(!d.touch)v.pitch=Math.max(.3,Math.min(1.15,v.pitch+dy*.006));aimCam(s)});
 const end=e=>{if(!d||e.pointerId!==d.id)return;d=null;cv.style.cursor='grab';save()};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
 cv.addEventListener('dblclick',()=>{if(st!==s||s.finLock)return;Object.assign(S3.view,VIEW0);aimCam(s);save()})}
S3.aimCam=()=>{if(st)aimCam(st)};S3.sizeCam=()=>{if(st)size()};S3.VIEW0=VIEW0;
S3.resetView=()=>{Object.assign(S3.view,VIEW0);try{localStorage.removeItem('ab_s3view')}catch(e){}if(st)aimCam(st)};
S3.unmount=function(){if(!st)return;const s=st;st=null;if(S3.touchUndo)S3.touchUndo();if(S3.clipUndo)S3.clipUndo();cancelAnimationFrame(s.raf);s.ro.disconnect();s.io.disconnect();document.removeEventListener('visibilitychange',s.onVis);
 s.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const ML=Array.isArray(o.material)?o.material:[o.material];for(const q of ML)if(!Object.values(s.mats).includes(q))q.dispose()}});
 for(const m of Object.values(s.mats))m.dispose();for(const m of s.warm||[])m.dispose();s.grad.dispose();if(s.post){s.post.rt.dispose();s.post.q.geometry.dispose();s.post.q.material.dispose()}s.R.dispose();s.cv.remove();s.pops.remove()};
function wake(){if(!st)return;const want=st.vis&&!document.hidden;if(want&&!st.run){st.run=true;st.last=performance.now();st.raf=requestAnimationFrame(frame)}else if(!want)st.run=false}
// SMOOTH-1218 (the owner 12-18: "i thought these models were 3d" ... "no pixels"): cfg.smooth draws the stage at full resolution,
// up to 2x supersampled for clean edges, instead of ~180 pixels tall blown up. s.unit stays the OLD stage pixel either way,
// so camera shake and everything else tuned in stage pixels keeps its size on screen. The frame governor lowers the
// supersampling on slow devices (qualSet). Settings > "Pixel look" brings the old picture back.
function smoothScale(W,H){const lvl=st.q?st.q.lvl:0;return lvl>2?Math.min(1,Math.sqrt(1.1e5/(W*H))):Math.max(1,Math.min([2,1.25,1][lvl]||1,Math.sqrt(3.7e6/(W*H))))}
function size(){if(!st)return;const W=st.el.clientWidth,H=st.el.clientHeight;if(!W||!H)return;const target=st.fine?(H>420?180:150):100;
 const f0=Math.max(1,Math.round(H/target)),f=st.smooth?1/smoothScale(W,H):f0,fw=Math.ceil(W/f),fh=Math.ceil(H/f),k=st.smooth?Math.max(1,fh/480):1;st.R.setSize(fw,fh,false);if(st.post){st.post.rt.setSize(fw,fh);st.post.q.material.uniforms.tx.value.set(k/fw,k/fh)}
 const gz=st.gz||1;let hh=3.05;const asp=fw/fh;if(hh*asp<4.6)hh=4.6/asp;hh*=gz;
 // the view's height offset moves in whole stage pixels from the original 1.95, so every figure keeps its old pixel grid
 // alignment (a part-pixel shift changes which fine parts land on a pixel: tests/stage_speckle.cjs)
 const c=st.cam,un=2*hh/Math.ceil(H/f0),oy=1.95*gz-Math.round((1.95-S3.CAMY)*gz/un)*un+Math.round((st.cyUp||0)/un)*un;c.left=-hh*asp;c.right=hh*asp;c.top=hh+oy;c.bottom=-hh+oy;c.updateProjectionMatrix();st.unit=un;st.W=W;st.H=H}
// ---------- look (LOOK-1213, the owner 12-13: "implement these into the game where possible") ----------
// Cheap lighting and game-feel layer on top of every arena, all in one place:
//  - rim light: fighters get a bright edge on their shadow side, like the light line round anime characters, so they
//    stand out from the background (only fighters: the shader variant is swapped onto their parts),
//  - sky bounce: each arena's floor colour bleeds a little into the light from below (colour bleeding),
//  - contact shadows: a soft dark patch right under each fighter's feet, so nobody looks like they float,
//  - cloud shadows: slow soft shade drifting over outdoor arenas (projected along the sun, so it falls on everything),
//  - god rays: faint light shafts in arenas with a strong light source, breathing very slowly,
//  - colour grade: a small colour curve per arena in one tiny pass over the low-res frame,
//  - foliage wind: leaves and bushes sway a pixel or two,
//  - squash & stretch on landings and hits, and the camera leaning a little toward the target on big moves.
// Rules kept: photosensitivity-safe (nothing flashes: every change here is slow and low-contrast), no shadow speckle
// (nothing here casts or receives shadows), pixel look (no blur, no film grain), and the cost is a few shader lines plus
// one extra draw of a ~320x180 frame. S3.lookOff=true switches the whole layer off (tests, before/after captures).
const LOOK={
 // grade: tint = colour multiplier, sat = saturation, con = contrast, lift = colour added to the shadows
 // cloud = how much the sun dims under a cloud (0 = indoors/night, no clouds); rays = light shafts {c colour, n, o opacity}
 // wind = extra foliage colours that aren't green (Namek's blue Ajisa trees)
 _:{grade:{tint:[1,1,1],sat:1.05,con:1.04,lift:[0,0,0]},cloud:0},
 namek:{grade:{tint:[1.02,1.03,.98],sat:1.08,con:1.04,lift:[.01,.03,.02]},cloud:.32,rays:{c:0xfff4d0,n:4,o:.09},wind:[0x4a7fd8,0x5b8fe6,0x3f6fc4,0x6a9cf0]},
 market:{grade:{tint:[1,.98,1.04],sat:1.06,con:1.05,lift:[.03,.01,.05]},cloud:0},
 acity:{grade:{tint:[1.02,1,.98],sat:1.03,con:1.05,lift:[.01,.01,.02]},cloud:.28},
 beerusplanet:{grade:{tint:[1.02,.98,1.04],sat:1.1,con:1.04,lift:[.03,.01,.05]},cloud:.25,rays:{c:0xffe8ff,n:3,o:.08}},
 cairo:{grade:{tint:[.96,.98,1.06],sat:.98,con:1.06,lift:[.01,.02,.05]},cloud:0,rays:{c:0xc8d8ff,n:3,o:.06}},
 cellgames:{grade:{tint:[1.03,1.01,.97],sat:1.04,con:1.05,lift:[.02,.01,0]},cloud:.3},
 company8:{grade:{tint:[1.02,1,.98],sat:1.05,con:1.04,lift:[.01,.01,.02]},cloud:.3},
 dc1865:{grade:{tint:[.98,.98,1.04],sat:.96,con:1.06,lift:[.02,.02,.04]},cloud:0},
 deika:{grade:{tint:[1,1,1],sat:1,con:1.05,lift:[.01,.01,.02]},cloud:.25},
 eastcity:{grade:{tint:[.98,.99,1.04],sat:.98,con:1.05,lift:[.01,.02,.04]},cloud:0},
 fakekarakura:{grade:{tint:[1.01,1,.99],sat:1.05,con:1.04,lift:[.01,.01,.02]},cloud:.3},
 fatherlair:{grade:{tint:[1,.98,1],sat:.95,con:1.06,lift:[.02,.01,.02]},cloud:0},
 forestcamp:{grade:{tint:[.96,.99,1.06],sat:1,con:1.05,lift:[0,.02,.05]},cloud:0,rays:{c:0xb8d0ff,n:4,o:.07},wind:[]},
 fujikasane:{grade:{tint:[1,.99,1.03],sat:1.04,con:1.05,lift:[.02,.01,.03]},cloud:0,rays:{c:0xd8c8ff,n:4,o:.07}},
 gorteau:{grade:{tint:[1.05,1,.94],sat:1,con:1.05,lift:[.03,.02,0]},cloud:0,water:false,rays:{c:0xffe0b0,n:3,o:.07}},
 granat:{grade:{tint:[1.02,1.01,.98],sat:1.05,con:1.04,lift:[.01,.02,.01]},cloud:.3,rays:{c:0xfff0d0,n:3,o:.08}},
 honnouji:{grade:{tint:[.98,.98,1.05],sat:1.03,con:1.06,lift:[.02,.01,.05]},cloud:0},
 hueco:{grade:{tint:[.96,.98,1.05],sat:.9,con:1.06,lift:[.01,.02,.05]},cloud:0},
 infinity:{grade:{tint:[1.05,.98,.94],sat:1.04,con:1.05,lift:[.04,.01,0]},cloud:0},
 jobcastle:{grade:{tint:[.98,.98,1.05],sat:1,con:1.05,lift:[.01,.01,.04]},cloud:0,rays:{c:0xd0dcff,n:4,o:.08}},
 kaguyaice:{grade:{tint:[.97,1,1.05],sat:1.02,con:1.04,lift:[.01,.03,.05]},cloud:.2,water:false},
 lasnoches:{grade:{tint:[.96,.98,1.05],sat:.9,con:1.07,lift:[.01,.02,.05]},cloud:0},
 mahq:{grade:{tint:[1,.97,1.05],sat:1.02,con:1.06,lift:[.03,.01,.05]},cloud:0},
 malshrine:{grade:{tint:[1.06,.97,.96],sat:1.04,con:1.06,lift:[.07,.02,.02]},cloud:0},
 mshrine:{grade:{tint:[1.01,1.01,1],sat:1.04,con:1.04,lift:[.01,.02,.02]},cloud:.28,rays:{c:0xfff4dc,n:3,o:.07}},
 mugen:{grade:{tint:[1,.98,1.04],sat:1.04,con:1.05,lift:[.02,.02,.05]},cloud:0,rays:{c:0xffd8c0,n:3,o:.07}},
 ngl:{grade:{tint:[1.01,1.03,.97],sat:1.06,con:1.04,lift:[0,.02,.01]},cloud:.32,rays:{c:0xfff0c8,n:4,o:.08}},
 onigashima:{grade:{tint:[1,.97,1.05],sat:1.05,con:1.05,lift:[.03,.01,.06]},cloud:0},
 railyard:{grade:{tint:[1,.99,1.03],sat:1,con:1.05,lift:[.02,.02,.04]},cloud:0},
 rainstreet:{grade:{tint:[.97,.99,1.05],sat:.96,con:1.05,lift:[.01,.02,.05]},cloud:0},
 shibuya:{grade:{tint:[.98,.98,1.05],sat:1,con:1.06,lift:[.02,.01,.05]},cloud:0},
 shifort:{grade:{tint:[.99,1,1.03],sat:1.02,con:1.04,lift:[.01,.02,.03]},cloud:.25,water:false},
 shiganshina:{grade:{tint:[1.03,1.01,.97],sat:1.02,con:1.04,lift:[.02,.01,0]},cloud:.3,rays:{c:0xfff0d8,n:3,o:.07}},
 undercentral:{grade:{tint:[1.04,1,.95],sat:.96,con:1.06,lift:[.03,.02,0]},cloud:0,rays:{c:0xffe8c8,n:3,o:.06}},
 usj:{grade:{tint:[1.01,1,.99],sat:1.05,con:1.04,lift:[.01,.01,.02]},cloud:.3},
 valkfield:{grade:{tint:[1.02,.98,1.04],sat:1.04,con:1.05,lift:[.03,.01,.04]},cloud:.22,rays:{c:0xf0e0ff,n:3,o:.08}},
 wahrwelt:{grade:{tint:[.99,.99,1.04],sat:.96,con:1.05,lift:[.01,.01,.04]},cloud:.2},
 war:{grade:{tint:[1.05,.99,.95],sat:1.05,con:1.05,lift:[.04,.01,.01]},cloud:.25,rays:{c:0xffd8b8,n:4,o:.09}},
 weise:{grade:{tint:[1.02,1.01,.98],sat:1.04,con:1.04,lift:[.01,.01,.01]},cloud:.3,rays:{c:0xfff4dc,n:3,o:.08}},
 xcution:{grade:{tint:[1,.97,1.05],sat:1.04,con:1.05,lift:[.03,.01,.05]},cloud:0},
 yoshiwara:{grade:{tint:[1.04,.97,1],sat:1.06,con:1.05,lift:[.04,.01,.03]},cloud:0},
 zcity:{grade:{tint:[1.01,1,.99],sat:1.04,con:1.04,lift:[.01,.01,.02]},cloud:.3},
 zombietown:{grade:{tint:[.97,.99,1.04],sat:.94,con:1.05,lift:[.01,.02,.04]},cloud:0}};
S3.LOOK=LOOK;
const LOOK_VS_HEAD='#include <common>\nuniform float abT;uniform vec2 abWind;uniform vec4 abFP[2];varying vec3 vAbW;varying vec3 vAbN;';
const LOOK_FS_HEAD='#include <common>\nuniform float abCloud,abCS,abSoft,abT,abAO,abBack;uniform vec2 abCO,abSunXZ,abRimDir;uniform vec3 abRimCol;uniform vec4 abPL[2];uniform vec3 abPC[2];uniform vec4 abGobo,abGoboB;uniform vec3 abGoboC,abFillC,abFillD;varying vec3 vAbW;varying vec3 vAbN;\n'+
 'float abH(vec2 i){return fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453);}\n'+
 'float abN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(abH(i),abH(i+vec2(1,0)),f.x),mix(abH(i+vec2(0,1)),abH(i+vec2(1,1)),f.x),f.y);}\n'+
 'float abCloudK(){if(abCloud<=0.)return 1.;vec2 p=(vAbW.xz-abSunXZ*vAbW.y)*abCS+abCO;float n=abN(p)*.65+abN(p*2.03+5.3-abCO*1.5)*.35;return 1.-abCloud*(abSoft>0.?smoothstep(.585-abSoft,.585+abSoft,n):step(.585,n));}';
// LOOK2-1214 colour additions, just before the colour is written:
//  - practical light (fighters only): the arena's own lanterns, fires and lava light the side of a fighter facing them,
//    in two toon steps (lit / half lit), fading out over a few metres; steady, never flickering
//  - ground-contact shade (props only): the walls of crates, rocks and buildings darken a little where they meet the
//    ground, like ambient occlusion baked into the scenery; flat tops and the floor itself are untouched
//  - leaf backlight: when the camera looks toward the sun, leaves glow a little, as if the light shines through them
//  - water: soft bright patches drift over pools and lakes (caustics), broad and slow so they never sparkle
const LOOK_OUT='#ifdef AB_RIM\nfor(int i=0;i<2;i++){vec3 d=abPL[i].xyz-vAbW;float r=length(d);float a=pow(clamp(1.-r/abPL[i].w,0.,1.),1.2);float nl=dot(normalize(vAbN),d/max(r,1e-3));outgoingLight+=abPC[i]*a*(nl>.25?1.:nl>-.2?.45:0.)*diffuseColor.rgb;}\n'+
 // LOOK3-1217 fill (light probe): fighters pick up a little of the arena's sky colour, cool moonlight at night. Even over
 // the whole figure on purpose: any version that varied with the surface angle made small faces speckle (speckle test)
 'outgoingLight+=abFillC*diffuseColor.rgb*.6;\n#else\n'+
 // LOOK3-1217 window light: steady, hard-edged patches of light from a row of tall windows, on floor-facing surfaces only
 'if(abGobo.x>0.&&normalize(vAbN).y>.7&&vAbW.y<.35){vec2 q=vAbW.xz-abGoboB.xy;float u=q.x*abGobo.z+q.y*abGobo.w,v=-q.x*abGobo.w+q.y*abGobo.z;float cu=fract(u/abGoboB.z+.5)-.5;float hw=abGobo.y*.5;'+
 'float win=step(abs(cu)*abGoboB.z,hw)*step(abs(v),abGoboB.w*.5);float mull=step(abs(cu)*abGoboB.z,.08)+step(abs(v),.08);outgoingLight+=abGoboC*diffuseColor.rgb*abGobo.x*win*step(mull,.5);}\n'+
 'if(abAO>0.){float side=1.-abs(normalize(vAbN).y);outgoingLight*=1.-abAO*side*(1.-smoothstep(.0,.5,vAbW.y));}\n#endif\n'+
 '#ifdef AB_WIND\noutgoingLight+=diffuseColor.rgb*abBack;\n#endif\n'+
 '#ifdef AB_WATER\n{vec2 p=vAbW.xz*.9;float c=abN(p+vec2(abT*.13,abT*.07))+abN(p*1.7-vec2(abT*.09,-abT*.11)+3.1);outgoingLight+=diffuseColor.rgb*.22*step(1.12,c)*step(c,1.3);}\n#endif\n';
// project_vertex, with the world position kept for the fragment shader and the foliage sway added in world space
// (non-swaying parts keep three's own modelViewMatrix maths: going through world space changes the rounding just enough
// for near-coplanar floor tiles to z-fight in stripes)
const LOOK_PROJ='vec4 mvPosition=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nmvPosition=instanceMatrix*mvPosition;\n#endif\nvec4 abWP=modelMatrix*mvPosition;\n'+
 '#ifdef AB_WIND\n{float h=max(abWP.y,0.);float w=sin(abT*1.5+abWP.x*.55+abWP.z*.35)+.45*sin(abT*2.9+abWP.z*1.2+abWP.x*.3);abWP.xz+=abWind*w*pow(h,.8);\n#ifndef AB_DEPTH\nfor(int i=0;i<2;i++){vec2 d=abWP.xz-abFP[i].xy;float r=length(d);float k=abFP[i].w*max(0.,1.-r/abFP[i].z)*(1.-smoothstep(.35,1.5,h));if(r>.01)abWP.xz+=d/r*k*.22*pow(h,.8);}\n#endif\n}\nmvPosition=viewMatrix*abWP;\n#else\nmvPosition=modelViewMatrix*mvPosition;\n#endif\n'+
 'vAbW=abWP.xyz;gl_Position=projectionMatrix*mvPosition;\n#ifndef AB_DEPTH\nvAbN=normalize((vec4(transformedNormal,0.)*viewMatrix).xyz);\n#endif';
function lookMat(s,m,variant){const U=s.LU;m.userData.abVar=variant||'';
 if(variant==='rim')m.defines={AB_RIM:''};else if(variant==='wind')m.defines={AB_WIND:''};else if(variant==='water')m.defines={AB_WATER:''};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
  sh.vertexShader=sh.vertexShader.replace('#include <common>',LOOK_VS_HEAD).replace('#include <project_vertex>',LOOK_PROJ);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',LOOK_FS_HEAD)
   .replace('vec3 outgoingLight = reflectedLight.directDiffuse','reflectedLight.directDiffuse*=abCloudK();\n\tvec3 outgoingLight = reflectedLight.directDiffuse')
   .replace('#include <output_fragment>',LOOK_OUT+'#include <output_fragment>')
   .replace('#include <dithering_fragment>','#include <dithering_fragment>\n#ifdef AB_RIM\ngl_FragColor.a=.5;\n#endif')};
 m.customProgramCacheKey=()=>'ablook'+(variant||'');return m}
// swaying leaves cast their shadow from where they are this frame (else the moved leaf shades itself in stripes)
function windDepth(s){if(s.windDepth)return s.windDepth;const T=s.T,m=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});m.defines={AB_WIND:'',AB_DEPTH:''};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,s.LU);sh.vertexShader=sh.vertexShader.replace('#include <common>',LOOK_VS_HEAD).replace('#include <project_vertex>',LOOK_PROJ)};m.customProgramCacheKey=()=>'ablookdepth';m.userData.own=true;return s.windDepth=m}
function lookSetup(s){const T=s.T,cfg=LOOK[s.groundId]||{},D=LOOK._,on=!S3.lookOff;s.look={cfg,on,grade:on?(cfg.grade||D.grade):null,cloud:on?(cfg.cloud||0):0,shad:[],rays:[],ox:0,oy:0,lk:0};
 const U=s.LU;U.abCloud.value=s.look.cloud;
 const sp=s.sun.position;U.abSunXZ.value.set(sp.x/Math.max(.5,sp.y),sp.z/Math.max(.5,sp.y));
 // rim colour: the sun's colour lifted toward white, a touch of the sky; stronger in dark arenas so fighters read
 if(on){const c=s.sun.color.clone().lerp(new T.Color(1,1,1),.35).lerp(s.hemi.color,.25);const bgL=s.scene.background?(s.scene.background.r+s.scene.background.g+s.scene.background.b)/3:.3;c.multiplyScalar(bgL<.2?.3:.22);U.abRimCol.value.copy(c)}else U.abRimCol.value.setRGB(0,0,0);
 if(!on)return;
 // sky bounce (colour bleeding): the light from below takes on some of the floor's own colour
 {let best=null,ba=0;const bb=new T.Box3(),v=new T.Vector3();s.world.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.geometry||!m.material||!m.material.color)return;bb.setFromObject(m);if(bb.max.y>.25||bb.min.y<-.6)return;bb.getSize(v);const a=v.x*v.z;if(a>ba){ba=a;best=m}});
  if(best&&ba>20){s.look.floor=best;const lum=c=>.299*c.r+.587*c.g+.114*c.b,g=s.hemi.groundColor,fc=best.material.color.clone(),lf=lum(fc);
  // only the floor's hue bleeds in, at the arena's own bounce brightness (a dark floor must not darken the fighters)
  if(lf>.01){fc.multiplyScalar(lum(g)/lf);g.lerp(fc,.35)}}}
 // foliage: green parts (and an arena's own leaf colours) above the floor that aren't big hills or cliffs sway in the wind
 {const extra=new Set((cfg.wind||[]).map(Number)),hsl={},bb=new T.Box3(),v=new T.Vector3();
  s.world.traverse(m=>{if(!m.isMesh||!m.material||m.material.isMeshToonMaterial!==true||m.material.userData.abVar)return;const c=m.material.color;c.getHSL(hsl);const hex=c.getHex();
   const leafy=extra.has(hex)||(hsl.h>.16&&hsl.h<.47&&hsl.s>.22&&hsl.l>.12);if(!leafy)return;bb.setFromObject(m);bb.getSize(v);if(bb.max.y<.3||Math.max(v.x,v.z)>2.6&&!m.isInstancedMesh)return;m.material=s.matV(hex,'wind');m.customDepthMaterial=windDepth(s)});
  const a=(S3.view.yaw||0)+.6;U.abWind.value.set(Math.cos(a)*.022,Math.sin(a)*.022)}
 try{look2Setup(s,cfg)}catch(e){console.warn('stage look2',e)}
 try{look3Setup(s)}catch(e){console.warn('stage look3',e)}
 // contact shadows: two soft discs under each fighter (outer pale, inner a bit darker), drawn over the floor
 for(const k of ['a','b']){const g=new T.Group();for(const [r,o] of cfg.smooth?[[.42,.04],[.38,.045],[.34,.045],[.29,.045],[.24,.05],[.18,.05]]:[[.36,.13],[.22,.15]]){const m=new T.Mesh(new T.CircleGeometry(r,cfg.smooth?40:14),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:o,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;m.userData.acne=1;m.renderOrder=1;g.add(m)}g.userData.amb=1;s.scene.add(g);s.look.shad.push([k,g])}
 // god rays: tall soft shafts behind the fight, slanted along the sun, fading out toward the floor
 if(cfg.rays){const R=cfg.rays,Y=VIEW0.yaw,fw=new T.Vector3(-Math.sin(Y),0,-Math.cos(Y)),rt=new T.Vector3(Math.cos(Y),0,-Math.sin(Y)),tilt=Math.atan2(sp.x*rt.x+sp.z*rt.z,Math.max(1,sp.y))*.8;
  for(let i=0;i<R.n;i++){const w=.7+((i*37)%5)*.22,h=6.5;const g=new T.PlaneGeometry(w,h,1,4);const col=new T.Color(R.c),cols=[];const P=g.attributes.position;for(let j=0;j<P.count;j++){const y=P.getY(j)/h+.5;const k=Math.pow(Math.max(0,y),1.3);cols.push(col.r*k,col.g*k,col.b*k)}g.setAttribute('color',new T.Float32BufferAttribute(cols,3));
   const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:R.o,blending:T.AdditiveBlending,depthWrite:false,fog:false,side:T.DoubleSide}));m.castShadow=m.receiveShadow=false;m.userData.acne=1;
   const u=-5-((i*53)%7)*.3,vv=(i-(R.n-1)/2)*3.1+((i*29)%3-1)*.6;m.position.copy(fw).multiplyScalar(-u).addScaledVector(rt,vv);m.position.y=h/2*Math.cos(tilt)+w/2*Math.abs(Math.sin(tilt))+.05; // bottom edge clear of the floor (a shaft cutting into stepped tiles z-fights in stripes)
   m.rotation.y=Y;m.rotation.z=tilt;m.userData.amb=1;s.scene.add(m);s.look.rays.push({m,o:R.o,ph:i*1.7})}}
 // colour grade: the low-res frame is drawn into a texture and copied to the screen through a small colour curve
 if(s.look.grade){const G=s.look.grade;const rt=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,stencilBuffer:true}); // with a stencil the depth is 24-bit (a plain depth buffer here is 16-bit: floor tiles z-fight in stripes)
  const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{tex:{value:rt.texture},tx:{value:new T.Vector2(.01,.01)},cutOn:{value:0},cutT:{value:0},cutP:{value:new T.Vector2()},cutD:{value:new T.Vector2(1,0)},cutA:{value:new T.Vector4()},rd:s.LU.abRimDir,rimCol:s.LU.abRimCol,tint:{value:new T.Vector3(...G.tint)},sat:{value:G.sat},con:{value:G.con},lift:{value:new T.Vector3(...G.lift)},bloomK:{value:cfg.bloom!=null?cfg.bloom:.1},vig:{value:0},govT:{value:S3.GOV}},depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'uniform sampler2D tex;uniform vec2 tx,rd;uniform vec3 tint,lift,rimCol;uniform float sat,con,bloomK,vig;uniform float govT;uniform float cutOn,cutT;uniform vec2 cutP,cutD;uniform vec4 cutA;varying vec2 vUv;void main(){vec2 uv=vUv;float band=-1.,rimK=0.,ca=0.,cs=0.,cw=0.;'+
   // a world-splitting cut (Ichigo's Mugetsu, S3.cut): a ragged black blade of darkness along a line across the frame; the two
   // halves of the picture are pushed apart on either side of it, so the stage reads as cut in two (no light, no flashing)
   'if(cutOn>0.||cutA.w>0.){float asp=tx.y/tx.x;vec2 q=(vUv-cutP)*vec2(asp,1.);vec2 nn=vec2(-cutD.y,cutD.x);cs=dot(q,nn);ca=dot(q,cutD);float sd=cs<0.?-1.:1.;'+
   'float pr=smoothstep(cutA.x,cutA.x+.4,ca)*clamp((cutA.y-ca)/.3,0.,1.);cw=cutA.z*pr;'+
   'float jg=1.+.16*sin(ca*17.3+cutT*3.1+sd*2.)+.1*sin(ca*41.7-cutT*5.3+sd)+.07*sin(ca*89.-cutT*9.+sd*3.)+.9*pow(max(0.,sin(ca*9.1+sd*1.9-cutT*1.3)),10.)*(.6+.4*sin(ca*2.3+cutT*2.))+.6*pow(max(0.,sin(ca*14.7+sd*4.1+cutT*2.2)),16.);float e=cw*jg;'+
   'if(abs(cs)<e)band=abs(cs)/max(e,1e-4);else if(abs(cs)<e+.014*pr)rimK=1.;uv=vUv-nn/vec2(asp,1.)*sd*cw*cutA.w;}'+
   'vec4 s0=texture2D(tex,uv);vec3 c=s0.rgb;'+
   // rim light: a fighter pixel (alpha marked .5 by the rim material) whose neighbour on the rim side is not a fighter is
   // the fighter's edge facing the rim light: it lights up, one low-res pixel wide
   'if(s0.a<.75){vec2 o=clamp(floor(rd*1.45+.5),-1.,1.);if(texture2D(tex,uv+o*tx).a>.75)c+=rimCol*(1.-c*.45);}c*=tint;float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);c=(c-.5)*con+.5;c+=lift*.6*(1.-c);'+
   'if(cutA.w>0.&&rimK>0.)c*=.7;if(cutOn>0.){c*=1.-.3*cutOn;if(rimK>0.)c=mix(c,vec3(.13,.08,.19),.6*cutOn);if(band>=0.){float th=smoothstep(.9,1.,sin(cs/max(cw,1e-4)*7.+sin(ca*3.+cutT*.8)*1.6))*(.5+.5*sin(ca*5.-cutT*3.));'+
   'vec3 k=vec3(.01,.008,.016)+vec3(.1,.06,.15)*th*.7+vec3(.06,.03,.09)*smoothstep(.7,1.,band);c=mix(c,k,cutOn);}}'+
   // once the darkness has drained, what's left between the halves is the chasm: cliff faces of the ground at its lips (the
   // colour just past each edge, darkening and banded with strata as they drop) falling away into black
   'if(cutA.w>0.&&band>=0.&&cutOn<1.){float asp=tx.y/tx.x;vec2 nn=vec2(-cutD.y,cutD.x),ia=vec2(asp,1.);float sd=cs<0.?-1.:1.,e=abs(cs)/max(band,1e-4);'+
   'vec2 ue=vUv+nn/ia*sd*(e+.006-abs(cs))-nn/ia*sd*cw*cutA.w;vec3 w=texture2D(tex,ue).rgb*tint;float dp=1.-band;'+
   'vec3 ch=mix(w*(.62+.1*sin(dp*55.+ca*7.)),vec3(.012,.01,.018),smoothstep(.05,.55,dp));c=mix(ch,c,cutOn);}'+
   // LOOK2-1214 glow: very bright pixels (beams, auras, lanterns) spill a soft 1-2 pixel halo onto darker neighbours,
   // capped low so it can never brighten the frame enough to flash. Fighters' own pixels neither glow nor take the glow
   // (their outlines stay exactly as they were: no new speckle along bright hair or clothes)
   'if(bloomK>0.&&s0.a>.75){vec3 bl=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;vec2 o=vec2(cos(a),sin(a));vec4 q1=texture2D(tex,uv+o*tx),q2=texture2D(tex,uv+o*tx*2.);vec3 n1=q1.rgb*step(.75,q1.a),n2=q2.rgb*step(.75,q2.a);'+
   'float m1=max(n1.r,max(n1.g,n1.b)),m2=max(n2.r,max(n2.g,n2.b));bl+=n1*max(0.,m1-.78)*smoothstep(.2,.4,m1-min(n1.r,min(n1.g,n1.b)))+n2*max(0.,m2-.78)*smoothstep(.2,.4,m2-min(n2.r,min(n2.g,n2.b)))*.5;}c+=min(bl*bloomK*tint,vec3(.16))*(1.-c*.6);}'+
   // finisher vignette: the frame's edges darken softly while a finisher plays, eased in and out (S3 look2Step)
   'if(vig>0.){vec2 q=(vUv-.5)*vec2(tx.y/tx.x,1.);c*=1.-vig*.36*smoothstep(.45,1.05,length(q));}'+
   // brightness governor (FLASH-1214, the owner: photosensitivity-safe, never a flashbang): the frame's average brightness is
   // measured on a 4x4 grid of the picture; when a blast, a white-out or a snow-white arena pushes it past govT the
   // bright parts of the frame are toned down (darks and mid-tones such as the fighters are kept), so nothing on the
   // stage can fill the screen with white and a pale fighter still stands out from a snow-white floor
   // (only pixels bright enough to be toned down pay for the 4x4 measurement, which keeps the pass cheap)
   'float pl=dot(c,vec3(.299,.587,.114));if(govT>0.&&pl>.35){float gm=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++)gm+=dot(texture2D(tex,vec2((float(i)+.5)/4.,(float(j)+.5)/4.)).rgb*tint,vec3(.299,.587,.114));gm/=16.;'+
   'if(gm>govT)c*=mix(1.,pow(govT/gm,1.3),smoothstep(.35,.95,pl));}'+
   'gl_FragColor=vec4(clamp(c,0.,1.),1.);}'}));
  q.frustumCulled=false;const ps=new T.Scene();ps.add(q);s.post={rt,ps,pc:new T.OrthographicCamera(-1,1,1,-1,0,1),q}}}
// per step: cloud drift, wind clock, contact shadows follow the fighters, the rays breathe (8 s cycle, +-25%)
function lookStep(s,dt){const U=s.LU;U.abT.value=s.t;if(!s.look||!s.look.on)return;U.abCloud.value=s.space?0:s.look.cloud; // no ground-cloud pattern on planets in the space zoom-outs
 if(s.look.cloud){const o=U.abCO.value;o.x+=dt*.03;o.y+=dt*.02}
 for(const [k,g] of s.look.shad){const f=s.f[k];const vis=f&&f.o&&f.o.visible&&!f.flags.gone&&!(f.flags.fin&&f.o.matrixWorld.elements[5]<.5);g.visible=!!vis;if(!vis)continue;const y=Math.max(0,f.pos.y),sc=(f.h||1.8)/1.8*(1+y*.25),k2=1/(1+y*1.6);g.position.set(f.pos.x,.012,f.pos.z);g.scale.setScalar(sc);g.children[0].material.opacity=.13*k2;g.children[1].material.opacity=.15*k2}
 for(const r of s.look.rays)r.m.material.opacity=r.o*(1+.25*Math.sin(s.t*.78+r.ph));
 for(const k of ['a','b'])sqStep(s,s.f[k],dt);look2Step(s,dt);look3Step(s,dt)}
// ---------- look, second batch (LOOK2-1214, the owner 12-14 "work on them all": the rest of his rendering list that fits a
// pixel stage). Everything here is steady or slow (photosensitivity), draws nothing thinner than a stage pixel (no
// speckle), never warps the picture, and costs a few shader lines, one tiny glow in the existing colour pass and a
// handful of ripple quads in rain arenas:
//  - practical lights: the arena's own lanterns, fires, lava and neon (unlit glowing props near the fight) light the side
//    of a fighter that faces them (LOOK_OUT; up to two per arena, picked by brightness, size and nearness),
//  - ground-contact shade on scenery walls (cheap baked-AO look), leaf backlight, grass bending away from fighters' feet,
//  - water caustics on pools and lakes, rain ripples on wet ground in rain arenas,
//  - a soft 1-2 pixel glow round the brightest pixels, and a vignette while a finisher plays,
//  - shader warm-up: the effect materials most moves use are compiled when the stage mounts, not on first use (hitch),
//  - S3.onLand (landing thuds) and S3.arena() (the arena's sound: surface, room size, ambience) for index.html audio.
// Per-arena overrides in LOOK[id]: prac (light strength, 0 = none), ao, bloom, water:false (blue floors that aren't
// water: ice), ripples (per second). Left out on purpose: heat shimmer, lens distortion and chromatic aberration (they
// warp the picture, and at this size the wobble reads as speckle), lens flare and depth of field (blur/flash), ragdoll
// KOs (finishers must always play in full), a generic speed smear (moves already have their own afterimages).
const RAIN_ARENAS={rainstreet:7,onigashima:6,eastcity:5};
function look2Setup(s,cfg){const T=s.T,U=s.LU,L=s.look;L.vig=0;
 U.abAO.value=cfg.ao!=null?cfg.ao:.24;
 // water: flat blue/teal surfaces at ground level that aren't the arena floor
 if(cfg.water!==false){const hsl={},bb=new T.Box3(),v=new T.Vector3();s.world.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m===L.floor||!m.material||m.material.isMeshToonMaterial!==true||m.material.userData.abVar)return;const c=m.material.color;c.getHSL(hsl);
  if(!(hsl.h>.47&&hsl.h<.7&&hsl.s>.25&&hsl.l>.15&&hsl.l<.62))return;bb.setFromObject(m);bb.getSize(v);if(v.y>.3||bb.max.y>.5||v.x*v.z<1.5)return;m.material=s.matV(c.getHex(),'water');L.water=(L.water||0)+1})}
 // practical lights: the brightest glowing props near the fight (unlit materials: lantern paper, fire, lava, neon)
 // rain ripples: little rings opening and fading on the wet ground, in a pool of ten reused quads
 const rate=cfg.ripples!=null?cfg.ripples:RAIN_ARENAS[s.groundId]||0;
 if(rate>0){const g=new T.Group(),Q=[],geo=new T.RingGeometry(.7,1,18);for(let i=0;i<10;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xc8d4ec,transparent:true,opacity:0,depthWrite:false,fog:false}));m.rotation.x=-Math.PI/2;m.position.y=.016;m.userData.acne=1;m.castShadow=m.receiveShadow=false;m.visible=false;m.renderOrder=1;g.add(m);Q.push({m,t:9})}
  let acc=0;const r=(seed=>()=>(seed=(seed*16807)%2147483647)/2147483647)(11);L.ripples=Q;
  s.K.ambient(g,(t,dt)=>{acc+=dt*rate;for(const q of Q){if(!q.m.visible)continue;q.t+=dt;const k=q.t/.75;if(k<1){const sc=.12+k*.26;q.m.scale.set(sc,sc*.85,1);q.m.material.opacity=.3*(1-k)}else q.m.visible=false}
   while(acc>=1){acc-=1;const q=Q.find(q=>!q.m.visible);if(!q)break;q.t=0;q.m.visible=true;q.m.material.opacity=0;q.m.position.x=(r()-.5)*11;q.m.position.z=(r()-.5)*8}})}
 L.pracP=cfg.prac!=null?cfg.prac:.6;L.prac=[];}
// picked once the arena's animated pieces have taken their places (half a second in), so a fire that starts at the
// origin and moves to its brazier is seen where it burns
function pickPractical(s){const T=s.T,U=s.LU,L=s.look,P=L.pracP;L.pracDone=1;
 if(P>0){const cand=[],bb=new T.Box3(),c0=new T.Vector3(),sz=new T.Vector3();
  // (the static world plus the arena's animated pieces, where fires and torches usually live)
  const scan=m=>{if(!m.isMesh||!m.material||Array.isArray(m.material)||!m.material.isMeshBasicMaterial||m.material.visible===false||m.material.opacity<.5||!m.visible)return;const c=m.material.color;const l=.299*c.r+.587*c.g+.114*c.b,mx=Math.max(c.r,c.g,c.b),chroma=mx>0?(mx-Math.min(c.r,c.g,c.b))/mx:0;
   if(l<.3||chroma<.35)return;bb.setFromObject(m);bb.getCenter(c0);bb.getSize(sz);const d=Math.hypot(c0.x,c0.z),area=sz.x*sz.y+sz.y*sz.z+sz.x*sz.z;if(d>8.5||c0.y>5||c0.y<-.6||area>30)return;
   if(sz.y<.06&&c0.y<.15&&area>1)return; // floor markings and glowing lines (Xcution's grid) aren't light sources
   if(d<1.6&&c0.y<.4)return; // nor is anything glowing right under the fighters (it would light them from their own feet)
   cand.push({p:c0.clone(),c:c.clone(),w:Math.sqrt(Math.max(.02,area))*l*(.5+chroma)/(1+d*.35),a:area})};
  s.world.traverse(scan);for(const o of s.scene.children)if(o.userData&&o.userData.amb&&o!==s.world)o.traverse(scan);
  cand.sort((a,b)=>b.w-a.w);for(const q of cand){if(L.prac.length>=2)break;if(q.w<.05)break;if(L.prac.some(o=>o.p.distanceTo(q.p)<2.5))continue;L.prac.push(q)}
  L.prac.forEach((q,i)=>{U.abPL.value[i].set(q.p.x,Math.max(.3,q.p.y),q.p.z,5.5+Math.min(1.5,Math.sqrt(q.a)));U.abPC.value[i].copy(q.c).multiplyScalar(P)})}
}
// per step: grass knows where the fighters' feet are; the finisher vignette eases in and out
function look2Step(s,dt){const U=s.LU,L=s.look;if(!L||!L.on)return;const FP=U.abFP.value;if(!L.pracDone&&s.t>.5)try{pickPractical(s)}catch(e){L.pracDone=1;console.warn('stage practical',e)}
 for(let i=0;i<2;i++){const f=s.f[i?'b':'a'];const on=f&&f.o&&f.o.visible&&!f.flags.gone&&f.pos.y<.6&&!s.rm;FP[i].set(f?f.pos.x:0,f?f.pos.z:0,.5*((f&&f.h)||1.8)/1.8+.3,on?1:0)}
 const tgt=s.finLock?1:0;L.vig+=(tgt-L.vig)*Math.min(1,dt*2.5);if(s.post)s.post.q.material.uniforms.vig.value=L.vig<.01?0:L.vig}
// shader warm-up: compile the material kinds effects use (plain, see-through, additive vertex-coloured, no-fog, points,
// lines) while the stage mounts, so the first big move doesn't stall a frame compiling them. The materials are kept
// until the stage unmounts (a disposed material frees its compiled program)
function warmUp(s){const T=s.T,g=new T.Group(),geo=new T.PlaneGeometry(.01,.01);const M=[new T.MeshBasicMaterial({color:0xffffff}),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),
  new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,fog:false,depthWrite:false}),new T.MeshBasicMaterial({vertexColors:true,fog:false,transparent:true}),
  new T.MeshLambertMaterial({color:0xffffff}),new T.MeshToonMaterial({color:0xffffff,gradientMap:s.grad,transparent:true,opacity:.6})];
 if(S3.kitWarm)M.push(...S3.kitWarm(s));
 for(const m of M)g.add(new T.Mesh(geo,m));const pm=new T.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true}),lm=new T.LineBasicMaterial({color:0xffffff,transparent:true});g.add(new T.Points(geo,pm),new T.Line(geo,lm));M.push(pm,lm);
 g.position.set(0,-40,0);s.scene.add(g);s.R.compile(s.scene,s.cam);s.scene.remove(g);geo.dispose();s.warm=M}
// the arena's sound for index.html: floor surface (landing thuds), room size (reverb) and ambience
const ARENA_SND={namek:'grass open wind',market:'stone street market',acity:'stone open fire',beerusplanet:'grass open wind',cairo:'sand open night',cellgames:'stone open wind',
 company8:'stone street city',dc1865:'stone street night',deika:'stone open wind',eastcity:'stone street rain',fakekarakura:'stone open wind',fatherlair:'stone cave drone',
 forestcamp:'grass open night',fujikasane:'grass open night',gorteau:'ice open wind',granat:'grass open wind',honnouji:'stone open wind',hueco:'sand open wind',
 infinity:'wood hall drone',jobcastle:'stone hall fire',kaguyaice:'ice open wind',lasnoches:'sand open wind',mahq:'stone hall drone',malshrine:'stone cave drone',
 mshrine:'stone open wind',mugen:'metal open wind',ngl:'grass open wind',onigashima:'wood open rain',railyard:'metal street night',rainstreet:'stone street rain',
 shibuya:'stone street city',shifort:'ice open wind',shiganshina:'stone open fire',undercentral:'stone cave drip',usj:'stone open wind',valkfield:'grass open wind',
 wahrwelt:'stone open wind',war:'sand open wind',weise:'stone open wind',xcution:'wood hall drone',yoshiwara:'wood street market',zcity:'stone street wind',zombietown:'stone street night'};
S3.ARENA_SND=ARENA_SND;
S3.arena=()=>{if(!st)return null;const w=(ARENA_SND[st.groundId]||'stone open wind').split(' ');return {id:st.groundId,surf:w[0],room:w[1],amb:w[2]}};
// ---------- look, third batch (LOOK3-1217, the owner 12-17 "do all of them": more of his rendering / game-feel list) ----------
// Same rules as the first two batches: steady or slow (photosensitivity), nothing thinner than a stage pixel (no speckle),
// nothing warps the picture, approved arena layouts untouched (these only add light, mist and sound on top).
//  - window light (gobos): in the indoor halls a row of tall windows throws hard-edged patches of light on the floor,
//  - sky fill: the side of a fighter turned to the open sky picks up a little of its colour; at night it's cool moonlight,
//  - ground mist: a low drifting mist in a few night / forest / cave arenas, cleared around the fighters' feet,
//  - S3.onStep (footsteps by floor type) and S3.onFly (a doppler whoosh for things thrown or fired across the stage),
//  - a frame-time governor: on a device that can't keep up, the costliest extras switch off by themselves (two steps,
//    never back on mid-fight, so nothing flickers on and off).
// Per-arena settings in LOOK3[id]: gobo {c colour, k strength, a angle (rad), x,z band centre, p window spacing, w window
// width, h band depth}, moon (night fill), mist {c colour, k opacity}.
const LOOK3={
 jobcastle:{gobo:{c:0xc8d6ff,k:.34,a:.6,x:-.6,z:-.4,p:2.4,w:1.25,h:2.3},moon:1},
 infinity:{gobo:{c:0xffc88a,k:.26,a:-.35,x:.3,z:.5,p:2.1,w:1.1,h:2},},
 mahq:{gobo:{c:0xd6c8ff,k:.3,a:.5,x:0,z:-.6,p:2.5,w:1.2,h:2.2}},
 cairo:{moon:1},dc1865:{moon:1,mist:{c:0x8a8f9e,k:.3}},forestcamp:{moon:1,mist:{c:0x6f7fa8,k:.3}},fujikasane:{moon:1,mist:{c:0x6c6f94,k:.26}},
 railyard:{moon:1},zombietown:{moon:1,mist:{c:0x6c7890,k:.32}}};
S3.LOOK3=LOOK3;
function look3Setup(s){const T=s.T,U=s.LU,L=s.look,c3=LOOK3[s.groundId]||{};L.c3=c3;
 // window light
 const G=c3.gobo;if(G){U.abGobo.value.set(G.k,G.w,Math.cos(G.a),Math.sin(G.a));U.abGoboB.value.set(G.x,G.z,G.p,G.h);U.abGoboC.value.set(G.c)}else U.abGobo.value.set(0,1,1,0);
 // sky / moon fill, from the camera's side and a little above (the sky the camera looks out of)
 const cb=s.camBase,d=new T.Vector3(cb.x,0,cb.z);if(d.lengthSq()<1e-4)d.set(0,0,1);d.normalize().multiplyScalar(.75);d.y=.66;d.normalize();U.abFillD.value.copy(d);
 const fc=c3.moon?new T.Color(0x8ea4e8).multiplyScalar(.16):s.hemi.color.clone().multiplyScalar(.08);if(s.space)fc.setRGB(0,0,0);U.abFillC.value.copy(fc);L.fill=fc.clone();
 // ground mist: one wide quad just above the floor; its shader draws slow drifting blobs in two flat steps (pixel look,
 // no soft gradient bands) and clears a circle round each fighter so feet, shadows and the fight stay readable
 const M=c3.mist;if(M){const col=new T.Color(M.c);const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,
   uniforms:{abT:U.abT,abFP:U.abFP,abSoft:U.abSoft,col:{value:col},k:{value:M.k}},
   vertexShader:'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform float abT,k,abSoft;uniform vec3 col;uniform vec4 abFP[2];varying vec2 vW;float h(vec2 i){return fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453);}'+
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
    'void main(){vec2 p=vW*.32+vec2(abT*.035,abT*.018);float m=n(p)*.65+n(p*2.1-vec2(abT*.03,0.)+4.7)*.35;'+
    'float cl=0.;for(int i=0;i<2;i++){float r=length(vW-abFP[i].xy);cl=max(cl,abFP[i].w*(1.-smoothstep(.9,2.4,r)));}cl=max(cl,1.-smoothstep(.6,2.,length(vW)));m-=cl*.45;'+
    'float a=(abSoft>0.?smoothstep(.42,.68,m):m>.6?1.:m>.47?.55:0.)*k;if(a<.01)discard;gl_FragColor=vec4(col,a);}'});
  const m=new T.Mesh(new T.PlaneGeometry(34,34),mat);m.rotation.x=-Math.PI/2;m.position.y=.13;m.renderOrder=2;m.castShadow=m.receiveShadow=false;m.userData.acne=1;m.userData.amb=1;m.frustumCulled=false;s.scene.add(m);L.mist=m}
 L.fly=0;s.q={n:0,sum:0,lvl:0,bad:0,t0:0};if(s.smooth&&S3.smoothLvl>1)qualSet(s,S3.smoothLvl-1)}
// per step: the mist hides in space views; things thrown or fired across the stage are heard flying past (S3.onFly)
function look3Step(s,dt){const L=s.look;if(!L||!L.on)return;if(L.mist)L.mist.visible=!s.space&&!s.rm&&!(s.q&&s.q.lvl>0);
 if(!S3.onFly||s.rm||!s.f.a||!s.f.b)return;const A=s.f.a.pos,B=s.f.b.pos,ax=B.x-A.x,az=B.z-A.z,al=Math.hypot(ax,az)||1;
 for(const e of s.FX){if(e._fy)continue;const o=e.o;if(!o||e.pt||(o.userData&&(o.userData.fighter||o.userData.stand))){e._fy=1;continue}
  if(!e._p0){e._p0=o.position.clone();continue}if(e.t>.9){e._fy=1;continue}if(e.t<.06)continue;
  const dx=o.position.x-e._p0.x,dz=o.position.z-e._p0.z,dd=Math.hypot(dx,dz);if(dd<.9)continue;const v=dd/e.t;
  if(v<5||Math.abs(dx*ax+dz*az)/(dd*al)<.75){if(e.t>.3)e._fy=1;continue}
  e._fy=1;if(s.t-L.fly<.3)continue;L.fly=s.t;
  const c=s.cam,P=_v.fy||(_v.fy=new s.T.Vector3());P.copy(e._p0).project(c);const x0=P.x;P.copy(o.position).project(c);const vx=(P.x-x0)/e.t;
  try{S3.onFly(Math.max(-1,Math.min(1,x0)),vx,v)}catch(err){}}}
// frame-time governor: real frame times are averaged over each second of the fight; after two slow seconds in a row
// (under ~38 fps) the costliest extras step down. Step 1: glow, cloud shade, light shafts, mist. Step 2: practical lights,
// window light, fill, foliage sway, rain ripples. Automated browsers (tests, capture rigs) are never players: skipped
// there unless S3.qualAuto is set
S3.qualAuto=null;
function qualStep(s,raw){const q=s.q;if(!q||!s.look||!s.look.on||q.lvl>=(s.smooth?3:2))return;const auto=S3.qualAuto!=null?S3.qualAuto:!navigator.webdriver;if(!auto)return;
 if(s.t<1.5||raw<=0||raw>.25||document.hidden)return;q.n++;q.sum+=raw;if(q.sum<1)return;const avg=q.sum/q.n;q.n=0;q.sum=0;
 if(avg>.026){if(++q.bad>=2){q.bad=0;qualSet(s,q.lvl+1)}}else q.bad=0}
function qualSet(s,lvl){const q=s.q,L=s.look,U=s.LU;if(!q||!L)return;q.lvl=Math.max(q.lvl,Math.min(s.smooth?3:2,lvl));
 // full-resolution look: each step also draws fewer pixels and a smaller shadow map; step 3 (still slow after step 2) draws as
 // few pixels as the old pixel look. The next fight of the session starts one step below where this one ended up
 if(s.smooth){S3.smoothLvl=q.lvl;const n=[4096,2048,1024,1024][q.lvl],sh=s.sun.shadow;if(sh.mapSize.x!==n){sh.mapSize.set(n,n);if(sh.map){sh.map.dispose();sh.map=null}}if(s===st&&!s.closeEnd)size()}
 if(q.lvl>=1){if(s.post)s.post.q.material.uniforms.bloomK.value=0;L.cloud=0;U.abCloud.value=0;for(const r of L.rays){r.o=0;r.m.visible=false}if(L.mist)L.mist.visible=false}
 if(q.lvl>=2){for(const v of U.abPC.value)v.setRGB(0,0,0);L.prac.length=0;L.pracDone=1;U.abGobo.value.x=0;U.abFillC.value.setRGB(0,0,0);U.abWind.value.set(0,0);for(const r of L.ripples||[]){r.m.visible=false;if(r.m.parent)r.m.parent.visible=false}}}
S3.quality=lvl=>{if(!st)return null;if(lvl!=null)qualSet(st,lvl);return st.q?st.q.lvl:0};
// squash & stretch: a spring on the fighter's whole-body scale. Landing from a jump or taking a knock squashes the body
// (wider, shorter), and the spring's overshoot stretches it a little past normal before it settles (~.3 s). Moves that
// set their own scale (growing, shrinking) keep it: the squash multiplies whatever scale the move last set
function sqStep(s,f,dt){if(!f||!f.o)return;const o=f.o;if(f._sqO!==o){f._sqO=o;f._sqW=null;f.sq=0;f.sqv=0}
 const air=f.pos.y>.04||!!f.hop;if(f._air&&!air&&!f.flags.gone&&!f.flags.fin){f.sqv=(f.sqv||0)+Math.min(5,Math.max(2.2,-(f._vy||0)*.55));if(S3.onLand)try{S3.onLand(f.key,Math.max(0,-(f._vy||0)))}catch(e){}}f._air=air;f._vy=f.vel.y;
 if(s.rm||S3.lookOff||f.flags.fin||f.flags.gone){if(f._sqW)restoreSq(f);return}
 if(!f.sq&&!f.sqv&&!f._sqW)return;
 {const w=17,z=.42;const n=Math.max(1,Math.ceil(w*dt/.3)),h=dt/n;let x=f.sq||0,v=f.sqv||0;for(let i=0;i<n;i++){v+=(-w*w*x-2*z*w*v)*h;x+=v*h}x=Math.max(-.1,Math.min(.16,x));f.sq=x;f.sqv=v;if(Math.abs(x)<.002&&Math.abs(v)<.03){f.sq=0;f.sqv=0}}
 const S=o.scale,W=f._sqW;let B;if(W&&S.x===W.x&&S.y===W.y&&S.z===W.z)B=f._sqB;else{B=(f._sqB||(f._sqB=S.clone())).copy(S)}
 if(!f.sq){S.copy(B);f._sqW=null;return}const q=f.sq;S.set(B.x*(1+q*.5),B.y*(1-q),B.z*(1+q*.5));(f._sqW||(f._sqW=S.clone())).copy(S)}
function restoreSq(f){const S=f.o.scale,W=f._sqW;if(W&&S.x===W.x&&S.y===W.y&&S.z===W.z&&f._sqB)S.copy(f._sqB);f._sqW=null;f.sq=0;f.sqv=0}
// fighters (and figures summoned beside them) wear the rim-light variant of their colours; checked twice a second so a
// part rebuilt or recoloured mid-fight picks it up again
// cloth with a printed pattern (Tanjiro's checks, Giyu's tortoiseshell, Zenitsu's triangles) keeps its print when it gets the rim light
function rimMap(s,mt){const k='map:'+mt.uuid;if(s.mats[k])return s.mats[k];const b=s.matV(mt.userData.abKey,'rim'),m=b.clone();m.onBeforeCompile=b.onBeforeCompile;m.customProgramCacheKey=b.customProgramCacheKey;m.map=mt.map;m.userData=Object.assign({},b.userData,{tile:mt.userData.tile,abVar:'rim'});return s.mats[k]=m}
function rimSweep(s){if(!s.look||!s.look.on)return;const sw=o=>o.traverse(m=>{if(!m.isMesh)return;const mt=m.material;if(mt&&mt.isMeshToonMaterial&&mt.userData.abKey!=null&&!mt.userData.abVar)m.material=mt.map?rimMap(s,mt):s.matV(mt.userData.abKey,'rim')});
 for(const k of ['a','b'])if(s.f[k]&&s.f[k].o)sw(s.f[k].o);for(const n of s.fxRoot.children)if(n.userData&&n.userData.fighter)sw(n)}
// camera look-ahead: during a big move the view leans a little toward where the move is going (at most ~half a metre,
// eased in and out over a third of a second), then settles back
function lookCam(s,real){if(!s.look||!s.look.on||s.rm){s.look&&(s.look.lk=0);return}const L=s.look;let tx=0,ty=0;
 if(L.to&&s.t>=L.from&&s.t<L.until&&!s.finLock&&!s.space){tx=Math.max(-.45,Math.min(.45,L.to.dot(s.camRight)*.12));ty=Math.max(-.12,Math.min(.12,L.to.dot(s.camUp)*.08))}
 const k=1-Math.exp(-real*5);L.ox+=(tx-L.ox)*k;L.oy+=(ty-L.oy)*k;if(Math.abs(L.ox)>.002||Math.abs(L.oy)>.002){s.cam.position.addScaledVector(s.camRight,L.ox).addScaledVector(s.camUp,L.oy);L.moving=1}else if(L.moving){L.moving=0;s.dirty=1}}
// Presentation-only weapon visibility. Keep actual choreography, weapon objects and authored
// visibility unchanged; only audited slots may be suppressed, and only at render time.
const WPN_LOOSE=new Set('rukia byakuya kenpachi gamabunta'.split(' '));
const WPN_NAMED={momon:['gsR','gsL'],deathknight:['grip'],igris:['sword'],sigris:['sword'],ssoldier:['grip'],himmel:['sword'],aura:['sword'],yhwach:['sword'],satsuki:['grip'],tsukishima:['blade'],kaido:['club'],kaido_hybrid:['club'],cocytus:['grip'],jinwoo:['dR','dL'],stark:['axe'],eisen:['axe'],shalltear:['lance'],albedo:['weapon'],atomic:['katana'],arthur:['excal'],trunks:['blade'],cknight:['sword'],cknight_s:['sword'],cknight_l:['lance'],ikkaku:['wR','wL','center']};
// These actions were checked for the attacker's own blade, not inferred from a Weapon/Tool/Spell tag.
// Supporting guests and newly spawned props own their own swords and are not in this policy.
const WPN_FREE=new Set(('cero hollow_claw hollow_regen umbilical eva01 orihime kon chad uryu '+
 'hogyoku kurohitsugi croquettes mako mako_fight_club barazo mataro guts black_tea cleaning flare_gun '+
 'ginjo_pressure xc_boots xc_dollhouse xc_invaders jinwoo_system daily_quest shadow_iron shadow_tank '+
 'aura_scale golden_city king_armor ainz_knight wisteria onigiri crow nezuko').split(' '));
function stageWeapons(f){
 if(!f?.b||!f.o)return [];
 const b=f.b,out=new Set(),put=o=>{if(!o?.traverse)return;for(let x=o.parent;x;x=x.parent)if(x===f.o){out.add(o);return}};
 for(const [g,blade] of [[b.grip,b.blade],[b.gripR,b.blade],[b.gripL,b.bladeL]])
  if(g&&blade&&g.userData?.blade===blade)put(g);
 if(WPN_LOOSE.has(f.fig))put(b.blade);
 for(const p of WPN_NAMED[f.fig]||[])put(b[p]);
 return [...out];
}
function startStageWeaponView(s,f,id,meta){
 const n=(s.weaponViews||(s.weaponViews={a:[],b:[]}))[f.key];if(!n)return;
 const live=n.filter(m=>m.until>s.t&&(m.keep||m.source===f.o));n.length=0;n.push(...live);
 n.push({source:f.o,until:s.t+(meta?.len||1.4),keep:!WPN_FREE.has(id)});
}
// Render-only hit readability. Use actual lost HP, and layer only on the existing timed reaction.
function withGaugedHitPose(s,draw){
 if(s.rm||s.space||s.finLock||!s.f)return draw();
 const saved=[],roots=[];
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 for(const side of ['a','b']){
  const f=s.f[side],v=f?.rx?.read,flags=f?.flags,b=f?.b;
  if(!v||!b?.body||!b.head||(!b.lL&&!b.lR)||v.source!==f.o||!f.o.visible||f.won||flags.fin||flags.gone||flags.hold>s.t||flags.touch>s.t||flags.flip||f.hover||f.hop||f.pos.y>.05||Math.abs(f.o.rotation.x)>.38||Math.abs(f.o.rotation.z)>.38)continue;
  const u=f.lastUse;if(u&&(u.id==='cero'||u.id==='cero_oscuras')&&u.land+.52>s.t)continue;
  // A tiny chip is a small twitch, a big chunk of health throws the shoulders and head back.
  const strength=clamp((v.drop-.006)/.185,0,1),weight=strength*strength*(3-2*strength);
  const t=s.t-v.at,rise=.060+.010*weight,end=.255+.295*weight;
  if(t<0||t>end)continue;
  const tail=clamp((t-rise)/(end-rise),0,1),envelope=t<rise?Math.sin(t/rise*Math.PI*.5):(1-tail)*(1-tail)*(1+1.1*tail);
  const recovering=f.busy>s.t,giant=(f.h||1.8)>2.6;
  const guarded=v.kind==='guard'||v.kind==='scArm'||v.kind==='ktHilt';
  const understated=v.kind==='heavy'||v.kind==='shrug'||v.kind==='tilt'||v.kind==='glance'||v.kind==='skSneer';
  const damp=(recovering?.56:1)*(guarded?.54:understated?.62:1)*(giant?.68:1);
  const gain=(.18+.82*weight)*damp*envelope;
  if(gain<.006)continue;
  const gut=v.kind==='gut'||v.kind==='knee',dir=gut?1:-1;
  // Upper body only; no actor translation, legs/feet, grasp keyframes or physics get written.
  const bend=clamp((.17+.135*weight)*gain*dir,-.31,.24),roll=(.075+.095*weight)*gain*v.sign;
  const head=clamp((.09+.18*weight)*gain*dir,-.27,.21);
  saved.push([b.body,b.body.rotation.clone()],[b.head,b.head.rotation.clone()]);roots.push(f.o);
  const x=b.body.rotation.x;b.body.rotation.x+=clamp(x+bend,-.70,.70)-clamp(x,-.70,.70);b.body.rotation.z+=roll;
  b.head.rotation.x+=head;b.head.rotation.z+=roll*.36;
 }
 try{return draw()}finally{
  for(const [part,angles] of saved)part.rotation.copy(angles);
  for(const root of roots)root.updateMatrixWorld(true);
 }
}
function withoutIdleWeapons(s,draw){
 if(s.finLock||!s.f)return draw();
 const saved=new Map();
 for(const side of ['a','b']){
  const f=s.f[side];if(!f?.o?.visible||f.flags?.fin||f.flags?.gone||f.won)continue;
  const active=s.weaponViews?.[side];
  if(active){
   const current=active.filter(m=>m.until>s.t&&(m.keep||m.source===f.o));active.length=0;active.push(...current);
   if(active.some(m=>m.keep))continue; // unknown/weapon and overlaps keep authored visibility
  }
  for(const group of stageWeapons(f))group.traverse(o=>{
   if(!o.isMesh||!o.layers||o.layers.mask===0||saved.has(o))return;
   // Sword-fist meshes belong to the performer, not the prop.
   for(const F of f.b._fists||[])for(let p=o;p&&p!==group;p=p.parent)if(p===F.fist||p===F.f2)return;
   saved.set(o,o.layers.mask);o.layers.mask=0;
  });
 }
 try{return withGaugedHitPose(s,draw)}finally{for(const [mesh,mask] of saved)mesh.layers.mask=mask;}
}

// Stage draw layer, not physics: keep the planted rendered sole (or a rolling
// body's actual support) above the walkable surface. Move logic, velocity,
// hit/FX clocks, body separation, deliberate sink/cutouts and flight stay intact.
const floorContactCache=new WeakMap();
function drawFloorRig(s,f,draw){
 const o=f.o,b=f.b,flags=f.flags;
 if(!o?.visible||!b||!flags||flags.sinkOK||s.space||f.hover>0||f.def?.hover)return draw(0);
 if(!Number.isFinite(o.position.y)||o.position.y>.34*Math.max(1,f.h||1.8))return draw(0);
 let state=floorContactCache.get(s);
 if(!state){
  const T=s.T,bb=new T.Box3(),dim=new T.Vector3(),surfaces=[];
  s.world.updateWorldMatrix(true,true);
  // Large opaque horizontal static surfaces only: exclude tiny tile seams,
  // scatter, decals, ledge rails, scenery and floors in the distance.
  s.world.traverseVisible(m=>{
   if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh||!m.geometry||Array.isArray(m.material)||m.material?.transparent||m.material?.visible===false)return;
   if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
   bb.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);bb.getSize(dim);
   if(dim.x<2.15||dim.z<2.15||dim.x*dim.z<8||bb.max.y<-.20||bb.max.y>.12)return;
   surfaces.push(m);
  });
  state={surfaces,T,temp:new T.Vector3(),ori:new T.Vector3(),world:new T.Vector3(),m:new T.Matrix3(),
         ray:new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,.34),hits:[],last:0};
  floorContactCache.set(s,state);
 }
 const {temp,ori,world,m,ray,hits,surfaces}=state;
 const samples=[];
 const testSurface=(x,z)=>{
  ray.ray.origin.set(x,.14,z);hits.length=0;
  ray.intersectObjects(surfaces,false,hits);
  for(const h of hits){if(!h.face)continue;m.getNormalMatrix(h.object.matrixWorld);temp.copy(h.face.normal).applyMatrix3(m).normalize();
   const y=h.point.y;if(temp.y>.83&&y>=-.15&&y<=.12)return y;}
  // Default K.floor explicitly aligns the datum to zero; outdoors off the
  // sampled walkable roof/ring we don't invent a high step over a visible drop.
  return surfaces.length?null:0;
 };
 const rolling=Math.abs(o.rotation.x)>.31||Math.abs(o.rotation.z)>.31||Math.abs(b.body?.rotation.x||0)>.62||flags.fin;
 const limbs=[b.lL,b.lR].filter(Boolean);
 const ignore=new Set([b.aL,b.aR,b.aLf,b.aRf,b.grip,b.gripL,b.gripR,b.club,b.blade,b.sword,b.swordL,b.swordR,b.swordM,b.tail].filter(Boolean));
 const align=(root)=>{
  if(!root.visible||ignore.has(root))return null;
  let y=Infinity,x=0,z=0;
  const visit=n=>{
   if(!n.visible||ignore.has(n)||n.userData?.floorIgnore)return;
   if(n.isMesh&&n.geometry&&!n.isInstancedMesh&&!n.material?.transparent&&n.material?.visible!==false){
    const P=n.geometry.attributes.position;if(P){
     // Get the actual posed vertex, including body weights. A transformed
     // geometry box would select phantom corners underneath a bent toe.
     const a=n.matrixWorld.elements,hasSkin=n.isSkinnedMesh||n.morphTargetInfluences;
     for(let i=0;i<P.count;i++){
      if(hasSkin&&n.getVertexPosition)n.getVertexPosition(i,ori);
      else {ori.fromBufferAttribute(P,i);if(n.isSkinnedMesh){const skin=n.applyBoneTransform||n.boneTransform;if(skin)skin.call(n,i,ori)}}
      const py=a[1]*ori.x+a[5]*ori.y+a[9]*ori.z+a[13];
      if(py<y){y=py;x=a[0]*ori.x+a[4]*ori.y+a[8]*ori.z+a[12];z=a[2]*ori.x+a[6]*ori.y+a[10]*ori.z+a[14];}
     }
    }
   }
   for(const c of n.children)visit(c);
  };visit(root);return Number.isFinite(y)?[x,y,z]:null;
 };
 o.updateMatrixWorld(true);
 for(const limb of f.floorSupport?[f.floorSupport]:(rolling||!limbs.length?[o]:limbs)){const p=align(limb);if(p)samples.push(p);}
 if(!samples.length)return draw(0);
 let dy=0;
 for(const [x,y,z] of samples){if(y>.11)continue;const floor=testSurface(x,z);if(floor==null)continue;
  if(floor-y>.0032)dy=Math.max(dy,floor+.0015-y);
 }
 // A distant attack prop/cape cannot hoist a whole actor; deep authored
 // outliers remain available for per-move correction instead of visible hops.
 dy=Math.min(dy,f.floorSupport?.041:.145+.13*(f.h||1.8));
 if(dy<.001)return draw(0);
 if(f.floorSupport?.parent){const foot=f.floorSupport,start=foot.position.clone();foot.getWorldPosition(world);world.y+=dy;foot.parent.worldToLocal(world);foot.position.copy(world);foot.updateMatrixWorld(true);
  try{return draw(dy)}finally{foot.position.copy(start);foot.updateMatrixWorld(true);}}
 const start=o.position.y;o.position.y=start+dy;o.updateMatrixWorld(true);
 try{return draw(dy)}finally{o.position.y=start;o.updateMatrixWorld(true);}
}

const fxPlantByStage=new WeakMap();
S3.supportCompanionOnDraw=function(K,o,name,isPlanted){
 if(!K?.s||!o?.userData?.b||typeof isPlanted!=='function')return;
 let owned=fxPlantByStage.get(K.s);if(!owned){owned=new Map();fxPlantByStage.set(K.s,owned);}
 const record={o,b:o.userData.b,h:o.userData.h||1.8,flags:{},hover:0,name,isPlanted};
 o.userData.abFloorPlant=name;owned.set(o,record);
};
function withPlantedCompanions(s,draw){
 const owned=fxPlantByStage.get(s);if(!owned||s.space)return draw();
 const active=[];
 for(const [o,record] of owned){
  if(!o.parent){owned.delete(o);continue;}
  if(!o.visible||Math.abs(o.position.y)>.082||Math.abs(o.rotation.x)>.58)continue;
  const phase=record.isPlanted();if(!phase)continue;
  // Nezuko is supported by the LEFT foot while the right heel performs the
  // bound kick. Correct that ankle only, never raise the torso or attack heel.
  if(phase==="left-sole"){const foot=record.b.lLft||record.b.lL;if(foot)active.push({...record,floorSupport:foot});}
  else active.push(record);
 }
 const next=i=>i<active.length?drawFloorRig(s,active[i],()=>next(i+1)):draw();
 return next(0);
}


function withVisualFloorContact(s,draw){
 if(!s.f||!s.world||s.space)return draw();
 return drawFloorRig(s,s.f.a,()=>drawFloorRig(s,s.f.b,()=>withPlantedCompanions(s,draw)));
}



// SMOOTH-1218: at full resolution the energy balls, beams, rings and craters showed their 8-14 straight edges (the pixels used
// to hide them). Flat-coloured round effect shapes get a rounder copy of the same size the first time they are drawn. Left
// alone: fighters, lit rocks and props, shapes with 6 sides or fewer (crystals, hex barriers) and shapes a move reshapes itself
const RNDC=new Map();
function roundGeo(T,g,mt){const p=g.parameters,ty=g.type;if(!p||!g.attributes.position||g.attributes.color)return null;let q=null;
 if(ty==='SphereGeometry'&&p.widthSegments>6&&p.widthSegments<24)q={widthSegments:28,heightSegments:18};
 else if(ty==='IcosahedronGeometry'&&p.detail>0&&p.detail<4)q={detail:5};
 else if(ty==='CircleGeometry'&&p.segments>6&&p.segments<40)q={segments:48};
 else if(ty==='RingGeometry'&&p.thetaSegments>6&&p.thetaSegments<48)q={thetaSegments:64};
 else if(ty==='CylinderGeometry'&&p.radialSegments>6&&p.radialSegments<24)q={radialSegments:32};
 else if(ty==='TorusGeometry'&&p.tubularSegments>6&&p.tubularSegments<48)q={tubularSegments:64,radialSegments:Math.max(8,p.radialSegments)};
 else if(ty==='BoxGeometry'&&mt.transparent&&p.width===p.height&&p.height===p.depth&&p.width>=.1&&p.width<=.9)q={ball:p.width*.6,detail:p.width>.3?3:1}; // see-through cubes are smoke and dust puffs
 if(!q)return null;const key=ty+JSON.stringify(p);let e=RNDC.get(key);
 if(!e){const make=o=>{const v=Object.assign({},p,o);return v.ball?new T.IcosahedronGeometry(v.ball,v.detail):ty==='BoxGeometry'?new T.BoxGeometry(v.width,v.height,v.depth,v.widthSegments,v.heightSegments,v.depthSegments):ty==='SphereGeometry'?new T.SphereGeometry(v.radius,v.widthSegments,v.heightSegments,v.phiStart,v.phiLength,v.thetaStart,v.thetaLength):ty==='IcosahedronGeometry'?new T.IcosahedronGeometry(v.radius,v.detail):ty==='CircleGeometry'?new T.CircleGeometry(v.radius,v.segments,v.thetaStart,v.thetaLength):ty==='RingGeometry'?new T.RingGeometry(v.innerRadius,v.outerRadius,v.thetaSegments,v.phiSegments,v.thetaStart,v.thetaLength):ty==='CylinderGeometry'?new T.CylinderGeometry(v.radiusTop,v.radiusBottom,v.height,v.radialSegments,v.heightSegments,v.openEnded,v.thetaStart,v.thetaLength):new T.TorusGeometry(v.radius,v.tube,v.radialSegments,v.tubularSegments,v.arc)};
  if(RNDC.size>300)RNDC.clear();e={was:make({}).attributes.position.array,make:()=>make(q)};RNDC.set(key,e)}
 const a=g.attributes.position.array;if(a.length!==e.was.length)return null;for(let i=0;i<a.length;i++)if(Math.abs(a[i]-e.was[i])>1e-5)return null;
 return e.make()}
function roundFx(s){const T=s.T;const walk=o=>{const u=o.userData;if(u&&(u.fighter||u.stand))return;
  if(o.isMesh&&!o.isInstancedMesh&&o.geometry&&o.geometry!==u.rndG){if(o.material&&o.material.isMeshBasicMaterial&&!o.material.wireframe){const n=roundGeo(T,o.geometry,o.material);if(n)o.geometry=n}u.rndG=o.geometry}
  for(const c of o.children)walk(c)};for(const c of s.fxRoot.children)walk(c);for(const c of s.decals.children)walk(c)}
function lookRender(s){if(s.smooth)roundFx(s);return withoutIdleWeapons(s,()=>withVisualFloorContact(s,()=>{for(const g of s.fxRoot.children)g.userData.regularCeroTrack?.();if(s.post&&!S3.lookOff){const R=s.R;if(s.cutO)cutSync(s);R.setRenderTarget(s.post.rt);R.render(s.scene,s.cam);R.setRenderTarget(null);R.render(s.post.ps,s.post.pc)}else s.R.render(s.scene,s.cam)}))}
// where a fighter stands across the screen, -1 (left edge) .. 1 (right edge): hit sounds are panned to it
S3.screenX=key=>{if(!st||!st.f[key])return null;const f=st.f[key];const v=(_v.sx||(_v.sx=new st.T.Vector3())).set(f.pos.x,f.pos.y+(f.h||1.8)*.5,f.pos.z).project(st.cam);return Math.max(-1,Math.min(1,v.x))};
// the rim sits on each fighter's shadow side: the side facing away from the sun, as the camera sees it
function lookAim(s){if(!s.LU||!s.sun)return;s.cam.updateMatrixWorld(true);const T=s.T;
 {const sp=s.sun.position,c=s.camBase,L2=Math.hypot(sp.x,sp.z)||1,F2=Math.hypot(c.x,c.z)||1;s.LU.abBack.value=s.look&&s.look.on?Math.max(0,-(c.x*sp.x+c.z*sp.z)/(L2*F2))*.12:0} // leaf backlight: the camera looking toward the sun
 const d=new T.Vector3().copy(s.sun.position).normalize().transformDirection(s.cam.matrixWorldInverse);const L=Math.hypot(d.x,d.y);if(L<.15)s.LU.abRimDir.value.set(-.7,.7);else s.LU.abRimDir.value.set(-d.x/L,-d.y/L)}
// ---------- frame loop ----------
function frame(now){if(!st||!st.run)return;const s=st;if(s.last&&window.FRAMECAP&&FRAMECAP.skip('stage',now)){s.raf=requestAnimationFrame(frame);return} // FPSCAP-1219: see FRAMECAP in index.html
 const raw=(now-s.last)/1000,real=Math.min(.05,raw);s.last=now;qualStep(s,raw);
 // fast fights (2x/4x) take a few bigger sub-steps instead of one full step per speed unit, so a frame costs about the
 // same at 4x as at 1x and the stage holds 60 fps (the owner 12-12; the springs are exact for any step, timers are time-based)
 // FAST-1213 (the owner 12-13: "jitters and lags on higher speeds... extremely jumbled"): at 2x/4x the fight itself still runs
 // fast, but the stage plays at S3.FASTCAP (1.5x) while it keeps up: moves stay readable. ORDER-1220: every card is acted
 // out in order now, so while cards wait the stage speeds up with the backlog (up to the fight's own speed) to keep pace
 const gs=s.cfg.speed?s.cfg.speed():1;s.fast=gs>1.01;
 const sp=gs*(s.slow||1);
 if(sp>0){if(s.stop>0)s.stop-=real;else{const bl=S3.backlog(),rate=1+Math.min(3,Math.max(0,bl-2)*.8),k=s.fast?Math.min(gs*1.25,S3.FASTCAP*rate)*(s.slow||1):sp*Math.min(3,rate),n=Math.min(3,Math.max(1,Math.ceil(real*k/.034))),dt=real*k/n;for(let i=0;i<n;i++)step(dt)}}
 s.cam.position.copy(s.camBase);hitPush(s,real);lastBlow(s,real);if(s.shake>0&&!s.rm){const a=s.shake*s.unit;s.cam.position.addScaledVector(s.camRight,(Math.random()-.5)*2*a).addScaledVector(s.camUp,(Math.random()-.5)*2*a);s.shake=Math.max(0,s.shake-real*14)}
 lookCam(s,real);
 // idle stage (nothing flying, nobody moving) redraws at 30 fps; any action goes back to full rate
 const idle=!s.FX.length&&!s.POPS.length&&s.shake<=0&&!(s.look&&s.look.moving)&&['a','b'].every(k=>{const f=s.f[k];return f.vel.lengthSq()<.01&&f.pos.y<.01});
 if(!idle||s.dirty||now-(s.lastDraw||0)>30){s.dirty=0;s.lastDraw=now;popDraw();if(now-(s.acneAt||0)>500){s.acneAt=now;noAcne(s.scene);rimSweep(s)}lookRender(s)}s.raf=requestAnimationFrame(frame)}
// HITFEEL-1230: the view leans a little the way a strong blow travels and eases straight back, and the shake is calmer then
function hitPush(s,real){const h=s.hp1230;if(!h||s.rm||s.finLock&&!h.fin||s.space)return;h.t+=real;const k=h.t<.05?h.t/.05:Math.max(0,1-(h.t-.05)/.24),e=k*k*(3-2*k);
 if(h.t>.3){s.hp1230=null;s.dirty=1;return}s.cam.position.addScaledVector(s.camRight,h.x*e);s.dirty=1}
// the finisher's first heavy hit plays in slow motion for half a second, then time eases back (once per fight)
function lastBlow(s,real){const q=s.slowT;if(!q)return;if(!(s.stop>0))q.t+=real;const k=q.t/q.d;if(k>=1){s.slowT=null;s.slow=1;return}s.slow=k<.5?.28:.28+.72*Math.pow((k-.5)*2,2)}
const _tsA={v:null},_tsB={v:null},_tsN={v:null};
// a figure's torso centre in world space (the body group's chest, so leans and lunges count)
function torsoW(o,b,h,c){if(!b||!b.body||!o.visible)return null;const T=window.THREE;if(!c.v)c.v=new T.Vector3();o.updateMatrixWorld(true);return b.body.localToWorld(c.v.set(0,.19*(h||1.8),0))}
function sepStep(s,went){const A=s.f.a,B=s.f.b;if(!A||!B||!A.o||!B.o)return;const free=f=>f.o.visible&&!(f.flags.fin||f.flags.gone||f.won||(f.flags.touch&&f.flags.touch>s.t));
 const ok=free(A)&&free(B);const ha=A.h||1.8,hb=B.h||1.8;if(ok&&Math.abs(A.pos.y-B.pos.y)<Math.min(ha,hb)*.7){const dx=B.pos.x-A.pos.x,dz=B.pos.z-A.pos.z,d=Math.hypot(dx,dz),R=.3*(ha+hb)/1.8;
  if(d<R){const ma=A._sp?Math.hypot(A.pos.x-A._sp.x,A.pos.z-A._sp.z):0,mb=B._sp?Math.hypot(B.pos.x-B._sp.x,B.pos.z-B._sp.z):0;let ux=dx,uz=dz;if(d<1e-4){const m=ma>=mb?A:B,o=m.o.rotation.y;ux=Math.sin(o)*(m===A?1:-1);uz=Math.cos(o)*(m===A?1:-1)}const L=Math.hypot(ux,uz)||1;ux/=L;uz/=L;
   if(ma>=mb){A.pos.x=B.pos.x-ux*R;A.pos.z=B.pos.z-uz*R;A.o.position.x=A.pos.x;A.o.position.z=A.pos.z}else{B.pos.x=A.pos.x+ux*R;B.pos.z=A.pos.z+uz*R;B.o.position.x=B.pos.x;B.o.position.z=B.pos.z}}}
 // torsos too (the owner 12-12 clip pass): a lunge or a deep lean carries the chest well past the feet, so two bodies can
 // overlap with their roots a body-width apart; keep the chests apart, moving whoever moved last
 if(ok&&Math.abs(A.pos.y-B.pos.y)<Math.min(ha,hb)*.7){const ta=torsoW(A.o,A.b,ha,_tsA),tb=torsoW(B.o,B.b,hb,_tsB);if(ta&&tb){const dx=tb.x-ta.x,dz=tb.z-ta.z,d=Math.hypot(dx,dz),Rt=.4*(ha+hb)/3.6;
  if(d<Rt&&d>1e-4){const ma=A._sp?Math.hypot(A.pos.x-A._sp.x,A.pos.z-A._sp.z):0,mb=B._sp?Math.hypot(B.pos.x-B._sp.x,B.pos.z-B._sp.z):0,k=(Rt-d)/d;
   if(ma>=mb){A.pos.x-=dx*k;A.pos.z-=dz*k;A.o.position.x=A.pos.x;A.o.position.z=A.pos.z}else{B.pos.x+=dx*k;B.pos.z+=dz*k;B.o.position.x=B.pos.x;B.o.position.z=B.pos.z}}}}
 for(const f of [A,B]){if(!f._sp)f._sp=f.pos.clone();else f._sp.copy(f.pos)}
 // summoned friends and creatures (figures added as effects) are kept out of both fighters' bodies too; Stands, riders
 // and anything that really holds someone set userData.noSep. Finishers stage their own contact, so they're left alone
 // (stage/walk.js has already kept everybody clear of everybody when it ran: went)
 if(went||A.flags.fin||B.flags.fin||!s.fxRoot)return;for(const n of s.fxRoot.children){const u=n.userData;if(!u||!u.fighter||u.noSep||!n.visible)continue;const hn=u.h||1.8;
  for(const F of [A,B]){if(!F.o.visible||F.flags.gone||(F.flags.touch&&F.flags.touch>s.t))continue;const hf=F.h||1.8;if(Math.abs(n.position.y-F.pos.y)>Math.min(hn,hf)*.7)continue;const dx=n.position.x-F.pos.x,dz=n.position.z-F.pos.z,d=Math.hypot(dx,dz),R=.28*(hn+hf)/1.8;
   if(d<R&&d>.12){n.position.x=F.pos.x+dx/d*R;n.position.z=F.pos.z+dz/d*R}
   const tn=torsoW(n,u.b,hn,_tsN),tf=torsoW(F.o,F.b,hf,_tsA);if(tn&&tf){const ex=tn.x-tf.x,ez=tn.z-tf.z,e=Math.hypot(ex,ez),Rt=.38*(hn+hf)/3.6;if(e<Rt&&e>1e-4){n.position.x+=ex*(Rt-e)/e;n.position.z+=ez*(Rt-e)/e}}}}
 // Stands punch from up close but never stand inside a body either
 for(const n of s.fxRoot.children){const u=n.userData;if(!u||!u.stand||!n.visible)continue;const hn=u.h||1.8;for(const F of [A,B]){if(!F.o.visible||F.flags.gone||(F.flags.touch&&F.flags.touch>s.t))continue;const hf=F.h||1.8;
  const tn=torsoW(n,u.b,hn,_tsN),tf=torsoW(F.o,F.b,hf,_tsA);if(tn&&tf){const ex=tn.x-tf.x,ez=tn.z-tf.z,e=Math.hypot(ex,ez),Rt=.34*(hn+hf)/3.6;if(e<Rt&&e>1e-4){n.position.x+=ex*(Rt-e)/e;n.position.z+=ez*(Rt-e)/e}}}}}
function step(dt){const s=st;s.t+=dt;if(S3.touchUndo)S3.touchUndo();if(S3.clipUndo)S3.clipUndo();if(S3.walkUndo)S3.walkUndo();if(!s.rm)for(const a of s.AMB)a(s.t,dt);
 if(s.lamps){const L=s.lamps[0].k>=(s.lamps[1].k||0)?s.lamps[0]:s.lamps[1];if(!s.hemiBase)s.hemiBase=s.hemi.color.clone();const k=(L.k||0)*.45;if(k>0||s.hemiTinted){s.hemi.color.copy(s.hemiBase);if(k>0)s.hemi.color.lerp(L.c,k);s.hemiTinted=k>0}}
 for(let i=s.timers.length-1;i>=0;i--)if(s.t>=s.timers[i].at){const t=s.timers[i];s.timers.splice(i,1);s.rd=t.rd||1;s.mv=t.mv;try{t.fn()}catch(e){console.warn('stage timer',e)}s.rd=1;s.mv=null}
 for(const k of ['a','b'])fighterStep(s.f[k],dt);
 lookStep(s,dt);
 for(let i=s.FX.length-1;i>=0;i--){const e=s.FX[i];e.t+=dt;e.dt=dt;let keep=false;if(e.sc){e.o.scale.copy(e.b);s.rd=e.sc}try{keep=e.upd(e,dt)!==false}catch(err){console.warn('stage fx',err)}if(e.sc){s.rd=1;e.b.copy(e.o.scale);e.o.scale.multiplyScalar(e.sc)}if(!keep){s.fxRoot.remove(e.o);disposeTree(e.o);s.FX.splice(i,1);if(e.pt)s.pN--}}
 // the two fighters never stand inside each other (the owner 12-12: nothing clips through each other): after the moves have
 // placed them, whoever moved into the other this frame is held at body distance (dash-throughs, lunges, knock-backs).
 // Finishers, KO'd bodies and moves that really grab or carry (K.flag(f,'touch',dur)) are left alone
 // ...and whoever is on their way past somebody goes round them, not through them (stage/walk.js, WALK-1224)
 let went=false;if(S3.walkStep)try{went=S3.walkStep(s,dt)}catch(e){if(!s.wwarn){s.wwarn=1;console.warn('stage walk',e)}}
 sepStep(s,went);
 // a held blade never runs through its holder (stage/sword.js); after the moves' own updaters so it sees the final pose
 if(!went||s.f.a.flags.fin||s.f.b.flags.fin)try{bodySep(s)}catch(e){}
 if(window.STAGE3D.bladeGuard)for(const k of ['a','b']){window.STAGE3D.bladeGuard(s.f[k]);window.STAGE3D.hangStep(s.f[k]);if(window.STAGE3D.fistStep)window.STAGE3D.fistStep(s.f[k]);window.STAGE3D.armGround(s.f[k])}
 // nobody goes through the floor: a finished loser's tumbling/lying body (and any rolled or flipped fighter) is lifted so
 // its lowest visible point stays on the ground (a move that really sinks someone into a hole sets flags.sinkOK)
 for(const k of ['a','b']){const f=s.f[k];if(!f.o.visible||f.flags.sinkOK||!(f.flags.fin||f.o.rotation.x||f.o.rotation.z||(f.b&&f.b.body&&Math.abs(f.b.body.rotation.x)>.55)))continue;f.o.updateMatrixWorld(true);GBX.makeEmpty();
  // the arms (and the blade or prop in the hand) never lift the whole body: armGround/propFloor swing them out of the floor
  // instead (the owner 12-13 audit: a kneeling swordsman beaten by Levi was hoisted a metre up by his own blade tip)
  {const ab=f.b,skipA=ab?[ab.aL,ab.aR].filter(Boolean):[];const walk=o=>{if(!o.visible||skipA.includes(o))return;if(o.isMesh&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();GB2.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);GBX.union(GB2)}for(const c of o.children)walk(c)};walk(f.o)}const lyingFin=f.flags.fin&&f.o.matrixWorld.elements[5]/(f.o.scale.y||1)<.5;if(!lyingFin&&!GBX.isEmpty()&&GBX.min.y<-.03){f.o.position.y+=-.03-GBX.min.y;f.o.updateMatrixWorld(true)}
  // and a finished body lying still never hovers: once nothing has moved it for .3 s, a small gap under it closes
  // (gravity), so a pose change on the ground can't leave it floating (the owner 12-11: Ed floated after Lust's finish)
  if(f.flags.fin&&!GBX.isEmpty()&&f.o.matrixWorld.elements[5]/(f.o.scale.y||1)<.5){const P=f.o.position;if(f._rp&&f._rp.distanceToSquared(P)<1e-8)f._rt=(f._rt||0)+dt;else f._rt=0;
   // the body itself (torso, head, legs) decides where it rests; an arm folded under it doesn't prop it up - the arm is
   // swung out of the ground instead (forward first, then out to the side), like a limp arm sliding out from under a body
   let gap=GBX.min.y;const b=f.b;if(b&&b.aL&&b.aR){const arms=new Set([b.aL,b.aR]);GB3.makeEmpty();const walk=o=>{if(arms.has(o))return;if(o.isMesh&&o.visible&&o.geometry){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();GB2.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);GB3.union(GB2)}for(const c of o.children)walk(c)};walk(f.o);
    if(!GB3.isEmpty())gap=GB3.min.y;for(const [A,sg] of [[b.aL,-1],[b.aR,1]]){const fx=A.userData.lfx||(A.userData.lfx={x:0,z:0});
     // a display-only turn at the shoulder, measured WITH the turn already applied: while the arm (or what it holds) is
     // in the ground it tries a small extra turn each way (forward, back, out, in) and keeps whichever lifts it most;
     // once clear it eases back. Undone at the start of the next pose step so the springs never see it
     const x0=A.rotation.x,z0=A.rotation.z,mn=(x,z)=>{A.rotation.x=x0+x;A.rotation.z=z0+z;A.updateMatrixWorld(true);GB2.makeEmpty().setFromObject(A);return GB2.min.y};
     const cur=mn(fx.x,fx.z);if(cur<-.02){let bx=0,bz=0,best=cur;for(const [dx,dz] of [[-.08,0],[.08,0],[0,.08*sg],[0,-.08*sg]]){if(Math.abs(fx.x+dx)>2.6||Math.abs(fx.z+dz)>2.6)continue;const m=mn(fx.x+dx,fx.z+dz);if(m>best+.002){best=m;bx=dx;bz=dz}}fx.x+=bx;fx.z+=bz}
     else if(cur>.08&&(fx.x||fx.z)){const nx=fx.x*.97,nz=fx.z*.97;if(mn(nx,nz)>.02){fx.x=Math.abs(nx)<.005?0:nx;fx.z=Math.abs(nz)<.005?0:nz}}
     A.rotation.x=x0+fx.x;A.rotation.z=z0+fx.z;A.updateMatrixWorld(true);if(fx.x||fx.z)(f.lfxU||(f.lfxU=[])).push([A,fx.x,fx.z])}}
   if(gap<-.03){f._lift=(f._lift||0)+(-.03-gap);P.y+=-.03-gap;if(f.pos)f.pos.y=P.y;f.o.updateMatrixWorld(true);gap=-.03}
   // a gap the engine made itself by lifting the body clear (a pose that folded a leg through the floor as it landed,
   // then relaxed) always closes again, however big; other gaps (a body laid on a car or a roof) only when small
   if(f._rt>.3&&gap>.02&&(gap<.4*Math.max(1,f.o.scale.y||1)||(f._lift||0)>.02)){const dy=Math.min(gap-.0,Math.max(.004,gap*.25),gap<.4*Math.max(1,f.o.scale.y||1)?9:f._lift);f._lift=Math.max(0,(f._lift||0)-dy);P.y-=dy;if(f.pos)f.pos.y=P.y;f.o.updateMatrixWorld(true)}(f._rp||(f._rp=P.clone())).copy(P)}}
 // held props tip up out of the floor last, once the body and its arms have settled for this frame (stage/sword.js)
 if(window.STAGE3D.propBody)for(const k of ['a','b'])window.STAGE3D.propBody(s.f[k]);if(window.STAGE3D.propFloor)for(const k of ['a','b'])window.STAGE3D.propFloor(s.f[k]);
 // CLIP-1223: swords, arms and clothes against the wearer's own body, for fighters and friends alike (stage/clip.js)
 if(S3.clipStep)S3.clipStep(s);
 // TOUCH-1225: and nobody's arms, shoulders, legs or hair inside anybody else (stage/touch.js)
 if(S3.touchStep)try{S3.touchStep(s,dt)}catch(e){if(!s.twarn){s.twarn=1;console.warn('stage touch',e)}}
 for(let i=s.POPS.length-1;i>=0;i--){const p=s.POPS[i];if(p.wait>0){if(popWait(s,p,dt))s.POPS.splice(i,1);continue}p.t+=dt;p.vy-=6*dt;p.y+=p.vy*dt;p.x+=p.vx*dt;if(p.t>1.05){p.el.remove();s.POPS.splice(i,1)}}
 if(s.tick)s.tick(dt,s.t)}
function disposeTree(o){o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material){const ML=Array.isArray(x.material)?x.material:[x.material];for(const q of ML)if(q.userData.own)q.dispose()}})}
// ---------- fighters ----------
const NOREST={};
function makeFighter(K,key,fig){const T=st.T;const f={key,fig:null,o:null,b:null,pos:new T.Vector3(),vel:new T.Vector3(),home:new T.Vector3(0,0,key==='a'?2.5:-2.5),face:key==='a'?Math.PI:0,hover:0,pose:{},spin:0,flags:{}};
 // an equipped Collection skin (stage/skins.js): a skin that IS one of the hero's forms starts the fight in that form;
 // any other skin restyles the base figure each time it is built (also when a temporary form reverts to it)
 const sk=st.cfg&&st.cfg['skin'+key.toUpperCase()],SD=sk&&S3.skins&&S3.skins[sk];if(SD&&(SD.base===fig||SD.form===fig)){f.skin=sk;if(SD.form&&S3.figs[SD.form])fig=SD.form}
 setFig(K,f,fig);if(f.def&&f.def.back)f.home.z+=(key==='a'?1:-1)*f.def.back;f.pos.copy(f.home);f.o.position.copy(f.pos);return f}
// every humanoid gets a neck: where a figure leaves a gap between the top of its torso and the bottom of its head,
// fill it with a neck in the face's skin colour (skipped when the figure already built a neck or collar there)
// shoulders: where an arm hangs off the torso with a gap (or its top sits below the torso's shoulder line), a shoulder
// block in the sleeve's colour joins them, so no arm floats beside the body. It sits on the body at the joint, so a
// raised arm still turns out of it
function addShoulders(K,o){const b=o&&o.userData&&o.userData.b;if(!b||!b.body||b.noShoulder||b.shoulders)return;b.shoulders=[];const bbOf=c=>{if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();return c.geometry.boundingBox};
 for(const a of [b.aL,b.aR]){if(!a||a.parent!==b.body)continue;let arm=null,av=0;for(const c of a.children){if(!c.isMesh||!c.geometry||c.geometry.type!=='BoxGeometry')continue;const bb=bbOf(c);const v=(bb.max.x-bb.min.x)*(bb.max.y-bb.min.y)*(bb.max.z-bb.min.z);if(v>av){av=v;arm=c}}if(!arm)continue;
  const ab=bbOf(arm),w=(ab.max.x-ab.min.x)*arm.scale.x,d=(ab.max.z-ab.min.z)*arm.scale.z,aTop=a.position.y+arm.position.y+ab.max.y*arm.scale.y,py=a.position.y,sg=Math.sign(a.position.x)||1,ax=Math.abs(a.position.x);
  let W=0,T=-1e9;for(const c of b.body.children){if(!c.isMesh||c===b.neck||Math.abs(c.rotation.x)>.3||Math.abs(c.rotation.z)>.3||Math.abs(c.position.x)>.06||!c.geometry||c.geometry.type!=='BoxGeometry'||(c.material&&c.material.transparent))continue;const bb=bbOf(c);const y0=c.position.y+bb.min.y*c.scale.y,y1=c.position.y+bb.max.y*c.scale.y;if(y1<py-.12||y0>py+.06)continue;const hw=Math.max(Math.abs(c.position.x+bb.max.x*c.scale.x),Math.abs(c.position.x+bb.min.x*c.scale.x));if(hw<.1)continue;W=Math.max(W,hw);T=Math.max(T,y1)}
  if(!W)continue;const gap=ax-w/2-W,drop=Math.max(T,py)-aTop;if(gap<-.005&&drop<.015)continue;if(gap>.14)continue;
  const x0=W-.012,x1=ax+w*.38,y1=Math.max(T,aTop,py)+.004,y0=py-w*.55;const col=arm.material&&arm.material.color?arm.material.color.getHex():0x888888;
  const sh=K.box(x1-x0,y1-y0,Math.max(d*.92,.08),col,sg*(x0+x1)/2,(y0+y1)/2,a.position.z);if(arm.material&&arm.material.map){sh.material=arm.material;const T1=arm.material.userData.tile||.4,W=[x1-x0,y1-y0,Math.max(d*.92,.08)],g=sh.geometry=sh.geometry.clone(),uv=g.attributes.uv,P=g.attributes.position,N=g.attributes.normal;/* the print keeps the size it has on the sleeve */for(let i=0;i<uv.count;i++){const nx=Math.abs(N.getX(i)),ny=Math.abs(N.getY(i));uv.setXY(i,(nx>.5?P.getZ(i):P.getX(i))/T1,(ny>.5?P.getZ(i):P.getY(i))/T1)}uv.needsUpdate=true}sh.castShadow=true;b.body.add(sh);b.shoulders.push(sh)}}
S3.addShoulders=addShoulders;
// SPECKLE GUARD (the owner 12-13, "auras model seems to be doing the speckling thing... we should have avoided this by now"):
// a stage pixel is ~3.4 cm wide (180 px tall view), so any long, thin figure part (hair lock, tattoo stripe, strap,
// trim line, strand tip) narrower than that lands on a pixel in one frame and misses it in the next: the model breaks
// into dots that flicker as it moves (a 1.5 cm stripe band shows on some frames and not others). Every part at least
// two pixels long gets its thin side widened to SPECK_MIN (rods, chains and strings, thin both ways, to SPECK_ROD), in its own geometry (scaling the mesh would be
// undone by moves that set scale). Dots (eyes, studs, buttons) are left as they are. tests/stage_speckle.cjs measures it.
const SPECK_MIN=.05,SPECK_ROD=.034,_sv=[];// bands/sheets 1.5 px, rods/chains/strings one full pixel
function despeck(o){if(!o||o.userData.despeck)return;o.userData.despeck=1;o.updateMatrixWorld(true);const T=THREE;const ax=_sv.length?_sv:(_sv.push(new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()),_sv);
 o.traverse(m=>{if(m.isMesh)m.userData.figPart=1;if(!m.isMesh||m.isInstancedMesh||m.userData.speckOK)return;const g=m.geometry;if(!g||!g.attributes||!g.attributes.position)return;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,sz=bb.getSize(ax[3]);
  const e=m.matrixWorld.elements,ws=[Math.hypot(e[0],e[1],e[2]),Math.hypot(e[4],e[5],e[6]),Math.hypot(e[8],e[9],e[10])];const w=[sz.x*ws[0],sz.y*ws[1],sz.z*ws[2]];
  if(Math.max(w[0],w[1],w[2])<2*SPECK_MIN)return;const thin=w.filter(x=>x<SPECK_MIN).length,mn=thin>=2?SPECK_ROD:SPECK_MIN;const k=[1,1,1];let any=false;for(let a=0;a<3;a++)if(w[a]>1e-5&&w[a]<mn){k[a]=mn/w[a];any=true}if(!any)return;
  const c=bb.getCenter(ax[0]);const G=g.clone();G.translate(-c.x,-c.y,-c.z).scale(k[0],k[1],k[2]).translate(c.x,c.y,c.z);G.computeBoundingBox();G.computeBoundingSphere();m.geometry=G})}
S3.despeck=despeck;
// a part that sits on a bigger one and sticks out past its face by less than a stage pixel (a belt a hair wider than
// the waist, an armour plate or decal raised a centimetre) shows that sliver as a one-pixel line of its side or top face
// on some frames and not others: the same flicker as a thin stripe. Such a lip is pulled back to the face it sits on
// (+2 mm, so the two never z-fight); anything raised a full pixel or more keeps its depth. Both parts must be plain
// boxes, unrotated, under the same parent; mesh.userData.lipOK keeps a part as built. (the owner 12-14, "no character
// speckling ever")
const LIP_MIN=.0025,LIP_MAX=.03;
function unlip(o){const T=THREE,by=new Map();
 o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||m.userData.speckOK||m.userData.lipOK||!m.parent||!m.geometry||m.geometry.type!=='BoxGeometry')return;const r=m.rotation;if(Math.abs(r.x)>1e-3||Math.abs(r.y)>1e-3||Math.abs(r.z)>1e-3)return;
  const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox,p=m.position,sc=m.scale;
  const lo=[p.x+bb.min.x*sc.x,p.y+bb.min.y*sc.y,p.z+bb.min.z*sc.z],hi=[p.x+bb.max.x*sc.x,p.y+bb.max.y*sc.y,p.z+bb.max.z*sc.z];
  for(let a=0;a<3;a++)if(lo[a]>hi[a]){const t=lo[a];lo[a]=hi[a];hi[a]=t}
  if(!by.has(m.parent))by.set(m.parent,[]);by.get(m.parent).push({m,lo,hi,v:(hi[0]-lo[0])*(hi[1]-lo[1])*(hi[2]-lo[2])})});
 for(const L of by.values()){if(L.length<2)continue;L.sort((x,y)=>y.v-x.v);
  for(let i=1;i<L.length;i++){const A=L[i];let lo=A.lo.slice(),hi=A.hi.slice(),ch=false;
   const lo0=A.lo,hi0=A.hi;
   for(let j=0;j<i;j++){const B=L[j];if(B.v<A.v*1.5)continue;
    // A must sit on B: mostly inside B across the face (measured on A as built, so the order of the axes doesn't matter)
    const ov=k=>Math.max(0,Math.min(hi0[k],B.hi[k])-Math.max(lo0[k],B.lo[k]))/Math.max(1e-6,hi0[k]-lo0[k]);
    for(let a=0;a<3;a++){const b1=(a+1)%3,b2=(a+2)%3;if(ov(b1)<.5||ov(b2)<.5)continue;
     // a pull never turns a solid part into a thin band (a belt hanging past the vest's hem keeps its height); plates and
     // decals, thin along this axis to begin with, just sink to the face they're on
     const len=hi0[a]-lo0[a],okLen=n=>len<.06||n>=.06;
     const dH=hi0[a]-B.hi[a],dL=B.lo[a]-lo0[a];
     if(dH>LIP_MIN&&dH<LIP_MAX&&lo0[a]<B.hi[a]-.004&&okLen(B.hi[a]+.002-lo[a])){hi[a]=Math.min(hi[a],B.hi[a]+.002);ch=true}
     if(dL>LIP_MIN&&dL<LIP_MAX&&hi0[a]>B.lo[a]+.004&&okLen(hi[a]-(B.lo[a]-.002))){lo[a]=Math.max(lo[a],B.lo[a]-.002);ch=true}}}
   ch=false;for(let a=0;a<3;a++)if(hi[a]!==hi0[a]||lo[a]!==lo0[a])ch=true;
   if(!ch)continue;const m=A.m,G=m.geometry.clone(),P=G.attributes.position,p=m.position,sc=m.scale;G.computeBoundingBox();const gb=G.boundingBox,mn=[gb.min.x,gb.min.y,gb.min.z],mx=[gb.max.x,gb.max.y,gb.max.z],pp=[p.x,p.y,p.z],ss=[sc.x,sc.y,sc.z];
   for(let a=0;a<3;a++){if(Math.abs(ss[a])<1e-6)continue;const l=(lo[a]-pp[a])/ss[a],h=(hi[a]-pp[a])/ss[a],nl=Math.min(l,h),nh=Math.max(l,h);
    const D=P.array,it=P.itemSize;for(let v=0;v<P.count;v++){const c=D[v*it+a];if(Math.abs(c-mx[a])<1e-6)D[v*it+a]=nh;else if(Math.abs(c-mn[a])<1e-6)D[v*it+a]=nl}}
   P.needsUpdate=true;G.computeBoundingBox();G.computeBoundingSphere();m.geometry=G;A.lo=lo;A.hi=hi}}}
S3.unlip=unlip;

function addNeck(K,o){despeck(o);if(!o.userData.unlip){o.userData.unlip=1;unlip(o)}addShoulders(K,o);const b=o&&o.userData&&o.userData.b;if(!b||!b.head||!b.body||b.noNeck||b.neck||b.head.parent!==b.body)return;const bbOf=c=>{if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();return c.geometry.boundingBox};
 let face=null,fv=0;const hs=[];for(const c of b.head.children){if(!c.isMesh)continue;const bb=bbOf(c);const v=(bb.max.x-bb.min.x)*(bb.max.y-bb.min.y)*(bb.max.z-bb.min.z)*c.scale.x*c.scale.y*c.scale.z;hs.push([c,v,c.position.y+bb.min.y*c.scale.y]);if(v>fv)fv=v}
 // the face: of the big head pieces, the one reaching lowest (a helmet or hair cap sits higher than the face)
 let lo=1e9;for(const [c,v,y] of hs)if(v>fv*.35&&y<lo-.005){lo=y;face=c}if(!face)return;
 const fb=bbOf(face),bot=b.head.position.y+face.position.y+fb.min.y*face.scale.y;let top=-1e9;const ms=[];
 for(const c of b.body.children){if(!c.isMesh||Math.abs(c.rotation.x)>.3||Math.abs(c.rotation.z)>.3)continue;const bb=bbOf(c);ms.push([c,bb]);const w=(bb.max.x-bb.min.x)*c.scale.x;if(w<.2||Math.abs(c.position.x)>.05)continue;top=Math.max(top,c.position.y+bb.max.y*c.scale.y)}
 const gap=bot-top;if(top<-1e8||gap<.025||gap>.45)return;const mid=top+gap/2;
 for(const [c,bb] of ms){if(Math.abs(c.position.x)<.06&&c.position.y+bb.min.y*c.scale.y<mid&&c.position.y+bb.max.y*c.scale.y>mid)return}
 const fw=(fb.max.x-fb.min.x)*face.scale.x,fd=(fb.max.z-fb.min.z)*face.scale.z,nw=Math.min(.16,Math.max(.07,fw*.38)),nd=Math.min(.15,Math.max(.065,fd*.36));
 const n=K.box(nw,gap+.05,nd,face.material.color.getHex(),b.head.position.x,mid,b.head.position.z+face.position.z-.01);n.castShadow=true;b.body.add(n);b.neck=n}
S3.addNeck=addNeck;
function setFig(K,f,fig){const old=f.o;const def=S3.figs[fig]||S3.figs._missing;const o=def.build(K);{const SD=f.skin&&S3.skins&&S3.skins[f.skin];if(SD&&SD.mod&&(SD.on||SD.base)===fig)try{S3.figBuild=(S3.figBuild||0)+1;try{SD.mod(K,o,o.userData.b||{})}finally{S3.figBuild--}}catch(e){console.warn('stage skin',f.skin,e)}}addNeck(K,o);o.userData.fighter=1;o.traverse(m=>{if(m.isMesh){m.receiveShadow=false;
  // only parts big enough to show in the shadow cast one (eyes, buttons, studs, hair tips and trim drew a second time in the
  // shadow pass for nothing: a detailed fighter has hundreds of them, which is what dropped the frame rate on busy stages)
  const gm=m.geometry;if(gm&&!gm.boundingSphere)gm.computeBoundingSphere();const sc=Math.max(m.scale.x,m.scale.y,m.scale.z);m.castShadow=!gm||!gm.boundingSphere||gm.boundingSphere.radius*sc>.07}});
 f.fig=fig;f.def=def;f.o=o;f.b=o.userData.b||{};f.h=def.height||1.8;if(old){o.position.copy(old.position);o.rotation.copy(old.rotation);
  // a form change keeps the pose it was in (arms, legs, torso, head and their spring speeds), so the new body carries on the
  // motion instead of snapping to its build pose for a frame
  const ob=old.userData.b||{};for(const n of ['body','head','aR','aL','aRf','aLf','lL','lR']){const A=ob[n],B=f.b[n];if(!A||!B)continue;B.rotation.x=A.rotation.x;B.rotation.y=A.rotation.y;B.rotation.z=A.rotation.z;for(const k in A.userData)if(k.startsWith('sv_'))B.userData[k]=A.userData[k]}
  for(const k of ['thS','thV','crS'])if(ob[k]!=null)f.b[k]=ob[k];
  st.scene.remove(old);disposeTree(old)}else o.rotation.y=f.face;st.scene.add(o)}
S3.setFig=(key,fig)=>{if(st)setFig(st.K,st.f[key],fig)};
// story hooks (e.g. Kaido turning into his Hybrid form at half health): S3.hook(name,key) runs S3.hooks[name](K,fighter)
S3.hooks={};S3.hook=(name,key)=>{if(st&&S3.hooks[name])S3.hooks[name](st.K,st.f[key],st.f[key==='a'?'b':'a'])};
S3.figOf=key=>st&&st.f[key].fig;
S3.reach=(f,arm,fn,dur)=>{if(!f||!st)return;(f._rch||(f._rch={}))[arm]={fn,until:st.t+dur}};
// a point on the other body for a reach: 'head' (brow/face), 'shoulder' / 'elbow' / 'wrist' (the side nearer the
// grabber's reaching shoulder when arm is given), 'chest', 'waist' (belt). Returns a function, so the hand follows the body as it moves.
S3.grabAt=(me,foe,part,off,arm)=>()=>{const b=foe&&foe.b;if(!b||foe.flags&&foe.flags.gone&&!foe.flags.fin||!foe.o.visible)return null;const T=window.THREE;foe.o.updateMatrixWorld(true);
 if(part==='head'&&b.head)return b.head.localToWorld(new T.Vector3(0,.1,.1));
 if(part==='chest'||part==='waist'||!b.aL||!b.aR){const h=foe.h||1.8;const q=foe.o.localToWorld(new T.Vector3(0,h*(part==='waist'?.5:.68),.12));if(off)q.add(off);return q}
 const pa=b.aL.getWorldPosition(new T.Vector3()),pb=b.aR.getWorldPosition(new T.Vector3());const rf=arm&&me.b&&me.b[arm]?me.b[arm].getWorldPosition(new T.Vector3()):me.pos;const a=pa.distanceToSquared(rf)<pb.distanceToSquared(rf)?'aL':'aR';
 const q=part==='shoulder'?b[a].localToWorld(new T.Vector3(0,.04,0)):part==='wrist'&&b[a+'f']?b[a+'f'].localToWorld(new T.Vector3(0,-.22,0)):(b[a+'f']||b[a]).getWorldPosition(new T.Vector3());if(off)q.add(off);return q};
const PIV=new (window.THREE?THREE.Vector3:Object)();const GBX=window.THREE?new THREE.Box3():null,GB2=window.THREE?new THREE.Box3():null,GB3=window.THREE?new THREE.Box3():null;const K0=s=>s.K;
function fighterStep(f,dt){const s=st;
 // knocked out at the end of the fight: flies off the stage tumbling, nothing pulls it back home
 if(f.flags.gone){if(f.flags.fin){poseStep(f,dt);return}f.vel.y-=5*dt;f.pos.addScaledVector(f.vel,dt);f.o.position.copy(f.pos);f.o.rotation.x+=f.spin*dt;f.o.rotation.z+=dt*4;if(f.pos.length()>40)f.o.visible=false;return}
 // a quick jump (back to the start spot after a move, the owner: never a slow backwards walk): an arc from one spot to another
 if(f.hop){const h=f.hop;h.t+=dt;const k=Math.min(1,h.t/h.d),e=k*k*(3-2*k);f.pos.lerpVectors(h.from,h.to,e);f.pos.y=Math.sin(k*Math.PI)*h.h;f.vel.set(0,0,0);if(k>=1){f.hop=null;f.pos.y=0;K0(s).pose(f,{crouch:.12},.12)}}
 else{
 if(f.hover){f.vel.y+=((f.hover-f.pos.y)*14-f.vel.y*5)*dt}else f.vel.y-=9.8*dt;
 f.pos.addScaledVector(f.vel,dt);
 if(f.pos.y<=0){f.pos.y=0;if(f.vel.y<-3)dust(f.pos,3,.18);f.vel.y=0;f.spin=0;f.vel.x*=Math.exp(-7*dt);f.vel.z*=Math.exp(-7*dt);
  const bz=f.home.z-f.pos.z,bx=f.home.x-f.pos.x,dd=Math.hypot(bx,bz);if(!(f.flags.hold>s.t)){if(f.flags.hold)delete f.flags.hold;
   // the fight is over: the winner stays where the finisher left them (the owner 12-12: no walking back to the start spot
   // onto the body) - that spot becomes home
   // and a fighter whose next queued move is another close attack stays up close (no hop back just to rush in again)
   if(f.won){f.home.set(f.pos.x,0,f.pos.z)}else if(chainHere(f)){}else if(dd>.45&&Math.hypot(f.vel.x,f.vel.z)<1.6)S3.hopTo(f,f.home);else if(dd>.04&&Math.hypot(f.vel.x,f.vel.z)<1.6){const sp=Math.min(4,dd*8);f.vel.z=bz/dd*sp;f.vel.x=bx/dd*sp}}}
 f.pos.z=Math.max(-6,Math.min(6,f.pos.z));f.pos.x=Math.max(-3.6,Math.min(3.6,f.pos.x));}
 f.o.position.copy(f.pos);f.o.rotation.x+=f.spin*dt;if(f.pos.y<=0&&!f.hop&&f.o.rotation.x!==0&&!f.flags.flip){f.o.rotation.x*=Math.exp(-12*dt);if(Math.abs(f.o.rotation.x)<.01)f.o.rotation.x=0}
 // flips, cartwheels and tumbles turn round the middle of the body, not the feet (else he swings down through the ground)
 if(f.o.rotation.x||f.o.rotation.z){const H=f.h*.5,v=PIV.set(0,H,0).applyQuaternion(f.o.quaternion);f.o.position.x-=v.x;f.o.position.y+=H-v.y;f.o.position.z-=v.z}
 // between moves, on the ground, the fighter turns back to face the foe (a move that spun or sidestepped him never leaves him facing the wrong way)
 if(!f.won&&!f.hop&&f.pos.y<=0&&!(f.flags.hold>s.t)&&!((f.busy||0)>s.t)&&!f.flags.flip&&f.face!=null){const dl=((f.face-f.o.rotation.y)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;if(Math.abs(dl)>.002)f.o.rotation.y+=dl*(1-Math.exp(-8*dt));else f.o.rotation.y=f.face}
 poseStep(f,dt)}
// the body's pose (arms, legs, crouch, lean, look) eases toward f.pose; also runs for a finished loser lying where he fell
// two-bone arm solve in the figure's own frame: returns [pitch, abduction, elbow] putting the hand at world point P
const _ik={};function solveArm(f,a,P){const b=f.b,S=b[a],E=b[a+'f'];if(!S||!E)return null;const T=window.THREE;if(!_ik.v){_ik.v=new T.Vector3();_ik.w=new T.Vector3();_ik.m=new T.Matrix4();_ik.bx=new T.Box3()}
 f.o.updateMatrixWorld(true);if(!S.userData.ikL){const ex=S.rotation.x,ez=S.rotation.z,fx=E.rotation.x;S.rotation.set(0,S.rotation.y,0);E.rotation.x=0;f.o.updateMatrixWorld(true);const sh=S.getWorldPosition(new T.Vector3()),el=E.getWorldPosition(new T.Vector3());
  const bx=new T.Box3().setFromObject(E);S.userData.ikL=[sh.distanceTo(el),Math.max(.12,el.y-bx.min.y-.03)];S.rotation.x=ex;S.rotation.z=ez;E.rotation.x=fx;f.o.updateMatrixWorld(true)}
 const [A,B]=S.userData.ikL;const sh=S.getWorldPosition(_ik.v);_ik.m.copy(f.o.matrixWorld).invert();const d=_ik.w.copy(P).applyMatrix4(_ik.m).sub(sh.clone().applyMatrix4(_ik.m));const sc=f.o.scale.x||1;d.divideScalar(sc);
 let L=d.length();if(L<1e-3)return null;const Lc=Math.min(A+B-1e-3,Math.max(Math.abs(A-B)+1e-3,L));const u=d.clone().divideScalar(L);
 const el=Math.PI-Math.acos(Math.max(-1,Math.min(1,(A*A+B*B-Lc*Lc)/(2*A*B)))),be=Math.acos(Math.max(-1,Math.min(1,(A*A+Lc*Lc-B*B)/(2*A*Lc))));
 const tz=Math.asin(Math.max(-1,Math.min(1,u.x))),tx=Math.atan2(-u.z,-u.y);return [tx+be,tz,-el]}
S3.solveArm=solveArm;
// the same for a summoned figure (a friend, a Stand, a zombie: anything with o, b and pose): its hand goes to fn()'s point
S3.reachN=(K,n,arm,fn,dur)=>{if(!n||!n.o||!n.b)return;K.add(K.group(),(e)=>{if(!n.o.parent||n.gone)return false;let P=null;try{P=fn()}catch(err){}
 if(P){const ik=solveArm(n,arm,P);if(ik){n.pose=n.pose===REST_N?{}:n.pose||{};n.pose[arm]=ik[0];n.pose[arm+'z']=ik[1];n.pose[arm+'f']=ik[2]}}return e.t<dur})};const REST_N={};
function poseStep(f,dt){const s=st;if(window.STAGE3D&&window.STAGE3D.bladeUnguard){if(window.STAGE3D.propUnfloor)window.STAGE3D.propUnfloor(f);if(window.STAGE3D.propUnbody)window.STAGE3D.propUnbody(f);window.STAGE3D.bladeUnguard(f);window.STAGE3D.armUnground(f)}rxUndo(f);
 const b=f.b,p=f.pose,k=1-Math.exp(-(f.prate||14)*dt),t=s.t,w=Math.min(60,2.15*(f.prate||14));// w: spring rate with the same settle time as the old exponential ease, capped so even a 'snap' key takes a few frames (no one-frame jumps)
 const RP=f.def.rest||NOREST;// a figure's own resting arms (def.rest), e.g. a heavy-built giant whose arms hang clear of its flanks
 const air=f.pos.y>.02&&!f.hover&&!f.flags.fin;
 // gait from how far the body really travelled this frame (moves often slide the root directly with zero velocity, which
 // left the legs still and the feet skating): the stride phase advances with distance, so each foot is down while the
 // body passes over it (planted feet), and faster runs take longer, higher strides (the owner 12-12: natural, exaggerated motion)
 if(!f._lp)f._lp=f.pos.clone();const mv=Math.hypot(f.pos.x-f._lp.x,f.pos.z-f._lp.z);f._lp.copy(f.pos);const spd=dt>0&&mv<1.5?Math.max(Math.hypot(f.vel.x,f.vel.z),mv/dt):0;
 f._gs=(f._gs||0)+(spd-(f._gs||0))*Math.min(1,dt*10);const walk=Math.min(1,f._gs/1.6),SL=.42*(f.h||1.8)/1.8;f._gp=((f._gp||0)+Math.min(24,f._gs/SL*Math.PI)*dt)%(Math.PI*2);const gA=(.45+.3*Math.min(1,f._gs/5))*walk,gS=Math.sin(f._gp);
 // foot planting (the owner 12-13): past the speed a stride can keep up with, a lunge or dash stops cycling the legs (the feet
 // would skate) and goes into a dash: lead leg forward, back leg trailing, body pitched into it and carried a hand's
 // width off the floor, so no foot is on the ground while the body flies forward; it settles back as the dash slows
 const dsT=(air||f.flags.fin||f.hover)?0:Math.max(0,Math.min(1,(f._gs-4)/3));f._ds=(f._ds||0)+(dsT-(f._ds||0))*Math.min(1,dt*(dsT>(f._ds||0)?30:9));const ds=f._ds,gK=1-ds;
 // LOOK3-1217 footsteps: each time a foot comes down during a real walk or run (not a dash, not in the air) the page hears it
 {const fs=gS>=0;if(fs!==f._fsS){f._fsS=fs;if(walk>.55&&ds<.3&&!air&&!f.flags.gone&&!s.rm&&S3.onStep)try{S3.onStep(f.key,f._gs)}catch(e){}}}
 // anticipation + weight shift (the owner 12-12, "exaggerated natural ranges of motion"): when a move snaps an arm to a new key
 // far from the old one (a punch thrown, a staff raised), the arm first draws back a little against the swing - the
 // wind-up (only when the move hasn't already drawn it back itself) - before the spring carries it through and past the key; the torso turns into the blow and leans after it,
 // so the weight visibly goes behind the arm instead of the arm swinging on a still body
 if(!f._at){f._at={};f._wu={}}for(const a of ['aL','aR'])if(b[a]){const tg=p[a]??null,o=f._at[a];if(tg!=null&&o!=null&&!f.flags.fin&&!s.rm){const d=tg-o;if(Math.abs(d)>.9&&-Math.sign(d)*o<.5){const ws=Math.min(1,(Math.abs(d)-.9)/1.2+.4);f._wu[a]={until:t+.045,tg:b[a].rotation.x-Math.sign(d)*.45*ws};
   if(b.body&&p.twist==null){const bu=b.body.userData;bu.sv_y=(bu.sv_y||0)+(a==='aR'?-1:1)*Math.sign(-d)*w*.09*ws}if(b.body&&p.lean==null&&d<0){const bu=b.body.userData;bu.sv_x=(bu.sv_x||0)+w*.06*ws}}}f._at[a]=tg;if(f._wu[a]&&(t>=f._wu[a].until||tg==null))f._wu[a]=null}
 // landing: a body coming down hard soaks it up in the knees (the hips dip and come back), instead of stopping dead
 if(b.lLk){const wasAir=f._wa;f._wa=air;if(wasAir&&!air&&(f._vy||0)<-2.5&&!f.flags.fin){b.thV=(b.thV||0)+Math.min(9,-(f._vy)*1.3)}f._vy=f.vel.y}
 // arms swing against the legs while running (only when the move doesn't place them)
 // hand-target IK (the owner 12-13: grabs and grips must land on what they hold): S3.reach(f,arm,fn,dur) makes that arm's hand
 // go to the world point fn() returns: a two-bone solve (shoulder pitch/abduction + elbow bend) whose result replaces
 // the move's keys for that arm, so the arm still eases there on the same springs
 const RCH=f._rch;if(RCH)for(const a of ['aL','aR']){const r=RCH[a];if(!r)continue;if(s.t>r.until||f.flags.gone){if(r.set){delete p[a];delete p[a+'z'];delete p[a+'f']}delete RCH[a];continue}let P=null;try{P=r.fn()}catch(e){}if(!P)continue;const ik=solveArm(f,a,P);if(ik){p[a]=ik[0];p[a+'z']=ik[1];p[a+'f']=ik[2];r.set=1}}
 for(const a of ['aL','aR'])if(b[a]){sprO(b[a],'x',f._wu[a]?f._wu[a].tg:p[a]??((RP[a]??0)+(air?0:(a==='aL'?1:-1)*gS*gA*.8)),w,dt);sprO(b[a],'z',p[a+'z']??RP[a+'z']??0,w,dt);spr(b[a],'y',p[a+'y']??0,w,dt);const fa=b[a+'f'];if(fa)sprO(fa,'x',p[a+'f']??RP[a+'f']??0,w,dt)}

 if(b.lL&&!b.lLk){spr(b.lL,'x',p.lL??(air?-.5:gS*gA*gK-.95*ds),w,dt);spr(b.lR,'x',p.lR??(air?.3:-gS*gA*gK+.75*ds),w,dt)}
 if(b.lL){spr(b.lL,'z',p.lLz??0,w,dt);spr(b.lR,'z',p.lRz??0,w,dt)}
 // figures with knees (b.lLk/b.lRk shin groups): the hips drop with the crouch and the knees bend so the feet stay planted
 // (two equal segments: thigh tips forward by acos(d/H), the knee folds back by twice that, the foot levels out again)
 // the crouch itself eases at the same rate as the limbs (body, hips and knees all use the one smoothed value), and the
 // thigh/knee bend is set exactly from it every frame, so the feet stay on the floor even through a fast drop
 if(b.lLk){if(b.hipY0==null){b.hipY0=b.lL.position.y;
   // the real leg: thigh = hip to knee, shin = knee to the sole (measured once, standing straight)
   const L0=b.lL,r0=L0.rotation.x,k0=b.lLk.rotation.x;L0.rotation.x=0;b.lLk.rotation.x=0;f.o.updateMatrixWorld(true);const bx=new THREE.Box3().setFromObject(L0),hy=L0.getWorldPosition(new THREE.Vector3()).y;L0.rotation.x=r0;b.lLk.rotation.x=k0;
   // footwear a costume hung on the shin (sandals, soles, toe caps) moves to the foot, so it levels with the foot instead of
   // tipping its toe into the floor when the knee bends
   for(const [kk,fk] of [['lLk','lLft'],['lRk','lRft']]){const kn=b[kk],ft=b[fk];if(!kn||!ft)continue;for(const m of kn.children.slice())if(m!==ft&&m.isMesh&&m.position.y<ft.position.y+.07)ft.attach(m)}
   b.legA=Math.abs(b.lLk.position.y)||b.legH/2;b.legB=Math.max(.1,(hy-bx.min.y)-b.legA)}
  const H=b.legA+b.legB,A=b.legA,B=b.legB;{// the knee rides a critically damped spring on the thigh angle, and the hip drop follows from it exactly:
   // smoothing the drop itself snapped the knees (~.8 rad in the first frame of a crouch, since the bend grows like the root of
   // the drop); this way the knees start bending gently, the hips sink in step and the feet stay planted. Same settle time as the limbs,
   // but never faster than a body can drop its weight (a snappy arm rate doesn't fling the hips down)
   const T0=Math.min(H*.6,Math.max(0,(p.crouch||0)+(f.rx&&f.rx.R.kn?f.rx.R.kn*.35*rxEnv(f):0))),D0=H-T0,tt=Math.acos(Math.max(-1,Math.min(1,(A*A+D0*D0-B*B)/(2*A*D0)))),w=Math.min(40,2.15*(f.prate||14)),e=(b.thS??0)-tt,v=b.thV||0,ex=Math.exp(-w*dt),q=v+w*e;
   b.thS=Math.max(0,tt+(e+q*dt)*ex);b.thV=(v-w*q*dt)*ex;const sn=A*Math.sin(b.thS);b.crS=Math.max(0,H-(A*Math.cos(b.thS)+Math.sqrt(Math.max(0,B*B-sn*sn))))}
  const c=b.crS,th1=b.thS,th2=Math.asin(Math.max(-1,Math.min(1,A*Math.sin(th1)/B))),th=th1;
  const tg={lL:p.lL??(air?-.5:gS*gA*gK-.95*ds),lR:p.lR??(air?.3:-gS*gA*gK+.75*ds)};
  for(const l of ['lL','lR']){const L=b[l];L.position.y=b.hipY0-c;{const u=L.userData,e=(u.base??0)-tg[l],v=u.baseV||0,ex=Math.exp(-w*dt),q=v+w*e;u.base=tg[l]+(e+q*dt)*ex;u.baseV=(v-w*q*dt)*ex}L.rotation.x=L.userData.base-th;const kn=b[l+'k'];if(p[l+'k']!=null)spr(kn,'x',p[l+'k'],w,dt);else{kn.rotation.x=th1+th2;kn.userData.sv_x=0}const ft=b[l+'ft'];if(ft)ft.rotation.x=-(L.rotation.x+kn.rotation.x)*(air?.6:1)}}
 if(ds>.01)f.o.position.y+=.12*ds*(f.h||1.8)/1.8;
 if(b.body){sprO(b.body,'x',p.lean??(.35*ds),w,dt,.7);sprO(b.body,'y',p.twist??0,w,dt,.7);if(b.body.userData.y0==null)b.body.userData.y0=b.body.position.y;b.body.position.y=b.body.userData.y0+Math.sin(t*3+(f.key==='b'?1:0))*.012+(b.lLk?-(b.crS||0):(p.crouch?-p.crouch:0))}
 if(b.head&&(p.look!=null||b.head.rotation.x))spr(b.head,'x',p.look??0,w,dt);
 // badly hurt (last stage of battle damage): shoulders heave, a slight stoop and an occasional sway on his feet
 if(f.dmg>=3&&b.body&&p.lean==null&&!f.won){b.body.rotation.x+=(.16+Math.sin(t*5.5)*.05-b.body.rotation.x)*k;b.body.position.y-=.03+Math.abs(Math.sin(t*5.5))*.02;b.body.rotation.z=Math.sin(t*1.3)*.04}else if(b.body&&b.body.rotation.z)b.body.rotation.z*=.9;
 if(f.def.idle)f.def.idle(f,t,dt);
 if(b.skinIdle)try{b.skinIdle(f,t,dt)}catch(e){b.skinIdle=null}
 rxApply(f);
 // coat tails / skirt flaps (b.flaps: {g pivot group, ax 'x' (front/back flap, sg +1 back, -1 front) or 'z' (side flap,
 // sg = side), len}): they hang plumb whatever the torso does, and spread out over the floor when the hips drop low
 if(b.flaps&&b.body){f.o.updateMatrixWorld(true);const ln=b.body.rotation.x,tw=b.body.rotation.z||0;
  // a body lying on the ground: the flaps lie along it (hanging plumb would prop the whole body up on its coat - the owner 12-11)
  const wu=Math.min(1,Math.max(0,(f.o.matrixWorld.elements[5]/(f.o.scale.y||1)-.3)/.4));for(const F of b.flaps){const wy=F.g.getWorldPosition(_fv).y,al=wy-F.len<.04?Math.acos(Math.min(1,Math.max(-1,(wy-.04)/F.len)))+.02:0;
  if(F.ax==='p')F.g.rotation.x=F.sg*al*wu;else if(F.ax==='x')F.g.rotation.x=(-ln+F.sg*al+Math.sin(t*2+F.sg)*.02)*wu;else{F.g.rotation.x=-ln*wu;F.g.rotation.z=(-tw+F.sg*al)*wu}}}}
const _fv=new (window.THREE?THREE.Vector3:Object)();
// hit reaction layer: an impulse response (w t e^(1-w t): rises over ~.1 s, peaks at 1, settles over ~.5 s) added on top of the
// sprung pose each frame and taken off again at the start of the next, so the springs and the move's own keys never see it
function rxEnv(f){const r=f.rx;if(!r)return 0;const x=(st.t-r.t0)*r.w;if(x>6){f.rx=null;return 0}return x*Math.exp(1-x)*r.amp}
function rxApply(f){const r=f.rx,b=f.b;f.rxU=null;const e=rxEnv(f);if(!e)return;const U=f.rxU=[];const R=r.R;
 const add=(o,ax,D)=>{if(!o||!D)return;const d=D*e;o.rotation[ax]+=d;U.push([o,ax,d])};
 add(b.head,'x',R.head);add(b.body,'x',R.lean);add(b.body,'y',R.twist&&R.twist*r.sg);add(b.aR,'x',R.aR);add(b.aL,'x',R.aL);add(b.aR,'z',R.aRz);add(b.aL,'z',R.aLz);add(b.aRf,'x',R.aRf);add(b.aLf,'x',R.aLf);add(b.head,'y',R.look&&R.look*r.sg)}
function rxUndo(f){if(f.lfxU){for(const [A,x,z] of f.lfxU){A.rotation.x-=x;A.rotation.z-=z}f.lfxU=null}if(!f.rxU)return;for(const [o,ax,d] of f.rxU)o.rotation[ax]-=d;f.rxU=null}
// critically damped spring toward a pose target (exact step): a joint starts moving gently, speeds up and settles without
// overshoot, instead of the old exponential ease that jumped at full speed in the very first frame of every new pose.
// The velocity lives in userData.sv_<axis>; anything else that sets the rotation directly just leaves the spring to catch up.
// the same spring slightly under-damped (zeta .62, ~8% overshoot): arms and torso swing a touch past each key and
// settle back (follow-through), so moves read with weight and snap at pixel size (the owner 12-12: exaggerated natural motion)
function sprO(o,ax,tg,w,dt,z=.62){const u=o.userData,kv='sv_'+ax;let x=o.rotation[ax],v=u[kv]||0;const n=Math.max(1,Math.ceil(w*dt/.3)),h=dt/n;for(let i=0;i<n;i++){v+=(-w*w*(x-tg)-2*z*w*v)*h;x+=v*h}o.rotation[ax]=x;u[kv]=v}
function spr(o,ax,tg,w,dt){const u=o.userData,kv='sv_'+ax,e=o.rotation[ax]-tg,v=u[kv]||0,ex=Math.exp(-w*dt),q=v+w*e;o.rotation[ax]=tg+(e+q*dt)*ex;u[kv]=(v-w*q*dt)*ex}
// FLICKER-1219 (the owner 12-19: "textures are flickering on the namek stage in the background if we could make sure thats not
// happening elsewhere"). When two flat faces of different colours lie in the same plane and overlap (a grass patch on a
// grass patch, a door over a window, a plank on a plank), the depth test can't pick one, so as the camera leans the screen
// shows one, then the other, and the patch blinks. After a ground is built this finds every such pair among its boxes and
// planes and moves the later piece (the one laid on top) 2 mm off the shared plane, which nobody can see but settles the
// depth for good. tests/stage_flicker.cjs checks every ground afterwards.
function unfight(s,moved){const T=s.T,BOX=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(n=>{const a=n.findIndex(v=>v!==0),u=(a+1)%3,v=(a+2)%3,c=[];
  for(const [su,sv] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const q=[0,0,0];q[a]=n[a]*.5;q[u]=su*.5;q[v]=sv*.5;c.push(q)}return {n,c}}),
 PLANE=[{n:[0,0,1],c:[[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]]}];
 const pieces=[],faces=[],M=new T.Matrix4(),W=new T.Matrix4(),pre=new T.Matrix4(),col=new T.Color(),va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3();
 const key=mt=>!mt?'':(mt.color?mt.color.getHex():'')+(mt.map?':m'+mt.map.id:'');
 // faces turned away from the camera are never drawn, so they can't blink
 const v=S3.view,toCam=new T.Vector3(Math.cos(v.pitch)*Math.sin(v.yaw),Math.sin(v.pitch),Math.cos(v.pitch)*Math.cos(v.yaw));
 s.world.traverse(m=>{if(!m.isMesh||!m.geometry)return;const g=m.geometry,P=g.parameters;let unit;
  if(g.type==='BoxGeometry'){pre.makeScale(P.width,P.height,P.depth);unit=BOX}else if(g.type==='PlaneGeometry'){pre.makeScale(P.width,P.height,1);unit=PLANE}else return;
  const n=m.isInstancedMesh?m.count:1;for(let i=0;i<n;i++){if(m.isInstancedMesh){m.getMatrixAt(i,M);W.multiplyMatrices(m.matrixWorld,M).multiply(pre)}else W.multiplyMatrices(m.matrixWorld,pre);
   let ic=null;if(m.isInstancedMesh&&m.instanceColor){m.getColorAt(i,col);ic=col.getHex()}
   const pc={m,i:m.isInstancedMesh?i:-1,lvl:0,id:m.id+'/'+i};pieces.push(pc);
   for(let k=0;k<unit.length;k++){const mt=Array.isArray(m.material)?m.material[unit===BOX?k:0]:m.material;if(!mt||mt.visible===false)continue;
    const pts=unit[k].c.map(q=>new T.Vector3(q[0],q[1],q[2]).applyMatrix4(W));va.subVectors(pts[1],pts[0]);vb.subVectors(pts[3],pts[0]);const nn=new T.Vector3().crossVectors(va,vb);
    if(nn.lengthSq()<1e-10)continue;nn.normalize();vc.set(unit[k].n[0],unit[k].n[1],unit[k].n[2]).transformDirection(W);if(nn.dot(vc)<0)nn.negate();if(nn.dot(toCam)<-.1)continue;
    const c=(ic!==null?ic+'/':'')+key(mt);faces.push({pc,n:nn,d:nn.dot(pts[0]),pts,c})}}});
 if(faces.length>60000)return 0;
 // planes: same facing (to ~0.3 degrees) and within .5 mm (depth is exact to a few hundredths of a mm, so farther apart is settled)
 const bins=new Map();for(const f of faces){const nk=Math.round(f.n.x*200)+','+Math.round(f.n.y*200)+','+Math.round(f.n.z*200);f.nk=nk;f.db=Math.floor(f.d*1000);const k=nk+'|'+f.db;(bins.get(k)||bins.set(k,[]).get(k)).push(f)}
 const clip=(a,b)=>{let out=a;for(let i=0;i<b.length&&out.length;i++){const [ax,ay]=b[i],[bx,by]=b[(i+1)%b.length],inp=out;out=[];const sd=p=>(bx-ax)*(p[1]-ay)-(by-ay)*(p[0]-ax);
   for(let j=0;j<inp.length;j++){const P=inp[j],Q=inp[(j+1)%inp.length],sp=sd(P),sq=sd(Q);if(sp>=0)out.push(P);if((sp>=0)!==(sq>=0)){const t=sp/(sp-sq);out.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}}return out};
 const area=pl=>{let a=0;for(let i=0;i<pl.length;i++){const p=pl[i],q=pl[(i+1)%pl.length];a+=p[0]*q[1]-q[0]*p[1]}return a/2};
 const flat=(f,u,v)=>{if(!f.p2){let pl=f.pts.map(q=>[q.dot(u),q.dot(v)]);if(area(pl)<0)pl=pl.reverse();f.p2=pl;f.x0=Math.min(...pl.map(p=>p[0]));f.x1=Math.max(...pl.map(p=>p[0]));f.y0=Math.min(...pl.map(p=>p[1]));f.y1=Math.max(...pl.map(p=>p[1]))}return f.p2};
 const fights=[];
 for(const [k,L] of bins){const [nk,db]=k.split('|'),L2=L.concat(bins.get(nk+'|'+(+db+1))||[]);if(L2.length<2)continue;
  const n=L[0].n,ax=Math.abs(n.x)>.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0),u=new T.Vector3().crossVectors(n,ax).normalize(),v=new T.Vector3().crossVectors(n,u);
  if(moved&&!L2.some(f=>moved.has(f.pc.id)))continue;
  for(const f of L2){f.p2=null;flat(f,u,v)}const own=new Set(L);
  const test=(A,B)=>{if(!own.has(A)&&!own.has(B))return;if(moved&&!moved.has(A.pc.id)&&!moved.has(B.pc.id))return;
   if(A.pc===B.pc||A.c===B.c||Math.abs(A.d-B.d)>=.0005||B.x0>=A.x1-.0005||A.x0>=B.x1-.0005||B.y0>=A.y1-.0005||A.y0>=B.y1-.0005)return;
   const I=clip(A.p2,B.p2);if(I.length<3||Math.abs(area(I))<1e-4)return;fights.push([A,B])};
  if(L2.length<48){for(let i=0;i<L2.length;i++)for(let j=i+1;j<L2.length;j++)test(L2[i],L2[j]);continue}
  // many faces in one plane (a brick wall, a tiled floor): only compare faces that share a grid cell (sized to the faces)
  const ext=L2.map(f=>Math.max(f.x1-f.x0,f.y1-f.y0)).sort((a,b)=>a-b),cs=Math.max(.05,ext[ext.length>>1]*1.5);
  const cells=new Map(),big=[],seen=new Set();L2.forEach((f,i)=>{f.ix=i;const cx0=Math.floor(f.x0/cs),cx1=Math.floor(f.x1/cs),cy0=Math.floor(f.y0/cs),cy1=Math.floor(f.y1/cs);
   if((cx1-cx0+1)*(cy1-cy0+1)>64){big.push(f);return}for(let x=cx0;x<=cx1;x++)for(let y=cy0;y<=cy1;y++){const k=x+','+y;(cells.get(k)||cells.set(k,[]).get(k)).push(f)}});
  for(const C of cells.values())for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++){const A=C[i],B=C[j],k=A.ix<B.ix?A.ix*1e6+B.ix:B.ix*1e6+A.ix;if(seen.has(k))continue;seen.add(k);test(A,B)}
  for(const A of big)for(const B of L2)if(A!==B&&!(big.includes(B)&&B.ix<A.ix))test(A,B)}
 if(!fights.length)return 0;
 const ord=new Map();pieces.forEach((p,i)=>ord.set(p,i));const later=new Map();
 for(const [A,B] of fights){const [lo,hi]=ord.get(A.pc)<ord.get(B.pc)?[A,B]:[B,A];(later.get(hi.pc)||later.set(hi.pc,[]).get(hi.pc)).push([lo.pc,hi.n])}
 const inv=new T.Matrix4(),m3=new T.Matrix3(),off=new T.Vector3();
 for(const pc of pieces){const L=later.get(pc);if(!L)continue;let best=null;for(const [lo,n] of L)if(!best||lo.lvl+1>best[0])best=[lo.lvl+1,n];pc.lvl=best[0];
  off.copy(best[1]).multiplyScalar(.002*pc.lvl);const m=pc.m;
  if(pc.i>=0){m3.setFromMatrix4(inv.copy(m.matrixWorld).invert());const lo=off.clone().applyMatrix3(m3);m.getMatrixAt(pc.i,M);M.elements[12]+=lo.x;M.elements[13]+=lo.y;M.elements[14]+=lo.z;m.setMatrixAt(pc.i,M);m.instanceMatrix.needsUpdate=true}
  else{m3.setFromMatrix4(inv.copy(m.parent.matrixWorld).invert());m.position.add(off.clone().applyMatrix3(m3));m.updateMatrix();m.updateMatrixWorld(true)}}
 s.unfought+=fights.length;return new Set([...later.keys()].map(p=>p.id))}
// BODYSEP-1219 (the owner 12-19: "elephant hakkushon clips through the enemy", "auras scale clips through herself"; standing rule:
// no skill may clip through a body). A sweep of every move (tools/stage_clip_sweep.cjs) found ~60 where a body ended up
// inside another: a summoned friend (Kenpachi, Genos, a clone) or the attacker walking right into the enemy's spot, or a
// big summon standing on top of them. After the moves have placed everyone each frame, any two bodies that overlap are
// eased apart until they just touch: a summon is moved off the fighter, and between the two fighters the one that came
// in (farther from its home spot) steps back. Bodies at clearly different heights (one leaping over) are left alone.
let BSV=null;
function bodySep(s){BSV=BSV||new s.T.Vector3();const F=[s.f.a,s.f.b],rad=h=>.24*Math.min(3,Math.max(1,(h||1.75)/1.75));
 const pushOff=(px,pz,qx,qz,min)=>{let dx=px-qx,dz=pz-qz,d=Math.hypot(dx,dz);if(d>=min)return null;if(d<1e-4){const o=F[0].pos.x-F[1].pos.x,p=F[0].pos.z-F[1].pos.z,l=Math.hypot(o,p)||1;dx=o/l;dz=p/l;d=1e-4}else{dx/=d;dz/=d}return [dx*(min-d),dz*(min-d)]};
 const ys=(y,h,y2,h2)=>Math.abs(y-y2)<Math.min(h,h2)*.6;
 // summoned figures (friends, clones, stands, big summons) against both fighters
 const helpers=[];for(const root of [s.scene,s.fxRoot])for(const o of root.children)if(o.userData&&o.userData.fighter&&o.visible&&o!==F[0].o&&o!==F[1].o&&!o.userData.noSep)helpers.push(o);
 for(const o of helpers){o.getWorldPosition(BSV);const h=o.userData.h||1.75;for(const f of F){if(!f.o.visible||f.flags.gone)continue;if(!ys(BSV.y,h,f.pos.y,f.h))continue;
   const p=pushOff(BSV.x,BSV.z,f.pos.x,f.pos.z,rad(h)+rad(f.h));if(!p)continue;o.position.x+=p[0];o.position.z+=p[1];BSV.x+=p[0];BSV.z+=p[1];if(!o.matrixAutoUpdate)o.updateMatrix()}}
 // the two fighters against each other: whoever came in steps back
 const [a,b]=F;if(a.o.visible&&b.o.visible&&!a.flags.gone&&!b.flags.gone&&ys(a.pos.y,a.h,b.pos.y,b.h)){
  const da=a.pos.distanceTo(a.home),db=b.pos.distanceTo(b.home),[m,o]=da>=db?[a,b]:[b,a],p=pushOff(m.pos.x,m.pos.z,o.pos.x,o.pos.z,rad(a.h)+rad(b.h));
  if(p){m.pos.x+=p[0];m.pos.z+=p[1];m.o.position.x=m.pos.x;m.o.position.z=m.pos.z}}}
// ---------- context handed to figures, grounds and moves ----------
function makeK(s){const T=s.T;const K={T,s};
 K.M=c=>s.mat(c);
 K.BM=(c,o=1)=>{const m=new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1});m.userData.own=true;return m};
 K.box=(w,h,d,c,x=0,y=0,z=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),K.M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
 K.cone=(r,h,c,x=0,y=0,z=0,seg=4)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,seg),K.M(c));m.position.set(x,y,z);m.castShadow=true;return m};
 K.cyl=(r1,r2,h,c,x=0,y=0,z=0,seg=6)=>{const m=new T.Mesh(new T.CylinderGeometry(r1,r2,h,seg),K.M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
 K.ball=(r,c,x=0,y=0,z=0,det=0)=>{const m=new T.Mesh(new T.IcosahedronGeometry(r,det),K.M(c));m.position.set(x,y,z);m.castShadow=true;return m};
 K.glow=(r,c,o=1)=>new T.Mesh(new T.IcosahedronGeometry(r,1),K.BM(c,o));
 // a wide ground sheet (over 30 m) whose middle is its own 28 m piece: finishers that pull out to space drop every sheet
 // wider than 30 m early, which left the stage's stones and patches scattered on the sea; the middle now stays as solid land
 K.sheet=(w,h,d,c,x=0,y=0,z=0)=>{const S=28,m=-1.5,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,a=m-S/2,b=m+S/2,g=K.group(),r=(p,q,u,v)=>g.add(K.box(q-p,h,v-u,c,(p+q)/2,y,(u+v)/2));r(x0,a,z0,z1);r(b,x1,z0,z1);r(a,b,z0,a);r(a,b,b,z1);return [K.box(S,h,S,c,m,y,m),g]};
 K.limb=(w,h,d,c,x,y)=>{const g=new T.Group();g.position.set(x,y,0);g.add(K.box(w,h,d,c,0,-h/2,0));return g};
 // Smooth, fully 3D volumes (toon-shaded like the boxes). loft: rings stacked along y, each [y, half-width x, half-depth z,
 // z offset, x offset]; e<1 squares the ring a little (cloth, armour), e=1 is round. ell: an ellipsoid. tube: a round
 // tube through points [[x,y,z],..] tapering from r0 to r1 (handles, horns, tails, cords).
 K.loft=(rows,c,n=16,e=1,cap=true)=>{const pos=[],ix=[];for(const [y,rx,rz,z=0,x=0] of rows)for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2,cs=Math.cos(a),sn=Math.sin(a);pos.push(x+rx*Math.sign(cs)*Math.pow(Math.abs(cs),e),y,z+rz*Math.sign(sn)*Math.pow(Math.abs(sn),e))}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,c2=a+n,d=b+n;if(rows[j+1][0]>rows[j][0])ix.push(a,c2,b,b,c2,d);else ix.push(a,b,c2,b,d,c2)}
  if(cap){const L=rows.length-1,up=rows[L][0]>rows[0][0],c0=pos.length/3,c1=c0+1;const avg=r=>[(r[4]||0),r[0],(r[3]||0)];pos.push(...avg(rows[0]),...avg(rows[L]));for(let i=0;i<n;i++){const j=(i+1)%n;if(up){ix.push(c0,i,j,c1,L*n+j,L*n+i)}else{ix.push(c0,j,i,c1,L*n+i,L*n+j)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,K.M(c));m.castShadow=m.receiveShadow=true;return m};
 K.ell=(rx,ry,rz,c,x=0,y=0,z=0,seg=18)=>{const m=new T.Mesh(new T.SphereGeometry(1,seg,Math.max(8,Math.round(seg*.7))),K.M(c));m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m};
 K.tube=(pts,r0,r1,c,seg=8,steps=0)=>{/* speckle guard: never thinner than a stage pixel (~3.4 cm across) */r0=Math.max(r0,.022);r1=Math.max(r1,.018);const P=pts.map(p=>new T.Vector3(p[0],p[1],p[2])),cv=new T.CatmullRomCurve3(P),N=steps||Math.max(8,pts.length*6),g=new T.TubeGeometry(cv,N,1,seg,false),pa=g.attributes.position,v=new T.Vector3();
  for(let i=0;i<=N;i++){const t=i/N,r=r0+(r1-r0)*t,cp=cv.getPointAt(t);for(let j=0;j<=seg;j++){const k=i*(seg+1)+j;v.fromBufferAttribute(pa,k).sub(cp).multiplyScalar(r).add(cp);pa.setXYZ(k,v.x,v.y,v.z)}}
  g.computeVertexNormals();const m=new T.Mesh(g,K.M(c));m.castShadow=true;return m};
 K.group=(...a)=>{const g=new T.Group();if(a.length)g.add(...a);return g};
 K.V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 // particle budget (the owner 12-12, frame drops in heavy spells): small see-through bits (sparks, smoke, motes) are the bulk of
 // a heavy effect's meshes; past PBUD of them alive at once, new ones are skipped (never uploaded), so a storm of
 // emitters thins out a little at its peak instead of stalling the frame. Big pieces, groups and opaque meshes always go in.
 K.add=(o,upd)=>{let pt=false;if(o.isMesh&&!o.isInstancedMesh&&o.material&&o.material.transparent&&o.geometry){const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();pt=g.boundingSphere.radius<.35}
  if(pt&&s.pN>=PBUD){disposeTree(o);return o}
  if(pt)s.pN=(s.pN||0)+1;s.fxRoot.add(o);const sc=s.rd>1&&!(o.userData&&o.userData.fighter)?s.rd:0;s.FX.push({o,upd,t:0,pt,sc,b:sc?o.scale.clone():null});if(sc)o.scale.multiplyScalar(sc);return o};
 K.at=(d,fn)=>{s.timers.push({at:s.t+d,fn,rd:s.rd,mv:s.mv})};K.hop=(f,to,t0=0,d,h)=>K.at(t0,()=>{if(!f.flags.gone)S3.hopTo(f,to||f.home,d,h)});
 K.now=()=>s.t;
 // hit-pause and shake: at 2x/4x hits come several times as often, and a full freeze on each one made the stage stop and
 // rush (frozen ~40% of the time at 4x = the stutter): there a hit-pause is shorter, never comes back within .45 s of the
 // last one, and the shake is gentler (FAST-1213)
 K.impact=(hs,sh)=>{s.impactAt=s.t;if(s.winAt!=null&&hs>=.12&&!s.finSlow&&S3.hitFeel!==false&&!s.rm&&!((s.slow||1)<1)){s.finSlow=1;s.slowT={t:0,d:s.fast?.3:.55}}if(s.fast){const now=s.last||0;if(hs>0&&now-(s.stopAt||-1e9)>450){s.stop=Math.max(s.stop,hs*.55);s.stopAt=now+hs*550}if(!s.rm)s.shake=Math.max(s.shake,sh*.6);return}
  s.stop=Math.max(s.stop,hs);if(!s.rm)s.shake=Math.max(s.shake,sh)};
 K.f=key=>s.f[key];
 K.other=f=>f.key==='a'?s.f.b:s.f.a;
 K.hand=(f,arm='aR',ex=0)=>{f.o.updateMatrixWorld(true);const fa=f.b[arm+'f'];if(fa)return fa.localToWorld(K.V(0,-(fa.userData.len||.35)-ex,0));const a=f.b[arm];if(!a)return f.pos.clone().add(K.V(0,f.h*.6,0));return a.localToWorld(K.V(0,-(a.userData.len||.7)-ex,0))};
 K.chest=f=>f.pos.clone().add(K.V(0,f.h*.62,0));
 K.head=f=>f.pos.clone().add(K.V(0,f.h*.92,0));
 K.toward=f=>Math.sign(K.other(f).pos.z-f.pos.z)||1; // +1 = toward +z
 K.knock=(f,back,up=0,spin=0)=>{f.hitAt=s.t;if(back>=1.4&&S3.hitFeel!==false&&!(s.fast&&s.last-(s.hpAt||-1e9)<450)){s.hpAt=s.last;s.hp1230={t:0,x:Math.sign(-K.toward(f)*s.camRight.z||1)*Math.min(.34,.09+back*.07)};s.shake*=.45}if(f.flags&&f.flags.fin)return;f.sqv=(f.sqv||0)+Math.min(3.2,Math.abs(back)*1.1+Math.abs(up)*.7);const d=-K.toward(f);f.vel.z+=d*back;f.vel.y+=up;if(spin)f.spin=spin*d};
 K.pose=(f,p,dur)=>{Object.assign(f.pose,p);if(dur){const keys=Object.keys(p);K.at(dur,()=>{for(const k of keys)if(f.pose[k]===p[k])delete f.pose[k]})}};
 K.flag=(f,name,dur)=>{f.flags[name]=s.t+dur};
 K.has=(f,name)=>(f.flags[name]||0)>s.t;
 K.blocked=f=>K.has(f,'infinity')&&(!s.cfg.shield||s.cfg.shield(f.key)>0);
 K.dust=dust;K.ring=ring;K.flatRing=flatRing;K.scorch=scorch;K.aura=aura;K.decal=o=>{s.decals.add(o);return o};
 K.sun=(col,i,pos)=>{s.sun.color.set(col);s.sun.intensity=i;s.sun.position.set(...pos)};
 K.hemi=(sky,gr,i)=>{s.hemi.color.set(sky);s.hemi.groundColor.set(gr);s.hemi.intensity=i};
 K.bg=c=>{s.scene.background=new T.Color(c)};
 // aerial haze: far scenery fades toward the sky colour, so a stage reads as a place that carries on past the fight
 K.fog=(c,near=36,far=90)=>{s.scene.fog=new T.Fog(c,near,far)};
 K.world=(...o)=>{o.forEach(x=>s.world.add(x));return o[0]};
 // the ground's walkable top sits at y (e.g. a grass slab 6 cm thick): the whole static world is lowered by that much so
 // feet (y=0) stand ON the surface instead of sinking into it
 K.floor=y=>{s.world.position.y=-y};
 // ambient scenery motion (rain, drifting clouds, flickering fires): o is added outside the static world, fn(t,dt) runs
 // every step; it never keeps the stage out of its idle 30 fps mode, and is skipped with reduced motion
 K.ambient=(o,fn)=>{if(o){o.userData.amb=1;s.scene.add(o)}s.AMB.push(fn);return o};
 // many small static boxes (grass patches, cobbles) drawn as ONE instanced mesh: one draw call instead of dozens
 K.scatter=list=>{
  // flat pieces (tiles, stains, planks under 4.5 cm) are drawn top face only: their thin side faces alias into dotted
  // outlines at this pixel size
  const thin=list.filter(q=>q[1]<.045),rest=list.filter(q=>q[1]>=.045);let first=null;
  for(const [L,top] of [[rest,0],[thin,1]]){if(!L.length)continue;const mt=K.M(0xffffff),inv=new T.MeshBasicMaterial({visible:false});
   const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),top?[inv,inv,mt,inv,inv,inv]:mt,L.length),o=new T.Object3D(),c=new T.Color();m.userData.acne=1;
   L.forEach(([w,h,d,col,x,y,z,ry=0,rx=0,rz=0],i)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(col))});m.receiveShadow=true;m.castShadow=false;s.world.add(m);first=first||m}
  return first};
 // K.crack(list,x,z,len,angle,col,w,y): a jagged crack in the floor, pushed into a K.scatter list (one branch midway)
 K.crack=(c,x,z,len,a,col,w=.05,y=.02)=>{let px=x,pz=z;const n=Math.max(2,Math.round(len/.45)),l=len/n;for(let i=0;i<n;i++){const aa=a+(K.rnd()-.5)*.9,nx=px+Math.cos(aa)*l,nz=pz+Math.sin(aa)*l;c.push([l*1.08,.012,Math.max(.02,w*(1-i/n*.6)),col,(px+nx)/2,y,(pz+nz)/2,-aa]);if(i===(n>>1)&&len>1.4)K.crack(c,(px+nx)/2,(pz+nz)/2,len*.35,a+(K.rnd()<.5?.9:-.9),col,w*.6,y);px=nx;pz=nz}return c};
 K.rnd=(seed=>()=>(seed=(seed*16807)%2147483647)/2147483647)(7);
 K.setFig=(f,fig)=>setFig(K,f,fig);
 // K.lamp(col,upd): an energy move lights the stage in its colour. upd(e) returns [position, 0..1 strength] each frame
 // (or false when done). The strength should ramp in and out smoothly (no flicker). The strongest lamp also tints the
 // whole stage's ambient light toward its colour, so a big beam washes the area in blue/yellow, like the anime.
 K.lamp=(col,upd,peak=2.2)=>{const L=s.lamps.reduce((a,b)=>a.until<=b.until?a:b);const c=new T.Color(col);L.until=Infinity;L.c=c;L.k=0;
  K.add(K.group(),(e)=>{const r=upd(e);if(!r){L.l.intensity=0;L.k=0;L.until=s.t;return false}L.l.position.copy(r[0]);L.l.color.copy(c);L.k=Math.max(0,Math.min(1,r[1]));L.l.intensity=peak*L.k;return true})};
 K.fly=(o,from,to,dur,arc=0,onHit)=>{let hit=false;K.add(o,(e)=>{const k=Math.min(1,e.t/dur);o.position.lerpVectors(from,to,k);o.position.y+=Math.sin(k*Math.PI)*arc;if(k>=1&&!hit){hit=true;onHit&&onHit();return false}return true})};
 if(S3.kitK)S3.kitK(K,s); // FXKIT-1223: anime-style energy, rings and auras (stage/fxkit.js)
 return K}
// ---------- small reusable bits (each move still builds its own look) ----------
function dustOff(P,v,rr){for(const k in st.f){const f=st.f[k];if(!f||!f.o||!f.o.visible||!f.pos)continue;const H=f.h||1.8;if(P.y>H*1.05)continue;const dx=P.x-f.pos.x,dz=P.z-f.pos.z,r=Math.hypot(dx,dz),R=.3*H/1.8+rr;if(r>=R)continue;const ux=r>1e-4?dx/r:Math.sign(v.x||1),uz=r>1e-4?dz/r:0;P.x=f.pos.x+ux*R;P.z=f.pos.z+uz*R;const vn=v.x*ux+v.z*uz;if(vn<0){v.x-=2*vn*ux;v.z-=2*vn*uz}}}
// PERF-1214: dust puffs all live in one instanced mesh per stage (a tree line falling made 300+ separate puff meshes)
function dustPool(){const K=st.K,T=st.T;if(st.dustP&&st.dustP.im.parent)return st.dustP;const N=700,im=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),K.M(0xffffff),N);im.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);im.count=0;im.frustumCulled=false;im.castShadow=false;im.receiveShadow=false;
 const L=[],M=new T.Matrix4(),Q=new T.Quaternion(),S=new T.Vector3(),c=new T.Color(),P={im,L,N};
 K.add(im,(e,dt)=>{dt=dt||.016;let n=0;for(let i=0;i<L.length;i++){const d=L[i];d.t+=dt;if(d.t>=.9)continue;d.v.y-=4*dt;d.p.addScaledVector(d.v,dt);if(d.p.y<.05){d.p.y=.05;d.v.multiplyScalar(.6)}dustOff(d.p,d.v,d.rr);const k=1-d.t/.9;S.setScalar(Math.max(.01,k*(1+d.t))*d.r);M.compose(d.p,Q,S);im.setMatrixAt(n,M);c.setHex(d.c);im.setColorAt(n,c);L[n++]=d}
  L.length=n;im.count=n;im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;return true});st.dustP=P;return P}
function dust(p,n=6,sz=.25,col=0xcab79a,spread=.6){if(sz>.55){spread=Math.max(spread,sz*.9);sz=.42}const K=st.K,T=st.T;const DP=st.K&&st.fxRoot?dustPool():null;for(let i=0;i<n;i++){
 if(DP&&DP.L.length<DP.N){DP.L.push({p:p.clone().add(K.V((Math.random()-.5)*spread,Math.random()*.2,(Math.random()-.5)*spread)),v:K.V((Math.random()-.5)*2.2,1+Math.random()*1.5,(Math.random()-.5)*2.2),r:sz*(.6+Math.random()*.6),rr:sz*.6,c:col,t:0});continue}
 const m=new T.Mesh(new T.IcosahedronGeometry(sz*(.6+Math.random()*.6),0),K.M(col));
 m.position.copy(p).add(K.V((Math.random()-.5)*spread,Math.random()*.2,(Math.random()-.5)*spread));const v=K.V((Math.random()-.5)*2.2,1+Math.random()*1.5,(Math.random()-.5)*2.2);
 const rr=sz*.6;K.add(m,(e,dt)=>{v.y-=4*dt;m.position.addScaledVector(v,dt);if(m.position.y<.05){m.position.y=.05;v.multiplyScalar(.6)}dustOff(m.position,v,rr);const k=1-e.t/.9;m.scale.setScalar(Math.max(.01,k*(1+e.t)));return e.t<.9})}}
function ring(p,c,r1,dur,o=.7){const K=st.K,T=st.T;const m=new T.Mesh(new T.RingGeometry(.8,1,24),K.BM(c,o));m.position.copy(p);m.quaternion.copy(st.cam.quaternion);
 K.add(m,(e)=>{const k=e.t/dur;m.scale.setScalar(.2+k*r1);m.material.opacity=o*(1-k);return k<1});return m}
function flatRing(p,c,r1,dur,o=.6){const K=st.K,T=st.T;const m=new T.Mesh(new T.RingGeometry(.8,1,24),K.BM(c,o));m.position.copy(p);m.rotation.x=-Math.PI/2;
 K.add(m,(e)=>{const k=e.t/dur;m.scale.setScalar(.2+k*r1);m.material.opacity=o*(1-k);return k<1});return m}
function scorch(p,r,c=0x2a2018,o=.5,life=6){const K=st.K,T=st.T;const m=new T.Mesh(new T.CircleGeometry(r,10),K.BM(c,o));m.rotation.x=-Math.PI/2;m.position.copy(p).setY(.15);
 K.add(m,(e)=>{if(e.t>life-1)m.material.opacity=o*(life-e.t);return e.t<life});return m}
// One continuous translucent energy shell around a fighter (the owner 2026-12-07: auras are one silhouette, never stacked flames).
function aura(f,dur,peak,col,rimCol=0xffffff){const K=st.K,T=st.T;const m=new T.Mesh(new T.SphereGeometry(1,14,10),K.BM(col,.001));m.material.side=T.DoubleSide;
 const rim=new T.Mesh(new T.SphereGeometry(1.06,14,10),K.BM(rimCol,.001));rim.material.side=T.BackSide;m.add(rim);
 const streaks=[];for(let i=0;i<6;i++){const sk=new T.Mesh(new T.BoxGeometry(.04,.5,.04),K.BM(0xffffff,.001));sk.userData.o=Math.random();sk.userData.a=i/6*6.28;m.add(sk);streaks.push(sk)}
 K.add(m,(e)=>{const k=e.t/dur,a=k<.25?k/.25:k>.75?(1-k)/.25:1;m.position.copy(f.pos).add(K.V(0,f.h*.47,0));const fl=1+Math.sin(e.t*22)*.04;
  m.scale.set(.34*f.h*peak*fl,.64*f.h*peak*fl,.34*f.h*peak*fl);m.material.opacity=.3*a;rim.material.opacity=.18*a;
  streaks.forEach(sk=>{const y=(e.t*1.6+sk.userData.o)%1;sk.position.set(Math.cos(sk.userData.a)*.55,-.6+y*1.3,Math.sin(sk.userData.a)*.55);sk.material.opacity=.5*a*Math.sin(y*Math.PI)});return k<1});return m}
// ---------- damage numbers (pixel font, hop up and fall away) ----------
S3.num=function(key,text,cls,delay=0){if(!st)return;const s=st,f=s.f[key];const crit=cls==='crit',ln=s.ln,rec=ln&&delay>0&&ln.at===s.t&&ln.d===delay?ln.rec:null;const clean=String(text).replace(/[^\d+\-A-Za-z ]/g,'').trim();
 // hits that land together, or a quick string of small hits on one fighter, merge into one rising total (crits stay apart)
 // at 2x/4x (FAST-1213) the window is wider and crits merge with crits, so a stream of fast hits reads as a few totals
 // NUMS-1214 (the owner 12-14: "the flying damage numbers and healing are a little much"): hits merge over .5 s, and heals,
 // shields, burn and poison (steady trickles) over a full second, so each fighter shows a few running totals
 const slow=cls==='heal'||cls==='sh'||cls==='shield'||cls==='burn'||cls==='poison';
 const fw=slow?[.5,1]:s.fast?[.4,.7]:[.25,.5],mm=(!crit||s.fast)&&/^([+\-]?)(\d+)$/.exec(clean);
 if(mm){const n=+mm[2];const q=s.POPS.find(p=>p.f===f&&p.cls===(cls||'')&&p.sign===mm[1]&&(p.wait>0?p.rec===rec||(landsSet(p.rec)&&landsSet(rec)&&Math.abs(p.wait-delay)<fw[0]):delay<=.05&&(!rec||rec.on)&&p.t<fw[1]));
  if(q){q.n+=n;q.el.innerHTML=crit?esc(q.sign+q.n)+'<small>CRIT</small>':esc(q.sign+q.n);if(q.wait<=0){q.t=.02;q.vy=Math.max(q.vy,1.6)}return}}
 const el=document.createElement('div');el.className='s3-pop '+(cls||'');el.innerHTML=crit?esc(clean)+'<small>CRIT</small>':esc(clean);s.pops.appendChild(el);
 // at most 3 numbers rise over one fighter at once: a 4th makes the oldest one fade out now
 {const mine=s.POPS.filter(p=>p.f===f&&p.wait<=0&&p.t<.75);if(mine.length>=3){const old=mine.reduce((a,b)=>a.t>b.t?a:b);old.t=.75}}
 const busy=new Set(s.POPS.filter(p=>p.f===f&&p.t<.6).map(p=>p.slot));let slot=0;while(busy.has(slot)&&slot<8)slot++;const SL=[[0,0],[-52,-4],[52,-4],[-26,-36],[26,-36],[-62,-40],[62,-40],[0,-70],[0,-96]][slot];
 s.POPS.push({el,f,rec,fw:fw[1],crit,t:0,wait:delay,slot,cls:cls||'',sign:mm?mm[1]:null,n:mm?+mm[2]:0,ox:SL[0]+(Math.random()-.5)*8,oy:SL[1],x:0,y:f.h+.15,vy:1.9,vx:0});
 // the small flinch on each hit: at 2x/4x at most one every .4 s per fighter (a flinch on every fast hit was a constant twitch)
 if(cls==='hit'||crit)whenLands(s,rec,delay,()=>{if(!st)return;const ff=st.f[key];if(st.fast){if(st.t-(ff.flinchAt||-9)<.4)return;ff.flinchAt=st.t}if(crit&&S3.hitFeel!==false)st.K.impact(.11,1.2);if(ff.pos.y<.02&&!st.K.has(ff,'braced'))st.K.knock(ff,crit?1.6:.5,crit?1.4:0)})};
// a number whose moment is certain: no landing record, or its move has started
const landsSet=r=>!r||!!r.on;
// a waiting number follows its move (LANDING-1230); when it comes up while the same kind of number is still rising over that
// fighter, it adds onto that one, the way hits that arrive together already do. Returns true when it went into another one
function popWait(s,p,dt){const r=p.rec;p.wait=!r||s.winAt!=null?p.wait-dt:r.on?r.land-s.t:Math.max(.03,r.land-s.t);if(p.wait>0||!r||!p.sign&&p.sign!=='')return false;
 const q=(!p.crit||s.fast)&&s.POPS.find(x=>x!==p&&x.f===p.f&&x.cls===p.cls&&x.sign===p.sign&&x.wait<=0&&x.t>0&&x.t<p.fw);if(!q)return false;
 q.n+=p.n;q.el.innerHTML=p.crit?esc(q.sign+q.n)+'<small>CRIT</small>':esc(q.sign+q.n);q.t=.02;q.vy=Math.max(q.vy,1.6);p.el.remove();return true}
const _v={};function popDraw(){const s=st;if(!s.POPS.length)return;const v=_v.v||(_v.v=new s.T.Vector3());
 for(const p of s.POPS){if(p.wait>0){p.el.style.opacity=0;continue}v.set(p.f.pos.x+p.x,p.f.pos.y+p.y,p.f.pos.z).project(s.cam);const sc=p.t<.08?.6+p.t*5:1;
  p.el.style.transform=`translate(${((v.x+1)/2*s.W+p.ox).toFixed(1)}px,${((1-v.y)/2*s.H+p.oy).toFixed(1)}px) translate(-50%,-50%) scale(${sc.toFixed(2)})`;p.el.style.opacity=p.t>.75?String(1-(p.t-.75)/.3):'1'}}
function esc(t){return String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// ---------- playing a card ----------
// Returns the delay in stage seconds until the move lands (damage numbers wait for it), or -1 when the card has no staged
// move yet (the game then plays its old card animation).
// Busy fights (the owner 2026-12-09: "it might get cluttered"):
//  - each fighter acts out ONE body move at a time; a card that fires mid-move waits its turn (S3.meta gives each move's
//    landing delay d and body time len),
//  - quick self-cards (meta k:'quick') play straight away as small effects that don't take over the body,
//  - big moves (k:'big') never overlap another big move, from either side,
//  - when moves pile up the whole stage plays faster (up to 2x) to catch up; past MAXWAIT a card is not staged at all
//    (its numbers still pop, with a small flinch), so the stage never falls far behind the fight.
const MAXWAIT=2;
// FAST-1213: at 2x/4x the stage acts out one move at a time across BOTH fighters (they take turns instead of attacking
// at once: a move starts once the other side's move has landed), a card may wait at most FASTWAIT stage seconds (big moves FASTWAIT_BIG) and only one card waits at a time;
// a self-buff flourish plays at most once per FASTQUICK s per fighter. Everything else still lands: its numbers pop
// with a small flinch, merged with the ones around it
S3.FASTCAP=1.5;const FASTWAIT=1,FASTWAIT_BIG=1.8,FASTQUICK=.9;
// Chained close attacks (the owner 12-13: "it almost seems redundant for the character to jump backwards when they have
// another attack queued that makes them jump forwards again"): S3.close lists the moves that rush in to the foe
// (stage/chain.js, measured by tools/stage_close_probe.cjs). When a fighter's next queued move is one of them, every
// hop back toward the start spot is skipped and the next move starts from where he stands, so one attack flows into the
// next. Ranged, summoning and self moves still go back first (they're laid out from the start spot, and shooters keep
// their distance), and so does anyone left on the far side of the foe, or with nothing queued.
S3.close={};
// he's on his own side of the foe, within a lunge of him, and on (or near) the ground
function onSide(f){const s=st;if(!s)return false;const o=f.key==='a'?s.f.b:s.f.a;if(!o||o.flags.gone)return false;const dz=f.pos.z-o.pos.z,hz=f.home.z-o.home.z;
 return Math.sign(dz)===Math.sign(hz)&&Math.abs(dz)>.45&&Math.hypot(f.pos.x-o.pos.x,dz)<3.4&&f.pos.y<.9}
function chainHere(f){const n=f.next,s=st;return !!(s&&n&&n.close&&n.at>=s.t-.05&&n.at-s.t<1.8&&!f.won&&!f.flags.gone&&onSide(f))}
S3.chainHere=f=>chainHere(f);
S3.hopTo=(f,to,d,h)=>{
 // a hop back that a chained close attack makes needless: stay put (any hop that closes in still happens)
 if(f.key&&st&&f.next&&chainHere(f)){const o=f.key==='a'?st.f.b:st.f.a;const dn=Math.hypot(f.pos.x-o.pos.x,f.pos.z-o.pos.z),dt=Math.hypot(to.x-o.pos.x,to.z-o.pos.z);if(dt>dn+.25)return}
 const from=f.pos.clone().setY(0),dist=from.distanceTo(to);
 // never faster than ~14 m/s on average: a quicker hop crosses metres per frame and reads as a teleport (the owner 12-14)
 f.hop={from,to:to.clone().setY(0),t:0,d:Math.max(d||Math.min(.38,.16+dist*.07),.1+dist*.07),h:h||Math.min(.7,.2+dist*.12)};f.vel.set(0,0,0);f.o.rotation.x=0;f.o.rotation.z=0};
// LANDING-1230 (the owner 12-30: "find attacks that hit too late"): when a card had to wait its turn, its damage number used to
// pop at the time first guessed for the hit, while the attack itself could start later (it waits for the other fighter's
// hits to finish, or hops home first), so the number showed before the blow. Every staged card now has one landing record
// {land, end, on}: land is the guess until the move really starts (on), then the real moment of its first hit. Its number,
// the flinch and the hit reaction all read that record. When the fight is won, waiting numbers stop waiting
const landed=(s,r)=>!r||s.winAt!=null||!!r.on&&s.t>=r.land-.001;
function whenLands(s,r,delay,fn){s.K.at(delay,function go(){if(st!==s)return;if(landed(s,r))return fn();s.K.at(r.on?Math.max(.001,r.land-s.t):.03,go)})}
function starts(s,me,id,r,d){if(!r)return;r.on=1;r.end=Math.max(s.t+Math.max(r.len||0,d+.5),0);r.land=s.t+d;const u=me.lastUse;if(u&&u.rec===r)u.land=r.land;const a=me.act;if(a&&a.id===id&&a.at===s.t){a.land=r.land;a.end=Math.max(a.end,r.land+.3)}}
function runMove(mv,me,foe,o,id,rec){const s=st,md=(S3.meta[id]||{}).d||0;
 if(me.next&&me.next.id===id)me.next=null;
 // a close attack starts from wherever he is (right after another one, or part way through a hop back: the hop just
 // stops there and he goes straight in); its own run-in measures from that spot
 // ORDER-1220: a move that first hops home claims its turn now (sets act for the hop + move), so the other fighter's
 // queued card can't slip in during the hop and start mid-flight
 const claim=dl=>{const mt=S3.meta[id],m0=typeof mt==='function'?null:mt;if(!m0||m0.k!=='quick')me.act={id,at:s.t,land:s.t+dl+md,end:s.t+dl+Math.max(md+.3,((m0&&m0.len)||1.4)*.8)}};
 const close=!!S3.close[id]&&onSide(me);
 if(close){if(me.hop){me.hop=null;me.vel.set(0,0,0)}}
 // anything else: still away from his spot when the move starts: jump straight back first, then begin (those moves
 // measure from home); already hopping back: let the hop land first instead of snapping to its end
 else if(me.hop){const r=me.hop.d-me.hop.t;if(r>.03){claim(r+.01);s.K.at(r+.01,()=>{if(st===s)runMove(mv,me,foe,o,id,rec)});return r+.01+md}me.pos.copy(me.hop.to);me.hop=null}
 // (the hop takes longer the further it goes: a flat .22 s hop carried a fighter left behind the foe by a dash 6 m home
 // in a few frames, which read as teleporting back and forth - the owner 12-14, Shinra vs Ichigo)
 else if(me.pos.y<.05&&Math.hypot(me.pos.x-me.home.x,me.pos.z-me.home.z)>.3){const hd=Math.min(.42,Math.max(.22,.14+Math.hypot(me.pos.x-me.home.x,me.pos.z-me.home.z)*.045));S3.hopTo(me,me.home,hd);claim(hd+.01);s.K.at(hd+.01,()=>{if(st===s)runMove(mv,me,foe,o,id,rec)});return hd+.01+md}
 {const mt=S3.meta[id],m0=typeof mt==='function'?null:mt;if(!m0||m0.k!=='quick')me.act={id,at:s.t,land:s.t+md,end:s.t+Math.max(md+.3,((m0&&m0.len)||1.4)*.8)}} // TURNS-1219
 if(S3.touchRun)S3.touchRun(st,me,foe,id);if(S3.CLOSE[id])cardPush(s,me,foe,id);s.rd=S3.READ[id]||1;s.mv=me.mvId=id;me.mvT=s.t||1;try{const d=mv(st.K,me,foe,o),def=S3.meta[id];if(S3.pictured&&S3.pictured[id])try{S3.pictured[id](st.K,me,foe,typeof d==='number'?d:0,o)}catch(e){console.warn('stage picture',id,e)}startStageWeaponView(s,me,id,typeof def==='function'?{len:Math.max(1.4,(me.busy||0)-s.t)}:def);starts(s,me,id,rec,typeof d==='number'?d:0);return typeof d==='number'?d:0}catch(e){console.warn('stage move',id,e);starts(s,me,id,rec,0);return 0}finally{s.rd=1;s.mv=null}}
// SHORTCAST-1220 (the owner 12-20 wants every card to cast, in order; a 2x/4x fight fires cards faster than full animations
// can be acted out one at a time): at 2x/4x a card that would have to wait its turn plays a short cast instead of
// queueing (or, before, being skipped): the caster throws a quick gesture and a bolt in the card's colour hits the foe
// (no card picture over the head: the owner 12-20 "dont show the cards on their head that adds waaay more clutter"). Short casts follow each other CASTGAP apart in firing order and never move the
// fighters, so the turn-taking look of full moves stays clean. The colour comes from the game (STG.play: o.color).
const CASTGAP=.32;
function shortCast(s,me,foe,o,id){S3.castN=(S3.castN||0)+1;const K=s.K,col=o.color||'#ffe9a8';
 if(!(me.act&&s.t<me.act.end))K.pose(me,{aR:-1.35,aL:-.3},.32);
 const from=K.hand(me),to=foe.pos.clone().add(K.V(0,(foe.h||1.8)*.55,0)),b=K.glow(.13,col,.95);b.position.copy(from);
 K.at(.12,()=>{K.fly(b,from,to,.22,.15,()=>{const fl=K.glow(.35,col,.8);fl.position.copy(to);K.add(fl,e=>{const k=e.t/.25;fl.scale.setScalar(1+k*1.6);fl.material.opacity=.8*(1-k);return k<1});K.impact(.04,.06);if(!foe.flags.gone)K.knock(foe,.5)})});
 return .34}
S3.use=function(key,id,o={}){if(!st)return -1;const s=st;s.useRec=null;const d=useCard(key,id,o);s.ln=d>=0&&s.useRec?{rec:s.useRec,at:s.t,d}:null;return d};
function useCard(key,id,o){if(S3.touchUndo)S3.touchUndo();if(S3.walkUndo)S3.walkUndo();const s=st,K=s.K,mv=S3.moves[id];const me=s.f[key],foe=K.other(me);
 if(!mv){K.pose(me,{aR:-1.2},.35);return -1}
 // the same card firing again right away (two copies on the board, multi-shot cards) joins the move already on its way
 // instead of playing it twice; its numbers land with that move and merge
 const lu=me.lastUse;if(lu&&lu.id===id&&s.t-lu.at<.6)return joins(s,lu.rec);
 // SAMEJOIN-1220 (the owner 12-20: "two of the same cards activating when the first hasnt finished its animation yet"): the
 // same card firing again while its first animation is still playing (or still waiting its turn) joins that one instead
 // of playing a second copy on top of it or right after it; its numbers land with the first and merge. A move counts as
 // playing until its declared length or half a second after its first hit, whichever is later (friend cards like Zoro
 // are short for the hero but their friend's hit lands ~1 s in)
 const pl=me.playing&&me.playing[id];if(pl&&s.t<pl.end)return joins(s,pl);
 let m=S3.meta[id]||{len:1.4};if(typeof m==='function')m=m(K,me);
 const busy=Math.max(0,(me.busy||0)-s.t);
 // HELPJOIN-1220 (the owner 12-20: "mako mankanshoku keeps appearing multiple times on screen instead of combining the two
 // animations into one"). A card that brings a friend or summon on stage joins the one already there instead of bringing
 // a second copy: while a move of this fighter that brought the same character is still playing, this card is not acted
 // out again and its numbers land with that move (they merge). Quick flourishes skip the queue, so without this a card on
 // a short cooldown, or two cards with the same friend, put two Makos side by side.
 const hc=S3.helpChars(id);
 if(hc.length){const at=s.t+(m.k==='quick'?0:busy);me.helpLive=(me.helpLive||[]).filter(h=>h.until>s.t);
  const j=me.helpLive.find(h=>h.until>at&&h.chars.some(c=>hc.includes(c)));if(j)return joins(s,j.rec);
  }
 const rec=s.useRec={len:m.len||1.4,land:0,end:0,on:0},play=at=>{rec.land=at+(m.d||0);rec.end=at+Math.max(rec.len,(m.d||0)+.5);(me.playing||(me.playing={}))[id]=rec};
 const addHelp=at=>{if(hc.length)me.helpLive.push({id,chars:hc,until:at+(m.len||1.4),rec})};
 if(m.k==='quick'){if(s.fast&&s.t-(me.quickAt||-9)<FASTQUICK){
  // ORDER-1220: a flourish too soon after the last one waits its turn instead of being skipped
  const at=me.quickAt+FASTQUICK;me.quickAt=at;addHelp(at);play(at);K.at(at-s.t,()=>{if(st===s&&s.winAt==null)runMove(mv,me,foe,{...o,busy:true},id,rec)});return Math.min(at-s.t,MAXWAIT)+(m.d||0)}
  if(s.fast)me.quickAt=s.t;addHelp(s.t);play(s.t);const d=runMove(mv,me,foe,{...o,busy:busy>0},id,rec);if(!rec.on){rec.land=s.t+d;rec.end=Math.max(rec.end,rec.land+.5)}me.lastUse={id,at:s.t,land:s.t+d,rec};return d}
 let start=s.t+busy;if(m.k==='big')start=Math.max(start,s.bigUntil||0);
 if(s.fast&&start-s.t>.6&&!o.noShort){const at=Math.max(s.t,(me.castAt||-9)+CASTGAP);me.castAt=at;addHelp(at);const land=at+.34;Object.assign(rec,{land,end:at+.9,on:1});(me.playing||(me.playing={}))[id]=rec;
  if(at<=s.t+.001){shortCast(s,me,foe,o,id);return .34}K.at(at-s.t,()=>{if(st===s&&s.winAt==null)shortCast(s,me,foe,o,id)});return land-s.t} // SHORTCAST-1220
 // fast fights: wait for the other fighter's move too (turns), and nothing else may be waiting already
 // (the other side's move only has to have landed its hit: its follow-through and hop home may overlap the next one)
 if(s.fast)start=Math.max(start,Math.min(foe.busy||0,foe.lastUse?foe.lastUse.land+.2:0));const wait=start-s.t;
 // ORDER-1220 (the owner 12-20: "some queued skills wont get casted... make sure that everything casts in order of the first
 // cooldown up"; he chose every card, in order): no card is dropped any more, however long it waits. Each waits its turn
 // behind the cards before it (start = when this fighter's queue frees up), and the stage plays faster while cards are
 // waiting (frame(): catch-up grows with the backlog), so it keeps pace with the fight instead of skipping cards. This
 // replaces the old MAXWAIT / fast-fight skips (12-12 "only one plays", 12-13 calm show); same card twice and the same
 // friend still join (HELPJOIN/SAMEJOIN). Its numbers pop when it lands, but never more than MAXWAIT behind the fight.
 addHelp(start);
 if(wait>.02){me.pend=Math.max(me.pend||0,start);if(!(me.next&&me.next.at>s.t&&me.next.at<start))me.next={id,at:start,close:!!S3.close[id]}}
 const len=m.len||1.4;me.busy=start+len;
 // big and long moves: the camera leans toward where the move is headed while it plays (LOOK-1213)
 if((m.k==='big'||len>=1.9)&&s.look&&!(S3.CLOSE[id]&&!(me.closeSeen&&me.closeSeen[id]))){s.look.from=start;s.look.until=start+len;s.look.to=foe.pos.clone().sub(me.pos)}
play(start);me.lastUse={id,at:s.t,land:rec.land,rec};if(m.k==='big')s.bigUntil=start+len;
 if(wait<.02&&!hitting(s,me,foe))return runMove(mv,me,foe,o,id,rec);
 if(!(me.pend>s.t))me.pend=Math.max(start,s.t+.001);const until=start+(s.fast?FASTWAIT_BIG:MAXWAIT);K.at(Math.max(0,wait),()=>{if(st===s)gate(s,mv,me,foe,o,id,until,start,rec)});return Math.min(Math.max(wait,.05),MAXWAIT)+(m.d||0)};
// the numbers of a card that joins another one land with it; .02 = that one is still waiting for its turn
function joins(s,r){s.useRec=r||null;return r?Math.max(r.on?0:.02,r.land-s.t):0}
// TURNS-1219 (the owner 12-19: "sometimes it seems like the enemy doesnt wait for the attack to finish fully hitting them before
// starting theirs", and an enemy dash during his tracking attack "looks like a jumbled mess"). At every speed, a move waits
// while the other fighter's move is still hitting: until that move's first hit has landed, and then as long as hits keep
// coming (a hit in the last .3 s). Then it starts, so a homing attack never chases a target that is already dashing away.
// A move only ever waits on one that is actually playing (never on another waiting move); past the usual wait limit it is
// not acted out, like any card that waits too long; self-buff flourishes (k:'quick') never wait.
function hitting(s,me,foe){const a=foe&&foe.act;if(!a||s.t>=a.end||foe.flags.gone)return false;return s.t<a.land+.15||s.t-(me.hitAt||-9)<.3||s.t-(s.impactAt||-9)<.3}
// is a figure of one of these characters on stage now? (figure builds are tagged with their name: tagFigs)
function helperOut(s,chars){for(const R of [s.scene,s.fxRoot])if(R)for(const o of R.children){const n=o.userData&&o.userData.figName;if(n&&o.visible!==false&&chars.includes(n.replace(/\d+$/,'')))return true}return false}
function tagFigs(){for(const k in S3.figs){const d=S3.figs[k];if(!d||d.__tag||typeof d.build!=='function')continue;const b0=d.build;d.build=function(...a){S3.figBuild=(S3.figBuild||0)+1;try{const o=b0.apply(this,a);if(o&&o.userData)o.userData.figName=k;return o}finally{S3.figBuild--}};d.__tag=1}}
function gate(s,mv,me,foe,o,id,until,start,rec){if(s.winAt!=null)return; // the fight is won: queued cards stop (the finisher plays)
 // ORDER-1220: waits while the other fighter's move is still hitting, and while this fighter's own earlier card is still
 // being acted out (a card ahead of it in the queue that started late); past the wait limit it plays anyway, never skipped
 const own=me.act&&s.t<me.act.end&&me.act.at<s.t-.001;
 // ...and while the friend or summon it brings is still on stage from an earlier card (still leaving), so two never stand side by side
 const hc=S3.helpChars(id),friendOut=hc.length&&helperOut(s,hc);
 if((hitting(s,me,foe)&&s.t<until+6)||(own&&s.t<until+3)||(friendOut&&s.t<until+3)){s.K.at(.05,()=>{if(st===s)gate(s,mv,me,foe,o,id,until,start,rec)});return}
 const late=Math.max(0,s.t-(start!=null?start:(me.pend||s.t)));if(late>.001){if(me.busy)me.busy+=late;if(me.lastUse&&me.lastUse.id===id)me.lastUse.land+=late}if(!(me.pend>s.t+.001))me.pend=0;runMove(mv,me,foe,o,id,rec)}
S3.meta={};
// which friend/summon characters a move brings on stage (HELPJOIN-1220): read once from the move's own code. A move that
// calls spawn/summon/enter/friend brings the figures it names ('mako2', a list like [['eld',1],['gunther',-1]], or numbered extras 'goon'+i).
// A character is the figure name without a trailing outfit number (mako2 = mako).
const HELPC={};const HELPCALL=/\b(?:spawn|summon|enter|friend)\(K,/,HELPLIT=/'([a-z][a-z0-9_]*)'/g;
S3.helpChars=id=>{if(HELPC[id])return HELPC[id];const mv=S3.moves[id];const out=[];
 if(mv){const src=String(mv);if(HELPCALL.test(src)){let r;HELPLIT.lastIndex=0;while((r=HELPLIT.exec(src))){const nm=S3.figs[r[1]]?r[1]:src[r.index+r[0].length]==='+'&&(S3.figs[r[1]+'0']||S3.figs[r[1]+'1'])?r[1]:null;if(nm){const c=nm.replace(/\d+$/,'');if(!out.includes(c))out.push(c)}}}}
 return HELPC[id]=out};
S3.backlog=()=>{if(!st)return 0;const s=st;return Math.max(0,...['a','b'].map(k=>(s.f[k].busy||0)-s.t),(s.bigUntil||0)-s.t)};
S3.hasMove=id=>!!S3.moves[id];
S3.clear=function(){if(!st)return;st.weaponViews=null;for(const e of st.FX){st.fxRoot.remove(e.o);disposeTree(e.o)}st.FX.length=0;st.pN=0;st.timers.length=0;for(const p of st.POPS)p.el.remove();st.POPS.length=0;st.bigUntil=0;for(const k of ['a','b']){st.f[k].busy=0;st.f[k].lastUse=null;st.f[k].next=null;if(st.f[k].rx)st.f[k].rx.read=null}};
S3._st=()=>st;
// a world-splitting cut drawn in the frame pass (see the colour grade shader). o={on,a,b,a0,front,w,shift,t}: a,b = world
// points the cut line runs through (re-projected every frame, so it stays on the ground when the camera moves); t =
// the clock of its ragged edge (leave it to freeze the edge). It lasts until S3.cut(null) or the stage goes: Mugetsu's
// cut is a permanent scar. false when this stage has no frame pass (look layer off) and the caller must draw its own
// vertical aim of the view (world units above the stage centre). It was 1.95, which put the hero's feet on the bottom
// edge of the frame and pushed friends who step in beside him (Usopp, Sister 10032...) half off the screen
S3.CAMY=1.4;
// S3.dress(id,fn): add extra dressing to an arena after its own build (MID-1214), without redefining it
S3.dress=(id,fn)=>{const g0=S3.grounds[id];if(!g0)return;S3.grounds[id]=K=>{g0(K);fn(K)}};
S3.GOV=.7; // brightness governor threshold (frame mean luma 0..1); 0 = off
S3.cut=o=>{if(!st||!st.post||S3.lookOff)return false;st.cutO=o||null;if(!o)st.post.q.material.uniforms.cutOn.value=0,st.post.q.material.uniforms.cutA.value.set(0,0,0,0);st.dirty=1;return true};
function cutSync(s){const o=s.cutO,U=s.post.q.material.uniforms,c=s.cam;const A=(_v.ca||(_v.ca=new s.T.Vector3())).copy(o.a).project(c),B=(_v.cb||(_v.cb=new s.T.Vector3())).copy(o.b).project(c);
 const asp=U.tx.value.y/U.tx.value.x;let dx=(B.x-A.x)/2*asp,dy=(B.y-A.y)/2;const L=Math.hypot(dx,dy)||1;U.cutP.value.set((A.x+1)/2,(A.y+1)/2);U.cutD.value.set(dx/L,dy/L);
 U.cutOn.value=o.on;if(o.t!=null)U.cutT.value=o.t;U.cutA.value.set(o.a0,o.front,o.w,o.shift)}
S3._step=dt=>{if(st)step(dt)};S3._render=()=>{if(st){st.cam.position.copy(st.camBase);lookRender(st)}}; // tests step the stage clock by hand (tests/stage_finisher_matrix.cjs)
// ---------- battle damage: the lower a fighter's health, the more beaten up they look ----------
// three stages (75% / 50% / 25%): 1 dirt and scuffs, 2 + torn clothes (ragged holes showing skin), 3 + bruises and
// bleeding cuts, and the fighter stoops and pants. Healing above a threshold takes that stage off again. The marks sit
// 1.2 cm proud of the surface they're on and are parented to that body part, so they move with it.
function skinOf(f){const h=f.b.head;if(!h)return 0xe8c0a0;for(const m of h.children)if(m.isMesh&&m.material&&m.material.color)return m.material.color.getHex();return 0xe8c0a0}
// the surfaces a mark can sit on: the bigger visible boxes that make up a body part (not props like Tanjiro's wooden box)
function surfaces(f,g){const named=new Set(Object.values(f.b));const out=[];for(const m of g.children){if(!m.isMesh||!m.visible||!m.geometry||named.has(m)||m.material.transparent||m.userData.deco)continue;
  m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox,sz=bb.getSize(new st.T.Vector3());if(Math.min(sz.y,Math.max(sz.x,sz.z))<.09)continue;out.push([m,bb,sz.y*(sz.x+sz.z)])}
 return out}
function dmgMarks(K,f,stage){const T=st.T,b=f.b;if(f.dmgG)for(const m of f.dmgG)m.parent&&m.parent.remove(m);f.dmgG=[];if(!stage)return;
 let seed=f.key==='a'?7:13;const r=()=>{seed=(seed*9301+49297)%233280;return seed/233280};const skin=skinOf(f);
 const parts=[[b.body,8,1.1],[b.aL,2,.8],[b.aR,2,.8],[b.aLf,2,.8],[b.aRf,2,.8],[b.lL,2,.8],[b.lR,2,.8],[b.lLk,1,.8],[b.lRk,1,.8],[b.head,2,.55]];
 for(const [g,n,sz] of parts){if(!g)continue;const S=surfaces(f,g);if(!S.length)continue;const tot=S.reduce((a,x)=>a+x[2],0);
  const pick=()=>{let q=r()*tot;for(const x of S){q-=x[2];if(q<=0)return x}return S[0]};
  // a flat mark on one of the four upright faces of a real surface (0 front, 1 back, 2 right, 3 left), 6 mm proud of it, kept inside the face
  const put=(w,h,c,face,rz=0,at)=>{const [m,bb]=at||pick();const sx=m.scale.x||1,sy=m.scale.y||1,sz2=m.scale.z||1;const fw=face<2?(bb.max.x-bb.min.x):(bb.max.z-bb.min.z),fh=bb.max.y-bb.min.y;
   const W=Math.min(w*sz/sx,fw*.8),H=Math.min(h*sz/sy,fh*.8);const mk=new T.Mesh(new T.BoxGeometry(W,H,.012/(face<2?sz2:sx)),K.M(c));
   const u=(r()-.5)*(fw-W)*.9,y=(bb.min.y+bb.max.y)/2+(r()-.5)*(fh-H)*.9;
   if(face<2)mk.position.set((bb.min.x+bb.max.x)/2+u,y,face===0?bb.max.z+.006/sz2:bb.min.z-.006/sz2);else{mk.rotation.y=Math.PI/2;mk.position.set(face===2?bb.max.x+.006/sx:bb.min.x-.006/sx,y,(bb.min.z+bb.max.z)/2+u)}
   mk.rotation.z=rz;m.add(mk);f.dmgG.push(mk);return [mk,[m,bb]]};
  const head=g===b.head,k=head?(stage>=3?n:0):n;
  // stage 1: dust and grime, two overlapping blotches so they read as smudges, not tiles
  for(let i=0;i<k;i++){const fc=i%4,c=r()<.5?0x6e5d48:0x4a3a2a,[mk,at]=put(.08+r()*.05,.05+r()*.04,c,fc,r()*.8-.4);const [m2]=put(.05,.04,c,fc,r()*2,at);m2.position.y=mk.position.y+.02;m2.position.z=fc<2?mk.position.z+(fc===0?.001:-.001):m2.position.z}
  // stage 2: torn cloth, ragged holes with skin showing through and frayed dark edges
  if(stage>=2&&!head)for(let i=0;i<Math.ceil(k*.6);i++){const fc=(i+1)%4,[hole,at]=put(.1+r()*.05,.08+r()*.05,skin,fc,r()*.8-.4);
   for(let j=0;j<3;j++){const [e]=put(.03,.05,0x1a1412,fc,r()*3,at);e.position.copy(hole.position);e.position.y+=(r()-.5)*.08;const d=(r()-.5)*.1,o=.002;if(fc<2){e.position.x+=d;e.position.z+=fc===0?o:-o}else{e.position.z+=d;e.position.x+=fc===2?o:-o}}}
  // stage 3: purple bruises and bleeding cuts with a drip running down
  if(stage>=3)for(let i=0;i<Math.max(1,Math.ceil(k*.5));i++){const fc=i%4;put(.09,.07,0x6a3a5a,fc,r());const [c,at]=put(.12,.022,0xb01818,(fc+2)%4,r()*1.2-.6);const [d]=put(.022,.06,0x8a1010,(fc+2)%4,0,at);d.position.copy(c.position);d.position.y-=.035;d.rotation.z=0}}}
S3.hp=function(key,frac){if(!st)return;const f=st.f[key];if(!f||f.flags.gone)return;if(f.hpF!=null&&frac<f.hpF-.004)hitReact(f,f.hpF-frac);f.hpF=frac;const stage=frac<.25?3:frac<.5?2:frac<.75?1:0;if(stage===f.dmg)return;f.dmg=stage;dmgMarks(st.K,f,stage)};
// ---------- the end of a fight: the loser is sent flying off the stage and the winner strikes their own pose ----------
S3.wins={};
function defaultWin(K,me){K.pose(me,{aR:-2.9,aRf:-.2,look:.15})}
// S3.finish[fig](K,winner,loser) (stage/finishers.js): the hero's signature finishing blow - it sends the loser flying
// itself and returns how long it runs before the win pose; without one the loser is simply flung off the stage
S3.finish={};
S3.win=function(key){if(!st||(key!=='a'&&key!=='b'))return;if(st.closeEnd)st.closeEnd();st.winAt=st.t;const s=st,K=s.K,me=s.f[key],foe=K.other(me);const wait=Math.min(2,S3.backlog());
 // a hero beating a Calamity boss gets that hero's own calamity finisher (stage/calamity.js), and a same-show pair its
 // canon one ('hero>boss'); a same-show canon pair of normal fights may have one too (S3.finish['frieren>aura']);
 // everyone else plays their usual finisher
 const mb=String(me.fig).split('_')[0],fb=String(foe.fig).split('_')[0],FC=S3.finCal||{},isCal=S3.calFigs&&S3.calFigs[fb];
 const fin=(isCal&&(FC[mb+'>'+fb]||FC[mb]))||S3.finish[mb+'>'+fb]||S3.finish[me.fig]||S3.finish[mb];
 // the finisher is framed for the standard view: ease the camera back to it and lock dragging until the stage is torn down
 if(fin){s.finLock=1;{const v=S3.view,y0=v.yaw,p0=v.pitch;K.add(K.group(),e=>{const q=Math.min(1,e.t/.35),k=q*q*(3-2*q);v.yaw=y0+(VIEW0.yaw-y0)*k;v.pitch=p0+(VIEW0.pitch-p0)*k;if(!s.space)aimCam(s);return q<1})}
  K.at(wait+.1,()=>{if(st!==s)return;let len=0;me.busy=0;me.won=true;if(S3.touchRun)S3.touchRun(s,me,foe,'win:'+me.fig);s.mv='win:'+me.fig;try{len=fin(K,me,foe)||0}catch(e){console.warn('stage finisher',e);len=-1}// CINE-1230 (the owner 12-18: less cutscene zoom, off by default, a toggle to turn it on): the finisher push-in only runs with
  // Settings > Cinematic zoom. SET is a top-level const in the game (not window.SET), so it is read by name. camZoom in
  // finishers.js is not gated: every call widens the view so a big blow fits in frame.
  if(!(typeof SET==='object'&&SET&&SET.cineZoom!==true)&&(len>0&&S3.FINPUSH[me.fig]||len>0&&S3.FINPUSH[mb]))finPush(s,K,me,foe,S3.FINPUSH[me.fig]||S3.FINPUSH[mb],len);if(len<0){foe.flags.gone=1;foe.vel.set(0,8,-K.toward(foe)*6);len=.4}
   K.at(len,()=>{if(st!==s||s.space)return;winPose(s,K,me,foe)})});return}
 K.at(wait+.1,()=>{if(st!==s)return;foe.flags.gone=1;const d=-K.toward(foe);
  // fling along the screen (camera right) toward the loser's own side, so the flight always reads on screen whatever the view angle
  const R=new s.T.Vector3(1,0,0).applyQuaternion(s.cam.quaternion).setY(0).normalize(),sd=Math.sign(foe.pos.clone().sub(me.pos).dot(R))||1;foe.vel.copy(R.multiplyScalar(sd*9)).add(new s.T.Vector3(0,8,d*2.5));foe.spin=9*d;K.impact(.2,2.6);K.ring(K.chest(foe),0xffffff,1.6,.3,.4);dust(foe.pos,8,.25);
  K.at(.35,()=>{if(st!==s)return;winPose(s,K,me,foe)})})};
// PUSH-1214: finishers that play small in the middle of the arena (a beheading, a sword at the throat, a throat grab)
// get a camera push-in, like an anime close-up: the view narrows to z of its size round the two fighters, keeps both in
// frame with a margin as they move, never shows past the normal view, and eases back out at the end. A finisher that
// moves the camera itself (a zoom-out, the climb to space) takes over and the push-in steps aside.
S3.FINPUSH={tanjiro:.7,jinwoo:.72,aizen:.7,father:.72,makima:.72,linie:.72,muzan:.75,ginjo:.72,katana:.72,suirei:.7,accel:.75,nui:.72,dio:.75,victor:.75,toga:.72,nomu:.75,daki:.72};
// CLOSE-1217 (the owner 12-17: small card effects - a tea cup, a coin, a slice of toast, the Six Eyes - are a few pixels at
// fight size): the first time one of these cards fires in a fight, the camera eases in on that fighter for the length of
// the move and back out, so the prop reads at its real size. Never at 2x/4x, never while another camera move (finisher
// push, space climb, a lean, another close-up) is running, never while the foe is mid-move; later uses play at normal framing.
// Off by default in the game: players turn it on with Settings > Card close-ups (SET.closeups, the owner 12-17).
S3.CLOSE={blindfold:1,black_tea:1,toast:1,union_card:1,arcade_coin:1,rct:1,croquettes:1,und_regen:1,fuuko_manga:1,fuuko_touch:.72,fuuko_gloves:1,transfusion:1,bunker_gear:1,poison_notes:1,herbal_salve:1,senzu:1,nana_float:1,grimoire:1,gakuran:1,sisters_goggles:1,hysterical_strength:1,guts:1,notebook:1,danger_sense:1,ramen:1,noodles:1,kon:1,ainz_delay:1,stone:1,onigiri:1};S3.CLOSEZ=.5;
function cardPush(s,me,foe,id){if(S3.closeOff||(typeof SET==='object'&&SET&&SET.closeups!==true)||s.fast||s.space||s.closeOn||me.won||foe.won||me.flags.fin||foe.flags.fin)return;me.closeSeen=me.closeSeen||{};if(me.closeSeen[id])return;
 if((foe.busy||0)>s.t+.05||(s.look&&s.look.until>s.t))return;me.closeSeen[id]=1;let m=S3.meta[id]||{len:1.4};if(typeof m==='function')m={len:1.6};
 const K=s.K,c=s.cam,L0=c.left,R0=c.right,T0=c.top,B0=c.bottom,u0=s.unit,hh0=(T0-B0)/2,asp=(R0-L0)/(T0-B0),cx0=(L0+R0)/2,cy0=(T0+B0)/2,z=S3.CLOSE[id]>0&&S3.CLOSE[id]<1?S3.CLOSE[id]:S3.CLOSEZ;
 const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},end=Math.min(2.6,(m.len||1.4)+.15);let last=null;s.closeOn=1;
 let over=false;const done=()=>{if(!over){over=true;c.left=L0;c.right=R0;c.top=T0;c.bottom=B0;c.updateProjectionMatrix();s.unit=u0;s.closeOn=0;s.closeEnd=null}return false};s.closeEnd=done;
 K.add(K.group(),(e)=>{if(over)return false;if(st!==s){s.closeOn=0;return false}if(s.space||me.flags.fin||foe.flags.fin||me.won||foe.won)return done();if(last&&(Math.abs(c.left-last[0])>1e-6||Math.abs(c.top-last[1])>1e-6)){over=true;s.closeOn=0;s.closeEnd=null;return false}
  const k=sm(e.t/.35)*(1-sm((e.t-end+.4)/.4));c.updateMatrixWorld(true);const A=K.chest(me).applyMatrix4(c.matrixWorldInverse);
  const hh=hh0*(1+(z-1)*k),hw=hh*asp,cx=Math.max(L0+hw,Math.min(R0-hw,cx0+(A.x-cx0)*k)),cy=Math.max(B0+hh,Math.min(T0-hh,cy0+(A.y+.15-cy0)*k));
  c.left=cx-hw;c.right=cx+hw;c.top=cy+hh;c.bottom=cy-hh;c.updateProjectionMatrix();s.unit=u0*hh/hh0;last=[c.left,c.top];
  if(e.t>=end)return done();return true})}
function finPush(s,K,me,foe,z,len){const c=s.cam,L0=c.left,R0=c.right,T0=c.top,B0=c.bottom,u0=s.unit,hh0=(T0-B0)/2,asp=(R0-L0)/(T0-B0),cx0=(L0+R0)/2,cy0=(T0+B0)/2;let last=null;
 const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},end=len+.25;
 K.add(K.group(),(e)=>{if(st!==s||s.space)return false;if(last&&(Math.abs(c.left-last[0])>1e-6||Math.abs(c.top-last[1])>1e-6))return false;
  const k=sm(e.t/.6)*(1-sm((e.t-end+.7)/.7));c.updateMatrixWorld(true);const iv=c.matrixWorldInverse;
  const A=K.chest(me).applyMatrix4(iv),B=K.chest(foe).applyMatrix4(iv),mx=(A.x+B.x)/2,my=(A.y+B.y)/2+.2;
  const need=Math.max((Math.abs(A.x-B.x)/2+1.6)/asp,Math.abs(A.y-B.y)/2+1.5);const hh=hh0*(1+(Math.min(1,Math.max(z,need/hh0))-1)*k),hw=hh*asp;
  const cx=Math.max(L0+hw,Math.min(R0-hw,cx0+(mx-cx0)*k)),cy=Math.max(B0+hh,Math.min(T0-hh,cy0+(my-cy0)*k));
  c.left=cx-hw;c.right=cx+hw;c.top=cy+hh;c.bottom=cy-hh;c.updateProjectionMatrix();s.unit=u0*hh/hh0;last=[c.left,c.top];
  if(e.t>=end){c.left=L0;c.right=R0;c.top=T0;c.bottom=B0;c.updateProjectionMatrix();s.unit=u0;return false}return true})}
function winPose(s,K,me,foe){me.won=true;const fn=S3.wins[me.fig]||S3.wins[String(me.fig).split('_')[0]]||defaultWin;
   // Default to the camera unless the winner's pose faces the fallen opponent.
   {const o0=me.o,r0=o0.rotation.y,cb=s.camView||s.camBase,dx=foe.pos.x-me.pos.x,dz=foe.pos.z-me.pos.z,tgt0=fn.faceOpponent?(foe.o.visible&&Math.hypot(dx,dz)>.1?Math.atan2(dx,dz):me.face):Math.atan2(cb.x,cb.z)+(me.key==='a'?-.3:.3);let dlt=((tgt0-r0)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;K.add(K.group(),e=>{if(me.o!==o0)return false;const q=Math.min(1,e.t/.4);o0.rotation.y=r0+dlt*q*q*(3-2*q);return q<1})}
   me.busy=0;for(const k of Object.keys(me.pose))delete me.pose[k];try{fn(K,me,foe)}catch(e){console.warn('stage win',e)}}
S3._winPose=(key)=>{if(st)winPose(st,st.K,st.f[key],st.f[key==='a'?'b':'a'])};
S3.figKind=(key)=>st&&st.f[key]?st.f[key].fig:null;
// ---------- hit reactions (the owner 12-11: every character reacts to a hit in its own way, several ways each, never the same
// one twice in a row). A reaction is a kick to the pose springs (head, torso, arms, knees): the body is knocked out of its
// pose and the springs bring it back, so it layers over whatever the fighter is doing and never fights a move's own keys.
// Each style is a set of displacements (rad, + lean = forward); push/hop are m/s away from / up off the attacker.
const REACT={
 snap:{head:-.45,lean:-.18,aR:-.25,aL:-.25},                                   // the head snaps back from a blow to the face
 gut:{lean:.5,head:.25,aR:-.5,aL:-.5,kn:.25,push:.6},                           // doubles over a body blow
 spin:{twist:.6,head:-.15,aR:.3,aL:-.4,push:.5},                                // twisted round by a blow to the shoulder
 stagger:{lean:-.3,kn:.3,aR:.35,aL:.35,aRz:.3,aLz:-.3,push:1.4},                // rocked back a step, arms out for balance
 guard:{aR:-1.1,aL:-1.1,aRz:-.3,aLz:.3,lean:.15,kn:.15,push:.8,head:.15},       // arms snap up and take it on the guard, skids back
 reel:{lean:-.45,head:-.3,aR:.6,aL:.6,aRz:.5,aLz:-.5,push:1.0,hop:1.2},         // lifted off the feet by a big hit
 grit:{lean:.15,kn:.35,head:.2,aR:-.2,aL:-.2,push:.3},                          // sets the feet and grits through it
 knee:{kn:.6,lean:.35,head:.3,aR:.2,aL:-.3},                                    // the legs buckle for a moment
 shrug:{head:-.12,twist:.08},                                                   // barely notices it
 tilt:{head:-.08,twist:-.14,lean:-.05},                                         // a small tilt of the head and shoulders, unimpressed
 glance:{head:.14,twist:.18},                                                   // looks down at where it hit
 wobble:{roll:.35,lean:-.25,head:-.3,push:.8},                                  // rubbery: the whole body wobbles with it
 heavy:{lean:-.12,head:-.15,kn:.12,push:.2},                                   // a giant: a slow, heavy sway
 // signature reactions, each one character's own (look = head turn, aRf/aLf = elbows)
 kdDrunk:{roll:.22,lean:-.2,head:-.3,twist:.3,look:.25,push:.3},              // Kaido: sways off it like a drunk
 kdLaugh:{head:-.55,lean:-.22,aRz:.45,aLz:-.45,aR:.2,aL:.2},                  // Kaido: throws his head back and laughs it off
 skSneer:{head:.14,look:.4,twist:.12},                                        // Sukuna: turns his head and sneers down at it
 skFlex:{aRf:-.7,aLf:-.7,aRz:.35,aLz:-.35,lean:-.06,head:-.1},                // Sukuna: rolls his shoulders, arms flexing
 scArm:{aR:-1.3,aRz:-.45,aRf:-.9,lean:.15,kn:.2,push:.6},                     // Scar: the tattooed right arm comes up to block
 scLow:{twist:.5,kn:.45,lean:.35,head:.2,push:1.0},                           // Scar: rolls with it, staying low like a brawler
 ktHilt:{aR:-.7,aRz:-.5,aRf:-1.2,kn:.35,lean:.25,push:.5},                    // Katana Man: drops into his draw stance, hand to the hilt
 ktJolt:{head:.4,look:-.3,lean:-.22,aR:.3,aL:.3,push:.8},                      // Katana Man: the blade-head jerks to the side
 acGrab:{aR:-1.4,aRz:-.6,aRf:-1.6,head:.15,lean:.05},                         // Accelerator: hand flies to his choker electrode
 acHunch:{lean:.12,twist:-.22,head:.25,aR:.25,aRz:.2,aL:.25,aLz:-.2},         // Accelerator: hunches, irritated, barely moved
 nuTwirl:{twist:.9,aL:-.8,aLz:.4,head:-.15,hop:.8,push:.4},                    // Nui: twirls away with her parasol
 nuPout:{head:.25,look:.3,lean:.1,aR:-.35,aL:-.35,aRf:-.6,aLf:-.6},           // Nui: a sulky pout, fists to her chest
 arPose:{head:-.2,aR:-1.5,aRz:.3,aRf:-.3,lean:-.15},                          // Arthur: recovers straight into a knightly pose
 arFlail:{aR:.8,aL:.8,aRz:.9,aLz:-.9,lean:-.4,head:-.3,push:1.2,hop:.6}};     // Arthur: flails, arms windmilling                                   // a giant: a slow, heavy sway
const REACT_BY={goku:['guard','grit','snap','stagger'],vegeta:['grit','snap','spin'],luffy:['wobble','reel','gut'],gojo:['shrug','tilt','glance'],
 tanjiro:['guard','stagger','gut','knee'],naruto:['reel','gut','stagger','spin'],edward:['guard','stagger','spin'],frieren:['snap','knee','stagger'],
 deku:['guard','gut','reel','knee'],ichigo:['guard','grit','stagger'],levi:['spin','snap','guard'],saitama:['shrug','glance','tilt'],jinwoo:['grit','guard','snap'],
 ainz:['heavy','shrug','tilt'],momon:['grit','heavy'],denji:['reel','gut','spin'],csm:['spin','grit','reel'],maomao:['knee','snap','stagger'],misaka:['guard','spin','stagger'],
 ryuko:['grit','spin','reel'],jotaro:['shrug','grit','tilt'],andy:['gut','reel','snap'],shinra:['spin','stagger','reel'],
 frieza1:['shrug','snap','tilt'],aizen:['shrug','tilt','glance'],sukuna:['skSneer','skFlex','shrug'],dio:['snap','grit','spin'],muzan:['shrug','snap','tilt'],madara:['grit','shrug','snap'],
 igris:['guard','grit'],shalltear:['spin','snap','grit'],nui:['nuTwirl','nuPout','wobble'],katana:['ktHilt','ktJolt','stagger'],boros:['grit','snap'],
 scar:['scArm','scLow','grit'],akaza:['grit','spin','snap'],ginjo:['guard','stagger','spin'],accel:['acGrab','acHunch','shrug'],suirei:['knee','stagger','snap'],victor:['shrug','snap','glance'],arthur:['arPose','arFlail','reel'],
 muscular:['grit','heavy'],kaido:['kdDrunk','kdLaugh','heavy'],aura:['snap','stagger']};
function hitReact(f,drop){const s=st;if(!s||!f.o||f.flags.fin||f.flags.gone||f.won)return;const foe=s.K.other(f),now=s.t,readSource=f.o;
 // the reaction lands with the blow: when the other fighter's staged move is still on its way, wait for it to land
 const land=foe&&foe.lastUse&&foe.lastUse.land>now&&foe.lastUse.land-now<3?foe.lastUse.land-now:0;
 if(f.reactAt&&f.reactAt>now+land-.3)return;f.reactAt=now+land;
 const lr=foe&&foe.lastUse&&foe.lastUse.rec,rec=lr&&!landed(s,lr)?lr:null;
 whenLands(s,rec,land,()=>{if(st!==s||f.flags.fin||f.flags.gone||f.won)return;const base=String(f.fig).split('_')[0];
  let L=REACT_BY[f.fig]||REACT_BY[base];if(!L)L=(f.h||1.8)>2.6?['heavy','grit']:['snap','gut','stagger','spin'];
  const pick=L.length>1?L.filter(k=>k!==f.lastReact):L;const kind=pick[Math.floor(Math.random()*pick.length)];f.lastReact=kind;
  const R=REACT[kind],big=(f.h||1.8)>2.6,amp=Math.min(1.3,.55+drop*6)*(big&&kind!=='heavy'?.5:1)*(f.busy>s.t?.6:1),sg=Math.random()<.5?-1:1;
  f.rx={t0:s.t,R,amp,sg,w:big||kind==='heavy'?6:9,read:{source:readSource,at:s.t,drop,kind,sign:sg}};if(R.roll&&f.b.body)f.b.body.rotation.z+=R.roll*amp*sg;
  if(f.pos.y<.05&&!f.hop){if(R.push)s.K.knock(f,R.push*amp);if(R.hop)f.vel.y+=R.hop*amp}})}
// ---------- fallback figure (never shown in the game: the stage only turns on when both fighters have a real figure) ----------
S3.figs._missing={height:1.7,build:K=>{const g=K.group();const b={};b.body=K.group();b.body.position.y=.8;g.add(b.body);b.body.add(K.box(.4,.8,.3,0x777777,0,.4,0),K.box(.3,.3,.3,0x999999,0,.95,0));g.userData.b=b;return g}};
})();
