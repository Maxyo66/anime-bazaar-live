// Lasting stage damage (RUIN-1230, the owner 12-21: "the new environmental destruction stage design weve been working on with
// codex... id like to incorporate that"). Brings four parts of Codex's Station-Impact arena to every arena of the game:
//  1. cracks, gouges and scorch marks that stay on the floor until the fight ends (Codex: impact-history.js),
//  2. how each attack marks the floor: Codex's skill table, and for every other attack the mark it already threw up for
//     a second (kit.slabs / kit.blast / K.scorch) now leaves its own trace (Codex: deck.js profiles),
//  3. rubble in eight cut shapes that flies, bounces, settles without overlapping and stays (Codex: fragmentBatch),
//  4. the floor breaking: heavy blows, or enough blows on one spot, split it into sunken plates with lifted slabs round it.
// Not brought over: Codex's own five station maps with rooms below. The game's arenas have no room under the floor.
//
// How it hangs on: this file only wraps what others export (S3.mount/unmount, K.scorch, K.impact, S3.kit.slabs/blast), so
// no shared stage file changes. It does nothing unless the stage is mounted with cfg.ruin (Settings > Lasting stage damage).
// Looks only: it never touches damage, timing, positions of fighters or the fight's own dice (Math.random only).
// Cost: marks are stamped by the graphics card into one 1024 px picture (nothing is uploaded per hit) drawn as one flat
// sheet; rubble is at most a handful of draw calls. Everything is freed when the stage goes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.kit)return;
const R=Math.random,rr=(a,b)=>a+(b-a)*R(),TAU=Math.PI*2,cl=(x,a,b)=>x<a?a:x>b?b:x;
const SIZE=1024,GRID=128,SHEET_Y=.02,LANE=.62;
// Codex's skill table: [strength, reach in metres, kind]. down = breaks the floor, flare = burns it, side = a sweep across it
const SKILL={kd_bagua:[2.18,2.2,'down'],titan_stomp:[1.55,2.2,'down'],corna:[.42,1.9,'flare'],shinra_maki:[.18,1.5,'flare'],full_throttle:[.14,1.4,'flare'],
 adolla_burst:[.23,1.5,'flare'],devils_footprints:[.065,.8,'flare'],boro_breath:[.46,2.1,'flare'],thunder_bagua:[.2,1.24,'side'],ft_kick:[.08,1.03,'side'],bunker_gear:null};
// what lies under the top layer, and what the rubble is made of, per kind of floor (S3.arena().surf)
const SURF={grass:{under:0x5a3f28,mix:.9,min:.55,rub:[0x6b4a30,0x574030,0x7b6a58],set:'stone'},sand:{under:0x8a6a44,mix:.6,min:.35,rub:[0xb08c5c,0x93744c,0x7c6448],set:'stone'},
 wood:{under:0x2e1d12,mix:.8,rub:null,set:'wood'},ice:{under:0x5f8fb4,mix:.5,rub:[0xd8f0fb,0xa9d6ec,0x86b9d6],set:'ice'},metal:{under:0x20262e,mix:.8,rub:null,set:'metal'},_:{under:0x2b2624,mix:.6,rub:null,set:'stone'}};
// floors that sound like one thing and are made of another (the sound list only knows six kinds)
const FLOOR={gorteau:'_',shifort:'_',mugen:'_',railyard:'_',yoshiwara:'_',xcution:'glass'};SURF.glass={under:0x0c1216,mix:.7,rub:null,set:'ice'};
// ---------------------------------------------------------------- the stamp sheet: 8 marks drawn once per session
// red = brightness (half = the floor's own colour), green = how much of the layer below shows, alpha = coverage
let ATLAS=null;
function atlas(){if(ATLAS)return ATLAS;const C=document.createElement('canvas');C.width=2048;C.height=1024;const c=C.getContext('2d');let seed=40961;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296,rn=(a,b)=>a+(b-a)*rnd();
 const col=(b,g,a)=>`rgba(${Math.round(cl(b,0,2)*127)},${Math.round(cl(g,0,1)*255)},0,${a})`,pt=(a,d)=>[Math.cos(a)*d,Math.sin(a)*d];
 const poly=(P,f)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=f;c.fill()},
  line=(P,f,w)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=f;c.lineWidth=w;c.stroke()};
 // a crack: thin wedge that wanders and forks, with a lit far lip
 const crack=(x,y,a,len,w,deep=1)=>{const n=Math.max(3,Math.round(len/.07));let px=x,py=y,L=[[x,y,w]];for(let i=1;i<=n;i++){a+=rn(-.42,.42);px+=Math.cos(a)*len/n;py+=Math.sin(a)*len/n;L.push([px,py,w*(1-i/n)+.0025]);if(deep&&i>1&&rnd()<.24)crack(px,py,a+(rnd()<.5?1:-1)*rn(.5,1.1),len*(1-i/n)*.6,w*.55,deep-1)}
  const side=s=>L.map(([X,Y,W],i)=>{const q=L[Math.min(i+1,L.length-1)],p=L[Math.max(0,i-1)],an=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2;return [X+Math.cos(an)*W*s,Y+Math.sin(an)*W*s]});
  line(L.map(q=>[q[0]+.006,q[1]+.007]),col(1.5,.1,.55),w*.9);poly([...side(.55),...side(-.55).reverse()],col(.16,1,.96))};
 const dust=(r0,b,g,a)=>{const q=c.createRadialGradient(0,0,0,0,0,r0);q.addColorStop(0,col(b,g,a));q.addColorStop(.55,col(b,g,a*.55));q.addColorStop(1,col(b,g,0));c.fillStyle=q;c.fillRect(-1,-1,2,2)};
 const chips=(n,r0,r1)=>{for(let i=0;i<n;i++){const [x,y]=pt(rn(0,TAU),r0+(r1-r0)*Math.pow(rnd(),1.4)),u=rn(.006,.026);const t=rn(0,TAU),P=[0,1.9,3.6].map(k=>[x+Math.cos(t+k)*u,y+Math.sin(t+k)*u]);poly(P.map(p=>[p[0]+.006,p[1]+.006]),col(.3,.8,.7));poly(P,col(rn(.75,1.35),rnd()*.6,.95))}};
 // ragged plates round a centre: rings of irregular tiles, each its own shade, gaps between them
 const plates=(r0,r1,n,gap,tone)=>{const A=[];for(let i=0;i<n;i++)A.push(i/n*TAU+rn(-.09,.09));const in_=A.map(()=>r0*rn(.8,1.15)),ou=A.map(()=>r1*rn(.82,1.12));for(let i=0;i<n;i++){const j=(i+1)%n,a=A[i],b=A[j]+(j?0:TAU),m=(a+b)/2,mr=(in_[i]+in_[j]+ou[i]+ou[j])/4,cx=Math.cos(m)*mr,cy=Math.sin(m)*mr;const sh=(P,k)=>P.map(([x,y])=>[cx+(x-cx)*k,cy+(y-cy)*k]);
   const P=[pt(a,in_[i]),pt(a,ou[i]),pt(m,Math.max(ou[i],ou[j])*rn(.96,1.07)),pt(b,ou[j]),pt(b,in_[j])],q=sh(P,1-gap);const lit=.5+.5*Math.sin(m+.8),br=tone*(.72+.5*lit)*rn(.9,1.1);
   poly(q.map(p=>[p[0]+.011,p[1]+.013]),col(.12,1,.9));poly(q,col(br,.22+rnd()*.25,1));line([q[0],q[1],q[2]],col(br*1.4,.1,.8),.007);line([q[2],q[3],q[4]],col(br*.55,.7,.8),.008);if(rnd()<.55)line([sh(P,.8)[rnd()<.5?0:1],[cx+rn(-.02,.02),cy+rn(-.02,.02)],sh(P,.85)[3]],col(.3,.9,.75),.006)}};
 const cell=(k,fn)=>{c.save();c.beginPath();c.rect(k%4*512,(k>>2)*512,512,512);c.clip();c.translate(k%4*512+256,(k>>2)*512+256);c.scale(246,246);c.lineJoin='round';c.lineCap='round';fn();c.restore()};
 for(const k of [0,1])cell(k,()=>{dust(.62,.55,.6,.5);plates(.1,.34,k?8:7,.1,.95);poly(Array.from({length:9},(_,i)=>pt(i/9*TAU,rn(.05,.12))),col(.3,1,.95));const n=k?9:11;for(let i=0;i<n;i++)crack(...pt(i/n*TAU+rn(-.2,.2),.3),i/n*TAU+rn(-.2,.2),rn(.3,.62),rn(.016,.032));chips(46,.2,.85)});
 for(const k of [2,3])cell(k,()=>{dust(.98,.5,.7,.75);poly(Array.from({length:22},(_,i)=>pt(i/22*TAU,rn(.6,.7))),col(.2,1,1));plates(.44,.68,k===2?15:13,.09,.98);plates(.2,.43,k===2?9:10,.13,.72);plates(.03,.19,5,.12,.6);for(let i=0;i<13;i++)crack(...pt(i/13*TAU+rn(-.15,.15),.66),i/13*TAU+rn(-.2,.2),rn(.18,.31),rn(.02,.036));chips(80,.3,.95)});
 for(const k of [4,5])cell(k,()=>{const n=72,ph=[rn(0,TAU),rn(0,TAU),rn(0,TAU)],ring=(r0,v)=>Array.from({length:n},(_,i)=>{const t=i/n*TAU;return pt(t,r0*(1+v*(.5*Math.sin(3*t+ph[0])+.35*Math.sin(5*t+ph[1])+.3*Math.sin(11*t+ph[2])+rn(-.12,.12))))});c.filter='blur(7px)';dust(.98,.38,.5,.5);for(const [r0,al] of [[.76,.16],[.68,.2],[.58,.26],[.46,.36],[.33,.5]])poly(ring(r0,.24),col(.24,.4,al));c.filter='blur(3px)';for(let i=0;i<15;i++){const t=rn(0,TAU),r0=rn(.4,.62),l=rn(.12,.3),w=rn(.03,.07);poly([pt(t-w/r0,r0),pt(t+rn(-.06,.06),r0+l),pt(t+w/r0,r0)],col(.22,.4,.3))}c.filter='none';for(let i=0;i<(k===5?6:4);i++)crack(...pt(i*1.3+rn(0,.5),.1),i*1.3+rn(0,.5),rn(.22,.42),.016);chips(30,.15,.8)});
 // a gouge runs along +x from the point of contact
 cell(6,()=>{c.save();c.scale(1,.55);dust(.9,.45,.7,.5);c.restore();const T=[],B=[];for(let i=0;i<=16;i++){const u=i/16,w=.105*Math.sin(Math.PI*Math.pow(u,.6))+.004;T.push([-.8+1.6*u,-w*rn(.7,1.3)]);B.push([-.8+1.6*u,w*rn(.7,1.3)])}poly([...T,...B.slice().reverse()],col(.2,1,1));line(B,col(1.45,.2,.9),.014);line(T,col(.42,.8,.8),.012);for(let i=2;i<15;i+=2)for(const s of [-1,1]){const p=s<0?T[i]:B[i];crack(p[0],p[1],s*rn(.5,1.1),rn(.12,.3),.015,0)}chips(40,.1,.7)});
 cell(7,()=>{dust(.5,.55,.6,.4);for(let i=0;i<7;i++){const [x,y]=pt(rn(0,TAU),rn(.05,.42)),u=rn(.04,.1);poly(Array.from({length:7},(_,j)=>[x+Math.cos(j/7*TAU)*u*rn(.7,1.2),y+Math.sin(j/7*TAU)*u*rn(.7,1.2)]),col(.34,1,.9));line([[x-u*.6,y+u*.8],[x+u*.6,y+u*.8]],col(1.4,.2,.7),.01)}for(let i=0;i<5;i++)crack(rn(-.1,.1),rn(-.1,.1),i/5*TAU+rn(-.3,.3),rn(.2,.42),.013,1);chips(50,.1,.7)});
 return ATLAS=C}
// ---------------------------------------------------------------- rubble shapes (Codex's eight outlines)
const OUT=[[[-.5,-.18],[-.16,-.5],[.47,-.31],[.36,.22],[-.22,.5]],[[-.44,-.5],[.33,-.42],[.5,-.12],[.25,.45],[-.15,.5],[-.5,.12]],[[-.5,-.4],[.5,-.5],[.23,.22],[-.38,.5]],[[-.5,-.43],[.44,-.5],[.5,.07],[-.14,.5],[-.49,.27]],[[-.49,-.5],[.5,-.13],[-.31,.5]],[[-.5,-.5],[.27,-.45],[.5,-.17],[.31,.5],[-.4,.35]],[[-.5,-.35],[-.03,-.49],[.48,-.4],[.41,.5],[.03,.42],[-.31,.49]],[[-.5,-.46],[.38,-.5],[.5,-.32],[.31,.44],[-.46,.5]]];
const SETS={stone:[0,1,2,3],ice:[4,5,2],wood:[7,4],metal:[6,3]};
function shapeGeo(T,k){const P=OUT[k],n=P.length,D=[],top=[],base=[];P.forEach(([x,z],i)=>{const s=k<3?.62+.22*Math.cos(i*4):.94;base.push([x,-.5,z]);top.push([x*s+.04*(k<3),k===6?.08+Math.abs(x)*.8:k<3?.32+.18*Math.cos(i*3):.5,z*s])});
 for(let j=1;j<n-1;j++)D.push(...base[0],...base[j],...base[j+1],...top[0],...top[j+1],...top[j]);for(let i=0;i<n;i++){const j=(i+1)%n;D.push(...base[i],...top[i],...top[j],...base[i],...top[j],...base[j])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(D,3));g.computeVertexNormals();return g}
// ---------------------------------------------------------------- one stage's damage
function build(s){const T=s.T,K=s.K,Rn=s.R,EXT=13*Math.min(1.6,Math.max(1,s.gz||1)),H=EXT/2,surf=SURF[FLOOR[s.groundId]||(S3.arena()||{}).surf]||SURF._;
 const root=new T.Group();root.name='ruin';s.decals.add(root);
 // --- where is there floor? the static world seen from straight above, once: heights just over and under y=0
 const heights=(()=>{const rt=new T.WebGLRenderTarget(GRID,GRID,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}),cam=new T.OrthographicCamera(-H,H,H,-H,.01,12);cam.up.set(0,0,-1);
  const m=new T.ShaderMaterial({vertexShader:'varying float y;void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p;y=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float y;void main(){gl_FragColor=vec4(clamp((y+.5)/1.275,0.,1.),1.,0.,1.);}'});
  const hid=[],hide=o=>{if(o.visible){o.visible=false;hid.push(o)}},sc=s.scene,bg=sc.background,fog=sc.fog,au=Rn.shadowMap.autoUpdate,old=Rn.getRenderTarget(),cc=Rn.getClearColor(new T.Color()).getHex(),ca=Rn.getClearAlpha();
  for(const o of sc.children)if(o!==s.world&&!o.isLight)hide(o);s.world.traverse(o=>{const ms=o.isMesh&&(Array.isArray(o.material)?o.material:[o.material]);if(ms&&ms.some(q=>q&&(q.userData.abVar==='water'||q.transparent)))hide(o)});
  const read=y=>{cam.position.set(0,y,0);cam.lookAt(0,-1,0);cam.updateMatrixWorld();Rn.setRenderTarget(rt);Rn.setClearColor(0,0);Rn.clear();Rn.render(sc,cam);const b=new Uint8Array(GRID*GRID*4);Rn.readRenderTargetPixels(rt,0,0,GRID,GRID,b);const o=new Float32Array(GRID*GRID);for(let i=0;i<o.length;i++)o[i]=b[i*4+1]>127?b[i*4]/255*1.275-.5:-9;return o};
  let low,high;try{sc.background=null;sc.fog=null;sc.overrideMaterial=m;Rn.shadowMap.autoUpdate=false;low=read(.35);high=read(4)}finally{sc.overrideMaterial=null;sc.background=bg;sc.fog=fog;Rn.shadowMap.autoUpdate=au;Rn.setRenderTarget(old);Rn.setClearColor(cc,ca);for(const o of hid)o.visible=true;rt.dispose();m.dispose()}
  return {low,high}})();
 // image row 0 is the bottom of the picture = +z
 const cellOf=(x,z)=>{const i=Math.floor((x+H)/EXT*GRID),j=Math.floor((H-z)/EXT*GRID);return i<0||j<0||i>=GRID||j>=GRID?-1:j*GRID+i};
 const floorAt=(x,z)=>{const c=cellOf(x,z);if(c<0)return -9;const y=heights.low[c];return Math.abs(y)<.13?y:-9},openAt=(x,z)=>{const c=cellOf(x,z);return c>=0&&Math.abs(heights.low[c])<.13&&heights.high[c]<.2};
 const md=new Uint8Array(GRID*GRID*4);let floorCells=0;for(let i=0;i<GRID*GRID;i++){const ok=Math.abs(heights.low[i])<.13;if(ok)floorCells++;md[i*4]=md[i*4+3]=ok?255:0}
 const mask=new T.DataTexture(md,GRID,GRID,T.RGBAFormat);mask.minFilter=mask.magFilter=T.LinearFilter;mask.needsUpdate=true;
 // --- the picture of the damage, and the pen that stamps into it
 const rt=new T.WebGLRenderTarget(SIZE,SIZE,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false});rt.texture.anisotropy=4;
 const at=new T.CanvasTexture(atlas());at.minFilter=T.LinearMipmapLinearFilter;at.anisotropy=4;at.premultiplyAlpha=false;
 const pen=new T.ShaderMaterial({uniforms:{at:{value:at},mk:{value:mask},cell:{value:new T.Vector2()},tint:{value:new T.Color()},und:{value:new T.Color()},gm:{value:surf.min||0},k:{value:1},q:{value:new T.Vector4()},h:{value:H}},depthTest:false,depthWrite:false,side:T.DoubleSide,transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:'uniform vec4 q;uniform float h;varying vec2 u,w;void main(){u=position.xy;vec2 p=vec2(q.z*u.x-q.w*u.y,q.w*u.x+q.z*u.y)+q.xy;w=vec2(p.x,-p.y)/h*.5+.5;gl_Position=vec4(p.x/h,-p.y/h,0.,1.);}',
  fragmentShader:'uniform sampler2D at,mk;uniform vec2 cell;uniform vec3 tint,und;uniform float k,gm;varying vec2 u,w;void main(){vec4 t=texture2D(at,(cell+.5+u*.478)/vec2(4.,2.));float a=t.a*k*smoothstep(.45,.75,texture2D(mk,w).r);vec2 e=abs(w-.5)*2.;a*=1.-smoothstep(.93,1.,max(e.x,e.y));gl_FragColor=vec4(mix(tint,und,max(t.g,gm))*t.r*2.*a,a);}'});
 const pq=new T.Mesh(new T.PlaneGeometry(2,2),pen);pq.frustumCulled=false;const ps=new T.Scene(),pc=new T.Camera();ps.add(pq);
 const paint=(fn)=>{const old=Rn.getRenderTarget(),ac=Rn.autoClear,cc=Rn.getClearColor(new T.Color()).getHex(),ca=Rn.getClearAlpha();Rn.autoClear=false;Rn.setRenderTarget(rt);try{fn()}finally{Rn.setRenderTarget(old);Rn.autoClear=ac;Rn.setClearColor(cc,ca)}s.dirty=1};
 paint(()=>{Rn.setClearColor(0,0);Rn.clear()});
 // --- the sheet: lit and shaded like the floor, drawn right after the scenery and before anybody stands on it, pulled a
 // little toward the camera in depth only, so flat tiles never blink through it and feet are never covered by it
 const base=s.mat(0xffffff),mt=new T.MeshToonMaterial({color:0xffffff,map:rt.texture,gradientMap:s.grad,depthWrite:false});mt.blending=T.CustomBlending;mt.blendSrc=T.OneFactor;mt.blendDst=T.OneMinusSrcAlphaFactor;mt.blendSrcAlpha=T.ZeroFactor;mt.blendDstAlpha=T.OneFactor;
 mt.onBeforeCompile=sh=>{base.onBeforeCompile(sh);sh.vertexShader=sh.vertexShader.replace('gl_Position=projectionMatrix*mvPosition;','gl_Position=projectionMatrix*mvPosition;gl_Position.z-=.0044*gl_Position.w;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <output_fragment>','if(diffuseColor.a<.004)discard;\n#include <output_fragment>\ngl_FragColor.a=diffuseColor.a;').replace('#include <fog_fragment>','')};mt.customProgramCacheKey=()=>'ablook-ruin';
 // opaque materials get alpha 1 from three unless told otherwise
 mt.defines={...(mt.defines||{})};const sheet=new T.Mesh(new T.PlaneGeometry(EXT,EXT),mt);sheet.rotation.x=-Math.PI/2;sheet.position.y=SHEET_Y;sheet.receiveShadow=true;sheet.castShadow=false;sheet.renderOrder=-1;sheet.onAfterRender=()=>{if(!D.count)sheet.visible=false};sheet.userData.acne=1;sheet.name='ruin sheet';root.add(sheet);
 s.world.traverse(o=>{if(o.isMesh&&!o.renderOrder){const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.every(q=>q&&!q.transparent))o.renderOrder=-2}});
 // --- the floor's own colour where a blow lands
 const ray=new T.Raycaster(),col=new T.Color(),DOWN=new T.Vector3(0,-1,0),O3=new T.Vector3();
 // looked up on a .6 m grid and remembered; the area round the fighters is filled in one spot per step, so a blow never waits for it
 const G=.6,seen=new Map(),todo=[];for(let i=-7;i<=7;i++)for(let j=-6;j<=6;j++)todo.push([i,j]);todo.sort((p,q)=>Math.hypot(...q)-Math.hypot(...p));
 const spotAt=(i,j)=>{const k=i+','+j;let c=seen.get(k);if(!c){c=spotColour(i*G,j*G);seen.set(k,c)}return c},look=()=>{const q=todo.pop();if(q)spotAt(q[0],q[1])};
 const spotColour=(x,z)=>{O3.set(x,.34,z);ray.set(O3,DOWN);ray.far=.6;let hit=null;try{hit=ray.intersectObject(s.world,true).find(h=>{const m=Array.isArray(h.object.material)?h.object.material[h.face?h.face.materialIndex:0]:h.object.material;return m&&m.visible!==false&&m.color&&h.face&&h.face.normal.y>.5})}catch(e){}
  if(!hit)return new T.Color(0x77706a);const o=hit.object,m=Array.isArray(o.material)?o.material[hit.face.materialIndex]:o.material,c=m.color.clone();if(o.isInstancedMesh&&o.instanceColor){o.getColorAt(hit.instanceId,col);c.multiply(col)}return c};
 // the most typical of seven spots, so a painted line or a stray patch doesn't colour the whole break
 const colourAt=(x,z)=>{const i=Math.round(x/G),j=Math.round(z/G),L=[[0,0],[1,0],[-1,1],[0,-1],[-1,-1],[1,-1],[0,1]].map(([a,b])=>spotAt(i+a,j+b)),far=(a,b)=>Math.abs(a.r-b.r)+Math.abs(a.g-b.g)+Math.abs(a.b-b.b);return L.reduce((m,q)=>{const d=L.reduce((t,o)=>t+Math.min(.5,far(q,o)),0);return !m||d<m.d?{c:q,d}:m},null).c.clone()};
 // --- rubble
 const CAP=s.q&&s.q.lvl>0?44:88,SLABS=22,kinds=SETS[surf.set],P=[],SL=[],pools=new Map(),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),SC=new T.Vector3();let awake=0,redraw=false;
 const pool=k=>{let m=pools.get(k);if(m)return m;m=new T.InstancedMesh(shapeGeo(T,k),K.M(0xffffff),CAP+SLABS);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array((CAP+SLABS)*3),3);m.count=0;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.userData.acne=1;m.name='ruin rubble';root.add(m);pools.set(k,m);return m};
 for(const k of kinds)pool(k); // made with the stage, so the first blow doesn't stall
 const tone=(c,i)=>{const o=surf.rub?new T.Color(surf.rub[i%surf.rub.length]).lerp(c,.35):c.clone().multiplyScalar(.95);return o.multiplyScalar(rr(.72,1.08))};
 const draw=()=>{for(const m of pools.values())m.count=0;const put=(p,y)=>{const m=pool(p.k);E.set(p.rx,p.ry,p.rz);Q.setFromEuler(E);M.compose(V.set(p.x,y,p.z),Q,SC.set(p.w,p.h,p.d));m.setMatrixAt(m.count,M);m.setColorAt(m.count++,p.c)};for(const p of P)put(p,p.y);for(const p of SL)put(p,p.y);for(const m of pools.values()){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}s.dirty=1;redraw=false};
 const lane=()=>{const a=s.f.a.home,b=s.f.b.home;return [Math.min(a.x,b.x)-LANE,Math.max(a.x,b.x)+LANE,Math.min(a.z,b.z)-.7,Math.max(a.z,b.z)+.7]};
 // where a piece comes to rest: on open floor, off the fighters' path, beside its neighbours and never inside them
 const settle=p=>{const L=lane(),r=p.r;for(let n=0;n<14;n++){let moved=false;if(p.x>L[0]-r&&p.x<L[1]+r&&p.z>L[2]&&p.z<L[3]){p.x=p.x>=(L[0]+L[1])/2?L[1]+r+.01:L[0]-r-.01;moved=true}
   for(const q of [...P,...SL])if(q!==p&&q.rest){const dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz),m=(r+q.r)*.96;if(d<m){const k=(m-d+.004)/(d||1);p.x+=d?dx*k:m;p.z+=dz*k;moved=true}}
   if(!moved)break;if(n===13)return false}
  if(!openAt(p.x,p.z))return false;p.y=Math.max(0,floorAt(p.x,p.z))+p.h*.5;p.rx=p.rz=0;p.vx=p.vy=p.vz=0;p.rest=true;return true};
 const drop=p=>{const i=P.indexOf(p);if(i>=0)P.splice(i,1);redraw=true};
 const burst=(x,z,n,size,force,c,dir)=>{n=Math.round(n*(CAP<60?.6:1));for(let i=0;i<n;i++){if(P.length>=CAP){const o=P.reduce((a,b)=>!a||b.rest&&b.w*b.d<a.w*a.d&&b.rest?b:a,null);if(!o)break;drop(o)}
   const k=kinds[Math.floor(R()*kinds.length)],big=i<n*.25,q=size*(big?rr(1.2,1.8):rr(.5,1)),wood=surf.set==='wood',metal=surf.set==='metal',w=q*(wood?2.3:metal?1.5:1.1),h=q*(wood?.22:metal?.16:k===3||surf.set==='ice'?rr(.3,.45):rr(.45,.8)),d=q*(wood?rr(.3,.45):rr(.7,1.05)),a=dir!=null&&R()<.7?dir+rr(-.6,.6):rr(0,TAU),f=force*rr(.55,1.2);
   P.push({k,w,h,d,r:Math.max(w,d)*.52,x:x+Math.cos(a)*rr(.1,.4),z:z+Math.sin(a)*rr(.1,.4),y:.15,vx:Math.cos(a)*f,vz:Math.sin(a)*f,vy:rr(1.8,3.4)*(big?.8:1)*Math.sqrt(force/2),rx:0,ry:rr(0,TAU),rz:0,sx:rr(-9,9),sz:rr(-9,9),c:tone(c,i),rest:false,n:0})}
  // reduced motion: the pieces simply lie where they would have landed
  if(s.rm){for(const p of P.filter(p=>!p.rest)){const t=.55;p.x+=p.vx*t;p.z+=p.vz*t;if(!settle(p))drop(p)}draw()}else{awake=1}};
 // lifted slabs round a broken floor: tilted outward, foot in the ground, off the path
 const slabs=(x,z,r,c)=>{const n=9;for(let i=0;i<n&&SL.length<SLABS;i++){const a=i/n*TAU+rr(-.15,.15),d=r*rr(.86,1.02),k=surf.set==='wood'?7:3,w=rr(.42,.68)*Math.min(1.25,r/1.7),q={k,w,h:rr(.09,.14),d:w*rr(.5,.75),x:x+Math.cos(a)*d,z:z+Math.sin(a)*d,rx:0,ry:-a+Math.PI/2,rz:0,c:tone(c,i),rest:true,t:rr(.3,.52),up:0};q.r=w*.6;pool(k);
   const L=lane();if(q.x>L[0]-q.r&&q.x<L[1]+q.r&&q.z>L[2]&&q.z<L[3]||!openAt(q.x,q.z)||[...SL,...P].some(o=>o.rest&&Math.hypot(o.x-q.x,o.z-q.z)<o.r+q.r))continue;q.gx=q.x;q.gz=q.z;SL.push(q)}
  if(s.rm){for(const q of SL)lift(q,1);draw()}else awake=1};
 // the slab turns about its inner edge: outer edge up. Written as a tilt of the local x axis after the turn (order YXZ)
 const lift=(q,k)=>{q.up=k;E.order='XYZ';const T1=new T.Quaternion().setFromAxisAngle(V.set(0,1,0),q.ry),T2=new T.Quaternion().setFromAxisAngle(V.set(1,0,0),-q.t*k*(q.flat?0:1));T1.multiply(T2);const e=new T.Euler().setFromQuaternion(T1,'XYZ');q.rx=e.x;q.rz=e.z;q._ry=e.y;q.y=q.flat?-.03:-.02+k*q.d*.5*Math.sin(q.t)*.85};
 const people=[];const crowd=()=>{people.length=0;for(const k of ['a','b']){const f=s.f[k];if(f.o&&f.o.visible&&!f.flags.gone&&f.o.position.y<.6)people.push([f.o.position.x,f.o.position.z,.3*(f.h||1.8)/1.8+(f.flags.fin?.25:0)])}for(const o of s.fxRoot.children){const u=o.userData;if(u&&u.b&&u.fighter&&!u.ghost&&o.visible&&o.position.y<.4)people.push([o.position.x,o.position.z,.3*Math.min(3,(u.h||1.8)/1.8)])}return people};
 const step=dt=>{if(todo.length)look();if(!P.length&&!SL.length)return;dt=Math.min(.05,dt);let live=false;
  for(let i=P.length-1;i>=0;i--){const p=P[i];if(p.rest)continue;live=true;p.vy-=11*dt;p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.rx+=p.sx*dt;p.rz+=p.sz*dt;const c=cellOf(p.x,p.z),g=c<0?-9:heights.low[c];
   if(c>=0&&heights.high[c]>.2&&p.y<heights.high[c]&&p.y<1){p.x-=p.vx*dt;p.z-=p.vz*dt;p.vx*=-.35;p.vz*=-.35}
   if(p.y<-3||c<0&&p.y<0){P.splice(i,1);continue}
   if(p.y<g+p.h*.5&&g>-.5&&p.vy<0){p.y=g+p.h*.5;p.n++;p.vy*=-.3;p.vx*=.5;p.vz*=.5;p.sx*=.4;p.sz*=.4;p.rx*=.4;p.rz*=.4;if(p.n>2||Math.abs(p.vy)<.5){if(!settle(p)&&(p.n>5||!openAt(p.x,p.z))){P.splice(i,1)}else if(!p.rest){p.vx=rr(-1,1);p.vz=rr(-1,1);p.vy=1.2}}}}
  for(const q of SL)if(q.up<1&&!q.flat){lift(q,Math.min(1,q.up+dt*6));live=true}
  // feet push loose pieces aside and tread lifted slabs flat, so nobody walks through them
  for(const [x,z,r] of crowd()){for(const p of P)if(p.rest){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),m=r+p.r;if(d<m){const k=Math.min(m-d,5*dt)/(d||1);p.x+=(d?dx:1)*k;p.z+=dz*k;p.y=Math.max(0,floorAt(p.x,p.z))+p.h*.5;live=true}}
   for(const q of SL)if(!q.flat&&Math.hypot(q.x-x,q.z-z)<r+q.r*.8){q.flat=1;lift(q,1);live=true}}
  if(live||redraw)draw();else if(awake)awake=0};
 // --- marks
 const cells=[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]],marks=[],spots=[];
 const stamp=(i,x,z,r,a,k,tint,und)=>{const u=pen.uniforms;u.cell.value.set(cells[i][0],1-cells[i][1]);u.q.value.set(x,z,Math.cos(a)*r,Math.sin(a)*r);u.k.value=k;u.tint.value.copy(tint);u.und.value.copy(und);paint(()=>Rn.render(ps,pc));sheet.visible=true;marks.push(i);if(marks.length>200)marks.shift();D.count++};
 const under=c=>c.clone().lerp(new T.Color(surf.under),surf.mix);
 {const u=pen.uniforms;u.k.value=0;paint(()=>Rn.render(ps,pc));M.makeScale(0,0,0);for(const m of pools.values()){m.setMatrixAt(0,M);m.setColorAt(0,col);m.count=1}}
 const D={count:0,breaks:0,root,target:rt,
  // kind: down (cracks, then the floor gives way), side (a gouge along dir), flare (burn), chips
  hit(p,r,kind,power,dir){if(s.space||!s.world.visible||!isFinite(p.x+p.z)||p.y>.9)return false;const x=p.x,z=p.z;if(floorAt(x,z)<-1&&floorAt(x+.3,z)<-1&&floorAt(x-.3,z)<-1)return false;r=cl(r,.35,3.2);const c=colourAt(x,z),un=under(c),a=rr(0,TAU);
   if(kind==='flare'){stamp(R()<.5?4:5,x,z,r*1.15,a,.85,new T.Color(0x3a2c24).lerp(c,.25),new T.Color(0x0e0a09));if(power>.15)burst(x,z,3,.09,1.6,c);return true}
   if(kind==='side'){stamp(6,x+(dir?dir.x*r*.55:0),z+(dir?dir.z*r*.55:0),r*1.25,dir?Math.atan2(dir.z,dir.x):a,1,c,un);burst(x,z,5,.11,2.2,c,dir?Math.atan2(dir.z,dir.x):null);return true}
   if(kind==='chips'){stamp(7,x,z,r*.9,a,.9,c,un);burst(x,z,4,.1,1.8,c);return true}
   // blows on one spot add up
   let q=spots.find(o=>Math.hypot(o.x-x,o.z-z)<Math.max(o.r,r)*.55);if(!q)spots.push(q={x,z,r,w:0,b:0});q.w+=power;
   for(const o of P)if(o.rest&&Math.hypot(o.x-x,o.z-z)<r){const e=Math.atan2(o.z-z,o.x-x);o.rest=false;o.n=0;o.vx=Math.cos(e)*rr(1,2);o.vz=Math.sin(e)*rr(1,2);o.vy=rr(1,2);awake=1}
   if(q.w>=1&&(!q.b||r>q.r*1.3)){q.b=1;q.r=Math.max(r,q.r);D.breaks++;stamp(R()<.5?2:3,x,z,q.r*1.2,a,1,c,un);slabs(x,z,q.r*.95,c);burst(x,z,14,.15,3,c);return true}
   if(q.b){burst(x,z,6,.12,2.4,c);if(q.n>3)return true;q.n=(q.n||0)+1;const e=rr(0,TAU);stamp(7,x+Math.cos(e)*q.r*.8,z+Math.sin(e)*q.r*.8,r*.5,a,1,c,un);return true}
   stamp(R()<.5?0:1,x,z,r*1.15,a,1,c,un);burst(x,z,power>.5?9:6,.12,2.3,c);return true},
  burn(p,r,c,o){if(s.space||!s.world.visible)return;const f=colourAt(p.x,p.z);stamp(4+(R()<.5?1:0),p.x,p.z,cl(r,.2,3.2)*1.2,rr(0,TAU),cl((o||.5)*1.25,.3,.9),new T.Color(c).lerp(f,.2),new T.Color(c).multiplyScalar(.45))},
  step,snapshot:()=>({marks:D.count,breaks:D.breaks,rubble:P.length,resting:P.filter(p=>p.rest).length,slabs:SL.length,floor:+(floorCells/GRID/GRID).toFixed(2),draws:[...pools.values()].filter(m=>m.count).length+(sheet.visible?1:0),surf:surf.set}),
  pieces:()=>[...P,...SL],kinds:()=>marks.slice(),floorAt,openAt,lane,
  dispose(){rt.dispose();at.dispose();mask.dispose();pen.dispose();pq.geometry.dispose()}};
 return D}
// ---------------------------------------------------------------- hooks
let D=null;const alive=()=>D&&S3._st()&&S3._st().ruin===D?D:null;
const mount0=S3.mount;S3.mount=function(el,cfg){const ok=mount0.call(this,el,cfg);D=null;if(!ok||!cfg||!cfg.ruin)return ok;const s=S3._st();
 try{D=s.ruin=build(s)}catch(e){console.warn('stage ruin',e);D=s.ruin=null;return ok}
 const K=s.K,sc0=K.scorch,im0=K.impact;
 K.scorch=(p,r,c=0x2a2018,o=.5,life)=>{if(!alive())return sc0(p,r,c,o,life);try{D.burn(p,r,c,o)}catch(e){console.warn('stage ruin',e)}return new s.T.Group()};
 // a finisher that slams the loser into the ground breaks the floor there too
 K.impact=(hs,sh)=>{im0(hs,sh);if(alive()&&s.winAt!=null&&hs>=.12&&sh>=2.4&&s.t-(D.slam||-9)>.6){const f=s.f.a.won?s.f.b:s.f.b.won?s.f.a:null;if(f&&f.pos.y<.5&&f.o&&f.o.visible){D.slam=s.t;try{D.hit(f.pos,1.5,'down',.6)}catch(e){}}}};
 K.ambient(null,(t,dt)=>{if(alive())D.step(dt)});return ok};
const un0=S3.unmount;S3.unmount=function(){const s=S3._st(),d=s&&s.ruin;un0.call(this);if(d){D=null;s.ruin=null;d.dispose()}};
const kit=S3.kit,quick=id=>{const m=S3.meta[id];return m&&typeof m!=='function'&&m.k==='quick'};let inside=0;
const slabs0=kit.slabs;kit.slabs=function(K,p,n,r,h,dur,col,o={}){const top=!inside;inside++;try{return slabs0.apply(this,arguments)}finally{inside--;if(top&&alive()&&K.mv&&!quick(K.mv)&&!(K.mv in SKILL))try{
 const heavy=!!(o.full||S3.HEAVY&&S3.HEAVY.has(K.mv)),kind=o.kind||(heavy?'full':kit.pickOf(K,n<10?['chips','chips','split','none']:['split','bowl','plates','chips'],5));
 if(kind!=='none')D.hit(p,Math.min(2.4,r*(heavy?.85:.8)),kind==='chips'?'chips':kind==='split'?'side':'down',heavy?1.2:kind==='bowl'?.5:.35,K.dirv)}catch(e){console.warn('stage ruin',e)}}};
const blast0=kit.blast;kit.blast=function(K,p,r,dur,cols){const out=blast0.apply(this,arguments);if(alive()&&K.mv&&!quick(K.mv)&&!(K.mv in SKILL))try{const c=new (window.THREE.Color)((cols||kit.FIRE)[1]);if(r>=1&&c.r>c.b*1.6&&c.r>.45&&p.y<r*1.2)D.hit({x:p.x,y:0,z:p.z},Math.min(1.9,r*.75),'flare',.1)}catch(e){}return out};
// Codex's table: these attacks mark the floor when they land, whatever else they show
for(const id of Object.keys(SKILL)){const v=SKILL[id],P=S3.pictured,fn=P&&P[id];if(!v||!fn)continue;P[id]=function(K,me,foe,d,o){const r=fn.apply(this,arguments);if(alive())K.at(Math.max(0,d||0),()=>{if(alive()&&foe&&!foe.flags.gone)try{const dir=foe.pos.clone().sub(me.pos).setY(0).normalize();D.hit({x:foe.pos.x,y:0,z:foe.pos.z},v[1]*.85,v[2],v[0],dir)}catch(e){}});return r}}
S3.ruin={get on(){return !!alive()},snapshot:()=>alive()?D.snapshot():null,hit:(...a)=>alive()&&D.hit(...a),now:()=>alive(),SKILL};
})();
