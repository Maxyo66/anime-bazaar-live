// Zeke Yeager's Beast Titan on the pixel stage (Attack on Titan, Return to Shiganshina), Levi's story boss, the Pure
// Titans Zeke's scream makes, and the ground: the field outside Shiganshina under Wall Maria.
// Look (anime): a 17-metre ape-like Titan covered in light brown fur, thick and shaggy over the shoulders, back and
// head; very long arms that reach past its knees, huge human hands; short bowed legs; a human-like face in the fur,
// heavy brow, flat wide nose, small dark eyes, a broad mouth; it stands hunched forward. It throws like a pitcher (Zeke
// played catch as a boy): it crushes a boulder in its hands and hurls the gravel like a shotgun across the field.
// The Pure Titans: naked, sexless, oddly proportioned giants with fixed grins. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.dk||!S3.lev)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {lerp,clamp01,ease}=S3.fx;const {swing,spray,spawn,enterRun,bye,face,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {windCone,streaks,REST}=S3.dk;const {steam,blood}=S3.lev;
const FUR=0x9c7646,FUR2=0x7c5a34,FUR3=0xbc9862,SKN=0xc49678,SKN2=0xa87a5c,ROCK=0x8a8478,ROCK2=0x6a665c;

// ---------- the Beast Titan ----------
// The Beast Titan is sculpted, not inflated: every body part is ONE continuous faceted surface (a lathe profile pushed
// into shape: the hump of the back, the barrel chest, thick forearms, bowed thighs) and the fur is hundreds of layered
// shingle-shaped clumps lying on that surface and hanging down it, row over row, so the outline breaks into shaggy
// points. Flat-shaded facets give the toon light hard planes to catch. Each bone's pieces bake into one mesh per colour.
const FURD=0x684a2a,FC=[FUR,FUR2,FUR3,FUR,FURD];
let SEED=7;const rnd=()=>{SEED=(SEED*16807)%2147483647;return SEED/2147483647};
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const pick=(...c)=>c[Math.floor(rnd()*c.length)];
// a surface of revolution round local y: prof=[[r,y],..] bottom to top (r 0 at both poles); sx/sz squash; def(p,u,a)
function surfOf(K,prof,sx,sz,def){const n=prof.length-1;return (u,a)=>{const f=Math.min(n-1e-6,Math.max(0,u*n)),i=Math.floor(f),t=f-i;
 const r=prof[i][0]+(prof[i+1][0]-prof[i][0])*t,y=prof[i][1]+(prof[i+1][1]-prof[i][1])*t;const p=K.V(Math.sin(a)*r*sx,y,Math.cos(a)*r*sz);if(def)def(p,u,a);return p}}
// triangles go into acc (colour -> flat number list), each wound to face away from ref
function tri(acc,col,a,b,c,ref){const e1x=b.x-a.x,e1y=b.y-a.y,e1z=b.z-a.z,e2x=c.x-a.x,e2y=c.y-a.y,e2z=c.z-a.z;const nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;
 const ox=(a.x+b.x+c.x)/3-ref.x,oy=(a.y+b.y+c.y)/3-ref.y,oz=(a.z+b.z+c.z)/3-ref.z;if(!acc.has(col))acc.set(col,[]);const L=acc.get(col);
 if(nx*ox+ny*oy+nz*oz>=0)L.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);else L.push(a.x,a.y,a.z,c.x,c.y,c.z,b.x,b.y,b.z)}
// the body surface itself: staggered rows so every facet is a triangle, a little jitter so no two facets line up
function shell(K,acc,col,surf,rows,seg,jit=0){const P=[],C=[];for(let i=0;i<=rows;i++){const row=[];const c=K.V();for(let j=0;j<seg;j++){const p=surf(i/rows,(j+(i%2)*.5)/seg*Math.PI*2);
  if(jit&&i>0&&i<rows)p.add(K.V((rnd()-.5)*jit,(rnd()-.5)*jit,(rnd()-.5)*jit));row.push(p);c.add(p)}P.push(row);C.push(c.multiplyScalar(1/seg))}
 for(let i=0;i<rows;i++){const A=P[i],B=P[i+1],ref=C[i].clone().add(C[i+1]).multiplyScalar(.5);const cl=typeof col==='function'?col:()=>col;
  for(let j=0;j<seg;j++){const j1=(j+1)%seg;const u=(i+.5)/rows,a=(j+.5)/seg*Math.PI*2;
   if(i%2===0){tri(acc,cl(u,a),A[j],A[j1],B[j],ref);tri(acc,cl(u,a),B[j],A[j1],B[j1],ref)}else{tri(acc,cl(u,a),B[j],A[j],B[j1],ref);tri(acc,cl(u,a),A[j],A[j1],B[j1],ref)}}}}
// one clump of fur: a three-sided shingle rooted at R on the surface (n = outward), hanging along d, len long, w wide,
// a raised ridge down its middle that catches the light, the tip curling slightly off the body
function tuft(K,acc,col,R,n,d,len,w){const x=K.V().crossVectors(d,n).normalize(),z=K.V().crossVectors(x,d).normalize();const P=(s,t,o)=>R.clone().addScaledVector(d,s*len).addScaledVector(x,t*w).addScaledVector(z,o*w);
 const B1=P(0,-.5,-.12),B2=P(0,.5,-.12),B3=P(0,0,.42),M1=P(.5,-.34,.06),M2=P(.5,.34,.06),M3=P(.5,(rnd()-.5)*.2,.5),Tp=P(1,(rnd()-.5)*.5,.28),ref=P(.45,0,.05);
 tri(acc,col,B1,B3,M3,ref);tri(acc,col,B1,M3,M1,ref);tri(acc,col,B3,B2,M2,ref);tri(acc,col,B3,M2,M3,ref);tri(acc,col,M1,M3,Tp,ref);tri(acc,col,M3,M2,Tp,ref);
 tri(acc,col,B1,M1,M2,ref);tri(acc,col,B1,M2,B2,ref);tri(acc,col,M1,Tp,M2,ref)}
// rows of clumps over a surface between u0 and u1, staggered like shingles; o.len/o.col may be functions of (u,a)
function fur(K,acc,surf,o){const {u0=0,u1=1,rows=5,per=12,out=.16,skip,a0=0,a1=Math.PI*2,back=K.V(0,-.4,-1)}=o;const e=.01;
 for(let i=0;i<rows;i++){const u=u0+(rows>1?i/(rows-1):.5)*(u1-u0);for(let j=0;j<per;j++){const a=a0+(j+(i%2)*.5+(rnd()-.5)*.3)/per*(a1-a0);if(skip&&skip(u,a))continue;
  const p=surf(u,a),du=surf(Math.min(1,u+e),a).sub(surf(Math.max(0,u-e),a)),da=surf(u,a+e).sub(surf(u,a-e));const n=K.V().crossVectors(da,du).normalize();
  let c=K.V();for(let k=0;k<6;k++)c.add(surf(u,k/6*Math.PI*2));c.multiplyScalar(1/6);if(n.dot(p.clone().sub(c))<0)n.negate();
  const g=K.V(0,-1,0);const t=g.clone().addScaledVector(n,-g.dot(n));if(t.lengthSq()<.04)t.copy(back).addScaledVector(n,-back.dot(n));t.normalize();const d=t.addScaledVector(n,out).normalize();
  const len=(typeof o.len==='function'?o.len(u,a):o.len)*(.8+rnd()*.4),w=(o.w||len*.42)*(.85+rnd()*.3);const col=typeof o.col==='function'?o.col(u,a):o.col;
  tuft(K,acc,col,p.addScaledVector(n,-w*.12),n,d,len,w)}}}
// turn the collected triangles into flat-shaded meshes on bone par
function flush(K,acc,par){const T=K.T;for(const [col,L] of acc){const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(L,3));G.computeVertexNormals();G.userData.curved=1;/* faceted organic surfaces self-shadow into speckle: they cast, never receive */const m=new T.Mesh(G,K.M(col));m.castShadow=true;m.receiveShadow=false;par.add(m)}acc.clear()}
// merge all static meshes under root (stopping at other bones) into one mesh per colour, normals per facet
function bake(K,root,bones){const T=K.T;root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert();const by=new Map(),kill=[];
 const walk=o=>{for(const c of o.children){if(bones.has(c))continue;if(c.isMesh){const g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,c.matrixWorld));g.deleteAttribute('uv');g.computeVertexNormals();
   const col=c.material.color.getHex();if(!by.has(col))by.set(col,[]);by.get(col).push(g);kill.push(c)}else walk(c)}};walk(root);
 for(const c of kill)c.parent.remove(c);
 for(const [col,gs] of by){let n=0;for(const g of gs)n+=g.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;for(const g of gs){P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose()}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.computeBoundingSphere();const m=new T.Mesh(G,K.M(col));m.castShadow=true;m.receiveShadow=true;root.add(m)}}
const furCol=(lite)=>(u,a)=>{const front=Math.cos(a);if(lite&&front>.35)return pick(FUR3,FUR3,FUR);if(front<-.3)return pick(FUR2,FUR2,FUR,FURD);return pick(FUR,FUR,FUR2,FUR3)};
// a big human hand: a broad faceted palm, four two-jointed fingers slightly curled, a thumb, a cuff of fur over the wrist
function hand(K,par,sd){const h=K.group();h.position.y=-.53;par.add(h);const acc=new Map();
 const palm=surfOf(K,[[0,-.19],[.07,-.17],[.1,-.11],[.105,-.04],[.085,.02],[0,.035]],1.05,.55);shell(K,acc,SKN,palm,5,8);
 fur(K,acc,surfOf(K,[[0,-.1],[.1,-.06],[.11,.02],[0,.06]],1.05,.62),{u0:.45,u1:.8,rows:2,per:9,len:.08,col:()=>pick(FUR,FUR2),a0:Math.PI*.5,a1:Math.PI*1.5});flush(K,acc,h);
 for(let i=0;i<4;i++){const x=-.068+i*.045,L=i===0||i===3?.075:.09;const f1=K.cyl(.022,.024,L,SKN,x,-.17-L/2+.03,.008,5);f1.rotation.x=.2;h.add(f1,K.ball(.023,SKN2,x,-.17+.03-L,.02,0));const f2=K.cyl(.018,.021,L*.8,SKN,x,-.17-L-L*.35+.03,.04,5);f2.rotation.x=.55;h.add(f2,K.box(.026,.012,.016,0xd8b8a0,x,-.17-L-L*.7+.03,.068))}
 const th=K.cyl(.024,.028,.1,SKN,sd*.095,-.1,.04,5);th.rotation.set(.4,0,-sd*.6);h.add(th);return h}
function beastBuild(K){SEED=7;const g=K.group(),b={};const hip=.62;b.legH=.58;const bones=new Set();const acc=new Map();
 // legs: short, bowed and thick; a skirt of shaggy fur over the thighs; bare broad feet with toes
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const l=K.group();l.position.set(sd*.17,hip,0);g.add(l);
  const th=surfOf(K,[[0,-.35],[.11,-.31],[.155,-.22],[.18,-.1],[.19,.02],[.13,.11],[0,.13]],1,1.05,(p,u)=>{p.x+=sd*.03*Math.sin(u*Math.PI)});shell(K,acc,FURD,th,7,10,.01);
  fur(K,acc,th,{u0:.18,u1:.9,rows:5,per:13,len:(u)=>.11+u*.06,col:furCol(false)});flush(K,acc,l);
  const sh=K.group();sh.position.y=-.29;l.add(sh);
  const shin=surfOf(K,[[0,-.25],[.085,-.23],[.105,-.14],[.115,-.04],[.1,.05],[0,.08]],1,1.05);shell(K,acc,FURD,shin,5,9,.008);
  fur(K,acc,shin,{u0:.12,u1:.85,rows:4,per:11,len:.1,col:furCol(false)});
  const foot=surfOf(K,[[0,-.11],[.065,-.09],[.09,0],[.085,.12],[.065,.2],[0,.23]],1.3,.5,p=>{const y=p.y,z=p.z;p.set(p.x,Math.max(-.315,-.265+z),.04+y)});shell(K,acc,SKN2,foot,6,8);flush(K,acc,sh);
  for(let i=0;i<4;i++)sh.add(K.ball(.03,SKN,-.075+i*.05,-.29,.25-Math.abs(i-1.5)*.012,0));
  b['l'+k]=l;b['l'+k+'k']=sh;bones.add(l).add(sh)}
 b.body=K.group();b.body.position.y=hip;g.add(b.body);bones.add(b.body);
 // torso: one surface from the hips to the neck: belly, barrel chest, broad shoulders, the great hump of the back
 // rising behind the neck, the whole trunk leaning forward. Paler fur down the chest, darker along the spine.
 const torso=surfOf(K,[[0,-.04],[.2,-.02],[.29,.08],[.31,.21],[.33,.33],[.38,.46],[.42,.59],[.44,.7],[.39,.8],[.27,.88],[.13,.93],[0,.95]],1,.74,(p,u,a)=>{
  const c=Math.cos(a),hump=ss(.5,.88,u)*Math.max(0,-c);p.z-=.11*hump;p.y+=.07*hump;const sh=ss(.45,.68,u)*(1-ss(.8,.95,u));p.x*=1+.06*sh*Math.abs(Math.sin(a));
  if(c>0){p.z+=.035*c*ss(.1,.3,u)*(1-ss(.4,.55,u));const pec=ss(.5,.62,u)*(1-ss(.7,.8,u))*Math.max(0,1-Math.abs(Math.abs(Math.sin(a))-.38)*4);p.z+=.05*pec*c}p.z+=.16*p.y*p.y});
 const chest=(u,a)=>Math.cos(a)>.3+Math.sin(u*31)*.08&&u>.22&&u<.76+Math.sin(a*9)*.04;
 shell(K,acc,(u,a)=>chest(u,a)?FUR3:Math.cos(a)<-.2?FURD:FUR2,torso,12,14,.012);
 fur(K,acc,torso,{u0:.05,u1:.93,rows:12,per:20,len:(u,a)=>.12+.05*ss(.55,.9,u)+.05*Math.max(0,-Math.cos(a)),col:furCol(false),skip:chest});
 // the chest and belly: paler, shorter fur lying flat so the pectorals and the barrel of the ribs show through
 fur(K,acc,torso,{u0:.24,u1:.76,rows:9,per:30,len:.07,out:.04,col:()=>pick(FUR3,FUR3,0xc8a874,FUR),skip:(u,a)=>!chest(u,a)});
 // the mantle: long shaggy locks over the shoulders and down the back
 fur(K,acc,torso,{u0:.7,u1:.92,rows:3,per:12,a0:Math.PI*.55,a1:Math.PI*1.45,len:.25,w:.08,out:.2,col:()=>pick(FUR,FUR2,FUR2,FURD)});
 flush(K,acc,b.body);
 // arms: very long, a heavy shoulder, thick forearms, long fur hanging off the backs of the arms; the huge bare hands
 for(const [sd,k] of [[-1,'L'],[1,'R']]){const u=K.group();u.position.set(sd*.47,.72,0);b.body.add(u);
  const ua=surfOf(K,[[0,-.6],[.1,-.53],[.125,-.4],[.14,-.24],[.16,-.08],[.165,.04],[.1,.14],[0,.17]],1,1.05);shell(K,acc,FURD,ua,8,10,.01);
  fur(K,acc,ua,{u0:.12,u1:.92,rows:6,per:13,len:(uu,a)=>.11+.08*Math.max(0,-Math.cos(a)),col:furCol(false)});flush(K,acc,u);
  const lo=K.group();lo.position.y=-.5;u.add(lo);
  const fa=surfOf(K,[[0,-.56],[.085,-.5],[.12,-.38],[.135,-.22],[.125,-.06],[.1,.04],[0,.08]],1.05,1);shell(K,acc,FURD,fa,7,10,.01);
  fur(K,acc,fa,{u0:.08,u1:.9,rows:6,per:13,len:(uu,a)=>.1+.07*Math.max(0,-Math.cos(a)),col:furCol(false)});flush(K,acc,lo);
  b['a'+k]=u;b['a'+k+'f']=lo;lo.userData.len=.58;b['hand'+k]=hand(K,lo,sd);bones.add(u).add(lo).add(b['hand'+k])}
 b.aL.userData.len=b.aR.userData.len=.56;
 // head: low and thrust forward. A man's face inside the fur: a heavy brow ridge shading small dark eyes, a broad flat
 // nose, high cheekbones, a wide thin-lipped mouth whose jaw drops for the roar; a thick ruff of fur round the face, a
 // beard under the chin, and long hair over the crown and the back of the skull.
 b.head=K.group();b.head.position.set(0,.88,.24);b.body.add(b.head);bones.add(b.head);
 const skull=surfOf(K,[[0,0],[.1,.02],[.14,.08],[.155,.16],[.15,.24],[.11,.3],[0,.33]],1,.95,p=>{if(p.z>.12)p.z=.12+(p.z-.12)*.25});shell(K,acc,(u,a)=>Math.cos(a)>.35&&u>.1&&u<.82?SKN:FUR2,skull,7,12);flush(K,acc,b.head);
 const brow=K.box(.21,.035,.05,SKN2,0,.212,.135);brow.rotation.x=-.35;
 const nose=K.group();{const nacc=new Map(),A=K.V(0,.195,.135),L=K.V(-.052,.1,.14),R=K.V(.052,.1,.14),Tp=K.V(0,.105,.19),U=K.V(0,.1,.15),ref=K.V(0,.13,.12);tri(nacc,SKN,A,L,Tp,ref);tri(nacc,SKN,A,Tp,R,ref);tri(nacc,SKN2,L,U,Tp,ref);tri(nacc,SKN2,U,R,Tp,ref);flush(K,nacc,nose)}
 b.head.add(brow,nose,K.box(.022,.012,.02,0x2a1a14,-.024,.1,.168),K.box(.022,.012,.02,0x2a1a14,.024,.1,.168),K.box(.12,.016,.02,0x5a3024,0,.055,.13));
 for(const sd of [-1,1]){const ck=K.box(.075,.06,.04,SKN,sd*.085,.118,.115);ck.rotation.y=sd*.5;b.head.add(ck,K.box(.06,.034,.012,0x3a2618,sd*.058,.17,.131),K.box(.04,.018,.012,0xe8dcc8,sd*.058,.17,.139),K.box(.018,.02,.012,0x140e0a,sd*.058,.17,.146))}
 b.jaw=K.group();b.jaw.position.set(0,.04,.08);b.head.add(b.jaw);bones.add(b.jaw);
 const jaw=surfOf(K,[[0,-.08],[.07,-.07],[.105,-.04],[.11,0],[0,.015]],1,.8);shell(K,acc,SKN,jaw,4,10);
 fur(K,acc,jaw,{u0:.1,u1:.5,rows:2,per:12,len:.1,out:.15,col:()=>pick(FUR,FUR2,FUR3),skip:(u,a)=>Math.cos(a)>.75&&u>.3});flush(K,acc,b.jaw);
 b.jaw.add(K.box(.1,.02,.025,0xe8e2d2,0,.008,.03),K.box(.12,.035,.1,0x3a1414,0,-.002,.0));
 // the ruff and hair live on b.hair (it bristles in the roar): clumps over the whole skull except the face, the ones
 // round the face flaring outward, the crown and back hanging long
 b.hair=K.group();b.head.add(b.hair);bones.add(b.hair);
 const hs=surfOf(K,[[0,-.01],[.11,.01],[.155,.08],[.17,.16],[.165,.25],[.12,.32],[0,.355]],1,1);const face=(u,a)=>Math.cos(a)>.42&&u>.12&&u<.78;
 shell(K,acc,FUR2,surfOf(K,[[0,0],[.1,.02],[.14,.08],[.15,.16],[.145,.24],[.105,.3],[0,.33]],1,.9,p=>{p.z-=.025}),6,10);
 fur(K,acc,hs,{u0:.1,u1:.9,rows:7,per:16,len:(u,a)=>.08+.1*Math.max(0,-Math.cos(a)),out:.12,back:K.V(0,-.7,-1),skip:face,col:()=>pick(FUR,FUR,FUR2,FUR3)});
 for(let i=0;i<16;i++){const t=i/16*Math.PI*2;const R=K.V(Math.sin(t)*.13,.17+Math.cos(t)*.16,.085);const n=K.V(Math.sin(t),Math.cos(t)*.9,.35).normalize();const d=(Math.cos(t)>.3?K.V(Math.sin(t)*.6,-1,.45):K.V(Math.sin(t),Math.cos(t)-.6,.15)).normalize();tuft(K,acc,pick(FUR,FUR3,FUR2),R,n,d,.1+rnd()*.03,.065)}
 for(let i=0;i<6;i++){const x=-.1+i*.04;tuft(K,acc,pick(FUR,FUR2),K.V(x,.3,.08),K.V(0,.6,.8).normalize(),K.V(x*.6,-.25,1).normalize(),.075,.05)}
 flush(K,acc,b.hair);
 for(const bn of bones)bake(K,bn,bones);
 g.scale.setScalar(3.7);g.userData.b=b;return g}
// hunched, long arms hanging forward, the knuckles almost at the ground; a slow heave of breath through the shoulders
function beastIdle(f,t,dt){const b=f.b,p=f.pose;if(!b.aR)return;const k=1-Math.exp(-10*dt);const br=Math.sin(t*1.6)*.03;
 for(const [a,sd] of [['aR',1],['aL',-1]]){if(p[a]==null)b[a].rotation.x+=((-.25+br)-b[a].rotation.x)*k;if(p[a+'z']==null)b[a].rotation.z+=(sd*.16-b[a].rotation.z)*k;if(p[a+'f']==null)b[a+'f'].rotation.x+=(-.35-b[a+'f'].rotation.x)*k}
 if(b.jaw)b.jaw.rotation.x+=((p.jaw??0)-b.jaw.rotation.x)*k}
// TITANSIZE-1223 (the owner: things are the size they are in the show): the Titans tower over people. The Beast Titan (17 m in
// the story) and the Female Titan (14 m) are drawn at 6.6 to 7 m, close to four times a person, so the hero beside them can still be seen; Pure Titans
// (3 to 15 m), the Jaw (5 m) and the Cart (4 m) are at about their own true heights. def.top is the real top of the head:
// the camera pulls back and up until it fits (stage3d.js mount)
F.beast={height:6.65,back:1.3,top:6.95,idle:beastIdle,build:K=>beastBuild(K)};

// ---------- the Pure Titans ----------
// naked, sexless, badly proportioned, each one different: built at human size and scaled up
// Pure Titans: rounded faceted bodies (no blocks), a plainly visible neck, the oversized head with its fixed grin
function ptSeg(K,par,len,r0,rm,r1,col,o={}){const acc=new Map();shell(K,acc,col,surfOf(K,[[0,.02],[r0*.85,-.02],[r0,-.12*len],[rm,-(o.mid??.4)*len],[(rm+r1)/2,-.75*len],[r1,-.95*len],[0,-len-.01]],o.sx||1,o.sz||1,o.def),o.rows||6,o.n||9,o.jit??.006);flush(K,acc,par)}
function ptBuild(K,o){const S=o.skin,S2=o.skin2;const {g,b}=S3.human(K,{hip:o.hip,leg:S,shoe:S,lw:o.lw,ld:o.lw+.02,lx:.11,arm:S,aw:o.aw,al:o.al,sx:o.sx,sy:o.sy,neck:o.neck,hand:S});
 const lw=o.lw,aw=o.aw;for(const l of [b.lL,b.lR]){l.clear();ptSeg(K,l,o.hip-.03,lw*.62,lw*.6,lw*.42,S);const ft=new Map();shell(K,ft,S2,surfOf(K,[[0,-.04],[lw*.5,-.03],[lw*.55,.04],[lw*.45,.12],[0,.14]],1,.55,p=>{const y=p.y,z=p.z;p.set(p.x,-(o.hip-.03)+Math.max(-.04,-.01+z),.02+y)}),4,8);flush(K,ft,l)}
 for(const a of [b.aL,b.aR]){a.clear();a.add(K.ball(aw*.62,S,0,-.01,0,1));ptSeg(K,a,o.al*.52,aw*.55,aw*.5,aw*.4,S);const f=K.group();f.position.y=-o.al*.52;a.add(f);ptSeg(K,f,o.al*.48,aw*.42,aw*.44,aw*.34,S);
  const h=new Map();shell(K,h,S2,surfOf(K,[[0,-o.al*.48],[aw*.45,-o.al*.5],[aw*.5,-o.al*.58],[aw*.4,-o.al*.66],[0,-o.al*.68]],1,.6),4,8);flush(K,h,f)}
 // torso: one surface, the belly sagging forward, slumped shoulders
 const tacc=new Map();const bw=o.bw/2,bd=o.bd/2,bel=o.belly||0;
 shell(K,tacc,(u,a)=>Math.cos(a)>.6&&u>.55&&u<.75&&Math.floor(a*6)%2?S2:S,surfOf(K,[[0,-.02],[.85,0],[1,.12],[1+bel*3,.26],[.95,.42],[1,.52],[.75,.6],[.35,.64],[0,.65]].map(([r,y])=>[r,y]),bw,bd,(p,u,a)=>{if(Math.cos(a)>0)p.z+=bel*.8*Math.cos(a)*Math.sin(clamp01(u/.55)*Math.PI)}),9,12,.008);flush(K,tacc,b.body);
 b.body.add(K.box(.03,.04,.012,S2,0,.28,bd+bel*.5+.012));
 // the neck: thick, wrinkled, joining the shoulders to the jaw
 b.head.position.y=o.neck+.11;const nk=K.group();nk.position.y=o.neck+.14;b.body.add(nk);ptSeg(K,nk,o.neck+.14-.56,bw*.5,bw*.48,bw*.58,S,{rows:3,n:9});
 for(let i=0;i<2;i++){const r=K.cyl(bw*.43,bw*.43,.012,S2,0,.6+i*.05,.0,9);r.scale.z=.9;b.body.add(r)}
 // the head: oversized egg with the fixed huge grin and wide-open eyes; hair as a cap
 const hs=o.hs||1,H=K.group();H.scale.setScalar(hs);b.head.add(H);const ha=new Map();
 shell(K,ha,S,surfOf(K,[[0,-.01],[.1,0],[.145,.07],[.155,.16],[.145,.25],[.1,.31],[0,.33]],1,.92,p=>{if(p.z>.12)p.z=.12+(p.z-.12)*.4}),7,12);
 if(o.hair!=='bald'){const long=o.hair==='long';shell(K,ha,o.hc,surfOf(K,[[.16,long?.0:.2],[.163,.24],[.15,.3],[.105,.35],[0,.37]],1,1,(p,u,a)=>{if(Math.cos(a)>.5&&u<.75)p.multiplyScalar(.01)}),4,12)}
 flush(K,ha,H);
 for(const sd of [-1,1]){const e=K.cyl(.04,.04,.02,0xf4f0e8,sd*.065,.19,.142,8);e.rotation.x=Math.PI/2;H.add(e,K.box(.025,.025,.012,0x1a1410,sd*.065,.19,.155))}
 const ns=K.cone(.03,.06,S2,0,.13,.15,4);ns.rotation.x=-.4;H.add(ns);
 // the fixed grin, wrapped round the face: a dark mouth behind, separate square teeth in two rows following the curve
 // of the jaw, lips pulled back above and below, deep creases at the mouth corners, cheeks bunched up by the smile
 const gw=o.grin||.22,cz=x=>.138-x*x*1.6;H.add(K.box(gw+.01,.05,.02,0x3a1414,0,.07,.124));
 const nt=Math.round(gw/.026);for(let r=0;r<2;r++)for(let i=0;i<nt;i++){const x=-gw/2+(i+.5)*gw/nt;const t=K.box(gw/nt-.004,.024,.02,0xf2eee2,x,r?.058:.083,cz(x)+.004);t.rotation.y=-x*3.2;H.add(t)}
 for(const y of [.1,.04]){for(let i=0;i<6;i++){const x=-gw/2+(i+.5)*gw/6;const l=K.box(gw/6+.004,.016,.024,S2,x,y,cz(x)+.008);l.rotation.y=-x*3.2;H.add(l)}}
 for(const sd of [-1,1]){const c=K.box(.01,.07,.02,S2,sd*(gw/2+.008),.075,cz(gw/2)-.004);c.rotation.z=sd*.35;H.add(c);const ch=K.ball(.045,S,sd*(gw/2-.01),.125,.105,1);ch.scale.set(1,.7,.6);H.add(ch);
  const ear=K.ball(.04,S,sd*.152,.17,-.005,1);ear.scale.set(.45,1,.75);H.add(ear);const lid=K.ball(.046,S2,sd*.065,.205,.135,1);lid.scale.set(1.05,.45,.55);H.add(lid)}
 // the body: pectorals, collarbones, a navel; deltoids that join each arm into the shoulder (no gap at the socket)
 for(const sd of [-1,1]){const pc=K.ball(bw*.36,S,sd*bw*.4,.42,bd*.7,1);pc.scale.set(1,.55,.5);b.body.add(pc);const cl=K.cyl(.018,.018,bw*.8,S2,sd*bw*.42,.6,bd*.55,5);cl.rotation.z=Math.PI/2-sd*.15;b.body.add(cl);
  const dl=K.ball(aw*.6,S,sd*(o.sx-.025),o.sy-.035,0,1);dl.scale.set(1.15,.95,1);b.body.add(dl)}
 b.body.add(K.box(.02,.02,.012,S2,0,.2,bd+bel*.75+.004));
 if(o.hair==='long')for(let i=0;i<8;i++){const x=-.14+i*.04;H.add(strand(K,o.hc,[[x,.3,-.08],[x*1.2,.1,-.18],[x*1.3,-.25,-.18]],.04,.015))}
 g.scale.setScalar(o.scale);g.userData.b=b;return g}
F.ptitan_a={height:4.7,back:.8,top:5.35,build:K=>ptBuild(K,{skin:0xd8a890,skin2:0xc08a74,hip:.7,lw:.16,aw:.15,al:.62,sx:.27,sy:.6,neck:.66,bw:.46,bd:.3,belly:.14,hs:1.5,grin:.26,hair:'short',hc:0x4a3a2a,scale:2.62})};
F.ptitan_b={height:5.05,build:K=>ptBuild(K,{skin:0xe8c0a4,skin2:0xd0a088,hip:.92,lw:.11,aw:.1,al:.72,sx:.24,sy:.6,neck:.68,bw:.3,bd:.2,hs:1.0,grin:.2,hair:'long',hc:0x2a2420,scale:2.7})};
F.ptitan_c={height:4.2,build:K=>ptBuild(K,{skin:0xcc9a80,skin2:0xb48068,hip:.62,lw:.2,aw:.17,al:.5,sx:.34,sy:.56,neck:.66,bw:.56,bd:.42,belly:.08,hs:1.2,grin:.24,hair:'bald',scale:2.46})};

// ---------- Shiganshina ----------
// the open field inside Wall Maria outside Shiganshina's inner gate where the Beast Titan stood: trampled grass and
// dirt, craters and scattered rock from its throws, the houses of the district (cream plaster walls, timber frames,
// red-brown tile roofs, some smashed to rubble), smoke rising from fires, and the huge grey wall across the back
G.shiganshina=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0xb4bec4);K.sun(0xffe8c8,.8,[-4,8,-3]);K.hemi(0xc8d0d8,0x4a4a2e,.6);
 const far=new T.Mesh(new T.PlaneGeometry(140,140),K.M(0x6a6c3c));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(10,.3,15,0x6a6a3c,0,-.15,0));K.world(K.box(9.8,.04,14.8,0x74743f,0,.02,0));
 // grass and dirt patches, tufts, a cart track worn into the field
 {const c=[];for(let i=0;i<70;i++){const x=(r()-.5)*9.4,z=(r()-.5)*14.4;if(Math.abs(x)<1.1&&Math.abs(z)<6)continue;c.push([.3+r()*.9,.015,.3+r()*.9,[0x7e7e46,0x66703a,0x8a8450,0x7a6a46][i%4],x,.045,z])}
  for(let i=0;i<40;i++){const x=(r()-.5)*9.4,z=(r()-.5)*14.4;if(Math.abs(x)<.8&&Math.abs(z)<5)continue;c.push([.05,.12+r()*.1,.05,[0x5a6232,0x7a7a42][i%2],x,.1,z])}
  for(let i=0;i<14;i++)c.push([.5,.012,.9,0x8a7656,-2.6+Math.sin(i*.5)*.3,.044,-7+i*1.05]);K.scatter(c)}
 // craters and rocks from the volleys, kept off the fighters' line
 for(const [x,z,s] of [[-3.4,-2.6,1],[2.9,-4.2,.8],[-2.6,3.4,.9],[3.6,2.6,.7],[-4,5.6,.8],[3.2,-6.2,.9],[-3.8,-5.8,.7]]){const c=new T.Mesh(new T.CylinderGeometry(.55*s,.4*s,.05,10),K.M(0x6a5a42));c.position.set(x,.045,z);c.receiveShadow=true;K.world(c);
  for(let i=0;i<4;i++){const rk=K.box(.2*s+r()*.2,.16*s+r()*.14,.2*s+r()*.18,i%2?ROCK:ROCK2,x+(r()-.5)*1.4*s,.1,z+(r()-.5)*1.4*s);rk.rotation.set(r()*2,r()*3,r()*2);K.world(rk)}}
 // the houses of Shiganshina in rows to the -x side and the back: cream walls with dark timber beams, steep tiled
 // roofs, chimneys; some broken open, roofs fallen in
 const house=(x,z,w,d,h,ry,broken)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;if(!broken)g.userData.tag='house';const wall=[0xdcd0b4,0xd4c4a4,0xe4dac4][Math.floor(r()*3)],roof=[0x8a4a30,0x7a3e2a,0x9a5a3a][Math.floor(r()*3)];
  g.add(K.box(w,h,d,wall,0,h/2,0));for(const sx of [-1,1])g.add(K.box(.08,h,.03,0x4a3a2a,sx*w/2*.96,h/2,d/2+.01));g.add(K.box(w,.08,.03,0x4a3a2a,0,h*.55,d/2+.01));
  for(let i=0;i<Math.floor(w/.9);i++)g.add(K.box(.3,.36,.03,0x3a3a44,-w/2+.55+i*.9,h*.75,d/2+.015),K.box(.3,.36,.03,0x3a3a44,-w/2+.55+i*.9,h*.3,d/2+.015));
  if(!broken){for(const sd of [-1,1]){const rf=K.box(w+.2,.1,d*.62,roof,0,h+d*.2,sd*d*.24);rf.rotation.x=sd*.65;g.add(rf)}g.add(K.box(.22,.6,.22,0x8a7a6a,w*.3,h+d*.35,0))}
  else{const rf=K.box(w*.7,.1,d*.6,roof,-.2,h*.7,.1);rf.rotation.set(.8,.2,.3);g.add(rf);for(let i=0;i<6;i++){const rb=K.box(.25+r()*.3,.2+r()*.2,.25+r()*.3,i%2?wall:roof,(r()-.5)*w,.15,d/2+.3+r()*.5);rb.rotation.set(r(),r()*3,r());g.add(rb)}}
  K.world(g)};
 for(let i=0;i<7;i++)house(-7.5-r()*2,-9+i*2.9,1.6+r()*.8,1.4+r(),1.6+r()*1.2,Math.PI/2+(r()-.5)*.2,i===2||i===5);
 for(let i=0;i<6;i++)house(-4+i*2.3,-11.5-r()*1.5,1.6+r()*.8,1.4+r(),1.5+r()*1.4,(r()-.5)*.2,i===3);
 for(let i=0;i<5;i++)house(-11.5-r()*2,-12+i*3.6,1.8+r(),1.6+r(),2+r()*1.5,Math.PI/2,false);
 // Wall Maria: fifty metres of grey stone across the back, courses of block, the top walkway; the district gate
 K.world(K.box(70,13,3,0xa09a8e,-6,6.2,-24));for(let i=0;i<8;i++)K.world(K.box(70.1,.12,3.05,0x8a857a,-6,1+i*1.5,-24));K.world(K.box(70,.4,3.4,0x8e887c,-6,12.8,-24));
 K.world(K.box(3,13,70,0xa09a8e,-22,6.2,6));for(let i=0;i<8;i++)K.world(K.box(3.05,.12,70.1,0x8a857a,-22,1+i*1.5,6));
 K.world(K.box(4,4.2,.3,0x3a342e,-3,2.1,-22.4),K.world(K.box(4.4,.4,.4,0x6a645a,-3,4.3,-22.3)));
 // smoke rising from fires in the district: a few slow columns of soft grey puffs
 {const sm=K.group(),P=[];const src=[[-9,-6],[-5,-13],[-12,-2],[-8,-15]];for(let i=0;i<36;i++){const m=new T.Mesh(new T.BoxGeometry(1,1,1),K.BM(i%2?0x7a7672:0x8e8a84,.5));m.castShadow=false;sm.add(m);P.push([m,src[i%4],i/36])}
  K.ambient(sm,(t)=>{for(const [m,[x,z],q] of P){const k=(t*.07+q)%1;m.position.set(x+k*2.5,1.5+k*9,z+Math.sin(q*20)*.3);m.scale.setScalar(.6+k*2.4);m.material.opacity=.5*Math.sin(k*Math.PI)}})}
 // a broken supply cart and a fallen horse-less wagon wheel on the field edge
 K.world(K.box(1.2,.3,.7,0x6a4a2a,-4.2,.3,1.2),K.world(K.box(1.3,.06,.8,0x5a3a22,-4.2,.48,1.2)));{const w=K.cyl(.32,.32,.06,0x4a3220,-4.5,.33,.75,10);w.rotation.x=Math.PI/2;K.world(w)}
 // distant clouds and haze
 for(const [y,c] of [[16,0xb8c8d0],[8,0xc8d4d4],[3.5,0xd8d8cc]]){const p=new T.Mesh(new T.PlaneGeometry(160,y<4?5:8),K.BM(c));p.position.set(0,y,-40);K.world(p)}};

// ---------- moves ----------
const FR=(K,me,dx=1.2,df=0)=>me.pos.clone().add(K.V(dx,0,0)).addScaledVector(fwd(K,me),df);
// a boulder: a lumpy rock of a few overlapping blocks
function boulder(K,s=.45){const g=K.group();for(let i=0;i<4;i++){const m=K.box(s*(.8+Math.random()*.3),s*(.7+Math.random()*.3),s*(.8+Math.random()*.3),i%2?ROCK:ROCK2,(Math.random()-.5)*s*.3,(Math.random()-.5)*s*.3,(Math.random()-.5)*s*.3);m.rotation.set(Math.random(),Math.random(),Math.random());g.add(m)}return g}
// how much bigger than a person-sized user this Titan is (1 when a hero plays the card), for the rocks it handles
const TZ=me=>Math.max(1,(me.h||1.8)/3.4);
const handW=(K,me,k='R')=>{me.o.updateMatrixWorld(true);return me.b['hand'+k].localToWorld(K.V(0,-.12,.06))};
// a pitch (Zeke threw like a baseball pitcher): left knee up, the throwing arm far back, then the step and the whip of
// the arm over the top, the body folding after it. Keys for swing(); release at t0+.42
const pitchKeys=(t0,o={})=>[[t0,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,twist:0,lean:0,crouch:0,lL:0,lR:0,jaw:0}],
 [t0+.24,{aR:.9,aRz:.5,aRf:-1.6,aL:-1.4,aLz:-.3,aLf:-.4,twist:.7,lean:-.15,lL:-1.0,lR:.1,crouch:.08}],[t0+.34,{aR:1.1,twist:.8,lL:-.6}],
 [t0+.44,{aR:-2.0,aRz:-.1,aRf:-.3,aL:-.4,aLz:-.4,aLf:-.6,twist:-.6,lean:.35,lL:-.5,lR:.4,crouch:.15},'in'],[t0+.6,{aR:-.9,aRz:-.5,aRf:-.2,twist:-.75,lean:.45}],[t0+(o.end||.95),{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,twist:0,lean:0,crouch:0,lL:0,lR:0}]];
// Boulder Barrage (the card: the Beast Titan hurling rocks across the field): three boulders in quick succession, each
// scooped off the pile at his side and pitched overhand; they arc in and smash down round the enemy
MV.boulder=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),Z=TZ(me);me.flags.hold=K.now()+2.3;
 const keys=[];[0,.62,1.24].forEach((t,i)=>{for(const k of pitchKeys(t,{end:.6}))keys.push(k)});keys.push([2.1,{aR:-.3,aRz:.12,aRf:-.4,twist:0,lean:0,crouch:0,lL:0,lR:0}]);swing(K,me,keys.sort((a,b)=>a[0]-b[0]),{hold:.1,rate:22});
 [0,.62,1.24].forEach((t,i)=>{const rk=boulder(K,.42*Z);rk.visible=false;let fly=false;K.at(t+.05,()=>{if(me.o!==o0)return;rk.visible=true;K.add(rk,(e)=>{if(fly||me.o!==o0)return false;rk.position.copy(handW(K,me));return e.t<.4})});
  K.at(t+.43,()=>{if(me.o!==o0)return;fly=true;const a=handW(K,me),b=foe.pos.clone().addScaledVector(sd,(i-1)*.45*Z).add(K.V(0,.3*Z,0));const r2=boulder(K,.42*Z);r2.position.copy(a);
   K.add(r2,(e)=>{const k=clamp01(e.t/.34);r2.position.lerpVectors(a,b,k);r2.position.y+=Math.sin(k*Math.PI)*1.2;r2.rotation.x+=.3;r2.rotation.z+=.2;
    if(k>=1){K.impact(.06,1.8);K.knock(foe,.4,.15);K.dust(b,10,.35,0x9a8a6a,1.4);for(let j=0;j<6;j++){const c=K.box(.12,.1,.12,ROCK);c.position.copy(b);const v=K.V((Math.random()-.5)*3,1.5+Math.random()*2,(Math.random()-.5)*3);K.add(c,(e2,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*6;return c.position.y>.06&&e2.t<1})}}return k<1})})});
 return .77};
// Crushed-Rock Volley (the card: a hail of rock flying over the field at the scouts): the Beast Titan takes a boulder
// in both hands and crushes it to gravel, rears back into a full pitcher's wind-up and hurls the whole fistful; the
// gravel spreads like buckshot and rakes the ground all round the enemy
MV.zeke_volley=(K,me,foe)=>{const o0=me.o,f=fwd(K,me),sd=K.V(f.z,0,-f.x),Z=TZ(me);me.flags.hold=K.now()+2.0;
 swing(K,me,[[0,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4}],[.25,{aR:-1.3,aRz:-.45,aRf:-.9,aL:-1.3,aLz:.45,aLf:-.9,lean:.15,crouch:.1}],[.55,{aR:-1.35,aRz:-.55,aRf:-1.0,aL:-1.35,aLz:.55,aLf:-1.0,lean:.2}],...pitchKeys(.7,{end:1.6})],{hold:.1,rate:20});
 const rk=boulder(K,.6*Z);rk.visible=false;K.at(.1,()=>{if(me.o!==o0)return;rk.visible=true;K.add(rk,(e)=>{if(me.o!==o0)return false;rk.position.copy(handW(K,me).lerp(handW(K,me,'L'),.5));if(e.t>.35)rk.scale.setScalar(Math.max(.01,1-(e.t-.35)/.12));return e.t<.47})});
 K.at(.5,()=>{if(me.o!==o0)return;const p=handW(K,me).lerp(handW(K,me,'L'),.5);K.impact(.05,1.4);K.dust(p,8,.3,0x8a8478,.8);for(let i=0;i<10;i++){const c=K.box(.08*Z,.08*Z,.08*Z,i%2?ROCK:ROCK2);c.position.copy(p);const v=K.V((Math.random()-.5)*2,.5+Math.random(),(Math.random()-.5)*2);K.add(c,(e,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);return c.position.y>.06&&e.t<.8})}});
 K.at(1.12,()=>{if(me.o!==o0)return;const a=handW(K,me);for(let i=0;i<28;i++){const b=foe.pos.clone().addScaledVector(sd,(Math.random()-.5)*3).addScaledVector(f,(Math.random()-.5)*2.4).setY(.05),s=(.08+Math.random()*.12)*Math.min(2,Z);const c=K.box(s,s*.8,s,i%2?ROCK:ROCK2);c.position.copy(a);const dl=.2+Math.random()*.1;
   K.add(c,(e)=>{const k=clamp01(e.t/dl);c.position.lerpVectors(a,b,k);c.position.y+=Math.sin(k*Math.PI)*.6;c.rotation.x+=.4;if(k>=1){if(Math.random()<.5)K.dust(b,2,.2,0x9a8a6a,.6)}return k<1})}});
 for(const [t,dy] of [[1.38,.1],[1.46,-.2],[1.54,.3]])K.at(t,()=>{const p=K.chest(foe).add(K.V(0,dy,0));K.impact(.05,1.6);K.knock(foe,.35,.05);spray(K,p,0x8a8478,1);blood(K,p,2)});
 return 1.38};
// Titan Horde (the card: Pure Titans streaming through the town, grinning): his scream has made them - three Pure
// Titans lumber in from behind him, each its own shape, grab and swing at the enemy one after another, and then, as
// Titans do when they die, collapse and steam away
MV.pure_titans=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x);const L=[['ptitan_a',1.4,.0],['ptitan_b',-1.5,.35],['ptitan_c',.3,.7]];
 L.forEach(([fig,x,t0],i)=>{const ent=me.pos.clone().addScaledVector(sd,x*2.2).addScaledVector(f,-3.2),spot=foe.pos.clone().addScaledVector(f,-2.0-(i===1?.4:i===2?.9:0)).addScaledVector(sd,x*1.25);
  const n=spawn(K,fig,ent,1);n.rate=12;n.full=true;n.o.visible=false;K.at(t0,()=>{n.o.visible=true});enterRun(K,n,ent,spot,t0,.75);
  K.at(t0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.pose.look=Math.sin(e.t*7)*.15;n.pose.twist=Math.sin(e.t*5)*.12;return e.t<.75}));
  K.at(t0+.78,()=>{face(n,foe.pos);n.pose=i===2?{aR:-2.6,aRz:.3,aL:-2.6,aLz:-.3,lean:-.2}:{aR:-1.9,aRz:i?.6:-.6,aRf:-.4,aL:-.4,lean:.1,twist:i?.5:-.5}});
  K.at(t0+.95,()=>{n.pose=i===2?{aR:-1.35,aRz:0,aL:-1.35,aLz:0,lean:1.0,crouch:.22,look:-.5}:{aR:-1.3,aRz:i?-.4:.4,aRf:-.1,lean:.95,crouch:.2,look:-.5,twist:i?-.35:.35};const p=K.chest(foe);K.impact(.07,1.8);K.knock(foe,.45,.1);K.dust(foe.pos,6,.3,0x9a8a6a,1);blood(K,p,3)});
  K.at(t0+1.3,()=>{n.pose={...REST,crouch:.6,lean:.5};const o=n.o;K.add(K.group(),(e)=>{if(!o.parent)return false;o.rotation.x=Math.min(1.3,e.t*1.8)*(f.z>0?-1:1)*0;o.position.y=-e.t*1.5;if(Math.random()<.7)steam(K,o.position.clone().add(K.V((Math.random()-.5)*2.4,.8+Math.random()*4.4,(Math.random()-.5)*2.4)),2,.7);
    o.traverse(m=>{if(m.isMesh&&m.material&&!m.userData.fade){m.material=m.material.clone();m.material.transparent=true;m.userData.fade=1}if(m.isMesh)m.material.opacity=Math.max(0,1-e.t/1.0)});if(e.t>1.0){o.parent.remove(o);return false}return true})})});
 return .95};
// Royal Scream (the card: Zeke's scream lighting up the night): he rears up, throws his head back and screams with the
// jaw wide - rings of sound roll off him, and out on the horizon the lightning of new Titans transforming flickers
MV.zeke_scream=(K,me)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.8;
 swing(K,me,[[0,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,look:0,jaw:0,lean:0}],[.3,{aR:.25,aRz:1.25,aRf:-.7,aL:.25,aLz:-1.25,aLf:-.7,look:-.6,jaw:.7,lean:-.3,crouch:.1}],[1.3,{look:-.65,jaw:.75,lean:-.32}],[1.7,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,look:0,jaw:0,lean:0,crouch:0}]],{hold:.1,rate:16});
 for(let i=0;i<5;i++)K.at(.35+i*.18,()=>{if(me.o!==o0)return;K.ring(K.head(me).add(K.V(0,.2,0)),0xfff0d0,(1.6+i*.3)*TZ(me),.45,.45)});
 for(let i=0;i<5;i++)K.at(.45+i*.2,()=>{const x=-14+Math.random()*12,z=-18+Math.random()*10;const top=K.V(x,14,z),bot=K.V(x+Math.random()*2-1,0,z);const g=S3.tj.bolt?null:null;
  const segs=[];let p=top.clone();for(let j=1;j<=6;j++){const q=j===6?bot:top.clone().lerp(bot,j/6).add(K.V((Math.random()-.5)*1.4,0,(Math.random()-.5)*1.4));const s=fxBox(K,.25,.25,p.distanceTo(q),0xfff0a0,.9);s.position.copy(p).lerp(q,.5);s.lookAt(q);segs.push(s);p=q}
  const grp=K.group(...segs);K.add(grp,(e)=>{grp.visible=Math.sin(e.t*50)>-.4;segs.forEach(s=>s.material.opacity=.9*(1-e.t/.35));return e.t<.35});K.dust(bot,4,1,0xd8d0b8,2)});
 K.lamp(0xffe8a8,(e)=>e.t<1.8&&[K.head(me),e.t<.3?0:e.t<1.3?.35:Math.max(0,.35-(e.t-1.3)*.7)],.35);return 0};
// Disaster Roar (the card: a monstrous face roaring): he leans right down at the enemy, mouth wide, and roars - a cone
// of shock rolls along the ground and pins the enemy where it stands, dust and grass torn up in its path; his fur
// bristles up as he does
MV.zeke_roar=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+1.6;
 swing(K,me,[[0,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,look:0,jaw:0,lean:0}],[.3,{aR:.3,aRz:.5,aRf:-.3,aL:.3,aLz:-.5,aLf:-.3,lean:.45,crouch:.2,look:.2,jaw:.1}],[.5,{jaw:.8,lean:.55,look:.15}],[1.2,{jaw:.8,lean:.55}],[1.5,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,look:0,jaw:0,lean:0,crouch:0}]],{hold:.1,rate:20});
 K.at(.5,()=>{if(me.o!==o0)return;const p=K.head(me).addScaledVector(f,.4*TZ(me));windCone(K,p,K.chest(foe).sub(p).normalize(),7,0xf4ecd8,K.chest(foe).distanceTo(p)+.6,.4,1.6);K.impact(.06,1.6)});
 K.at(.7,()=>{K.knock(foe,.5,0);K.pose(foe,{crouch:.3,lean:-.2,aR:-1.5,aRz:-.6,aRf:-1.6,aL:-1.5,aLz:.6,aLf:-1.6,look:.1},.9);K.dust(foe.pos,12,.35,0xa89a7a,1.5);streaks(K,K.chest(foe),f,10,0xf4ecd8);
  const T=K.T,m=S3.kit.mesh(new S3.kit.T.SphereGeometry(.7,32,20),S3.kit.bubble(0xd8eaff,.2));m.material.depthWrite=false;m.castShadow=false;m.position.copy(K.chest(foe));K.add(m,(e)=>{m.position.copy(K.chest(foe));m.scale.setScalar(Math.min(1,e.t/.15));m.material.opacity=.2*(e.t>.7?Math.max(0,1-(e.t-.7)/.3):1);return e.t<1})});
 K.at(.3,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.b.hair.scale.setScalar(1+Math.min(1,e.t/.2)*.15*(e.t>1?Math.max(0,1-(e.t-1)/.2):1));return e.t<1.2}));return .7};
// Beast Titan (the card: the Beast Titan standing in the forest, steam rising): Zeke's transformation renewing the
// Titan - a bolt of lightning drops onto him, steam bursts off his whole body and every wound closes in it; he stands
// up out of the steam bigger, fur thick
MV.beast_titan=(K,me)=>{const o0=me.o;me.flags.hold=K.now()+1.8;
 swing(K,me,[[0,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,crouch:0,lean:0}],[.25,{crouch:.35,lean:.3,aR:.2,aL:.2}],[.9,{crouch:.35,lean:.3}],[1.3,{crouch:0,lean:-.1,aR:-.6,aRz:.6,aL:-.6,aLz:-.6,look:-.2,jaw:.4}],[1.7,{aR:-.3,aRz:.12,aRf:-.4,aL:-.3,aLz:-.12,aLf:-.4,lean:0,look:0,jaw:0}]],{hold:.1,rate:18});
 K.at(.25,()=>{if(me.o!==o0)return;const top=me.pos.clone().add(K.V(.3,15,0)),bot=me.pos.clone().add(K.V(0,me.h*.9,0));const segs=[];let p=top.clone();for(let j=1;j<=7;j++){const q=j===7?bot:top.clone().lerp(bot,j/7).add(K.V((Math.random()-.5)*.8,0,(Math.random()-.5)*.8));const s=fxBox(K,.18,.18,p.distanceTo(q),0xfff0a0,.95);s.position.copy(p).lerp(q,.5);s.lookAt(q);segs.push(s);p=q}
  const grp=K.group(...segs);K.add(grp,(e)=>{grp.visible=Math.sin(e.t*50)>-.3;segs.forEach(s=>s.material.opacity=.95*(1-e.t/.3));return e.t<.3});K.impact(.08,2);K.flatRing(me.pos.clone().setY(.08),0xffe8a0,2.4*TZ(me),.4,.5)});
 K.at(.3,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let i=0;i<2;i++)steam(K,me.pos.clone().add(K.V((Math.random()-.5)*1.4*TZ(me),Math.random()*me.h,(Math.random()-.5)*1.4*TZ(me))),1,.35*TZ(me));return e.t<1.1}));
 K.at(.9,()=>{for(let i=0;i<10;i++){const s=fxBox(K,.08,.08,.08,0xfff0c0,.9);s.position.copy(me.pos).add(K.V((Math.random()-.5)*1.2*TZ(me),Math.random()*me.h,(Math.random()-.5)*1.2*TZ(me)));K.add(s,(e)=>{s.position.y+=.015;s.material.opacity=.9*(1-e.t/.8);return e.t<.8})}});
 K.lamp(0xfff0c0,(e)=>e.t<1.8&&[K.chest(me),e.t<.25?0:e.t<1.2?.4:Math.max(0,.4-(e.t-1.2)*.7)],.4);return 0};
// mid-fight (story, half health): the Beast Titan's scream - the same scream, the enemy's side is slowed
S3.hooks=S3.hooks||{};S3.hooks.beast_scream=(K,me)=>{MV.zeke_scream(K,me);K.at(.6,()=>{const o=K.other?K.other(me):null;if(o)K.pose(o,{crouch:.2,aR:-1.6,aRz:-.4,aRf:-1.8,aL:-1.6,aLz:.4,aLf:-1.8},.9)})};
Object.assign(S3.meta,{boulder:{d:.77,len:2.2},zeke_volley:{k:'big',d:1.38,len:2.0},pure_titans:{k:'big',d:.95,len:2.6},zeke_scream:{d:0,len:1.8},beast_roar:{d:.7,len:1.6},beast_titan:{d:0,len:1.8}});
// win: he tosses a boulder up and catches it in one hand like a ball, and stands weighing it, looking down at them
S3.wins=S3.wins||{};S3.wins.beast=(K,me)=>{const rk=boulder(K,.45*TZ(me));K.pose(me,{aR:-1.1,aRz:.3,aRf:-1.3,aL:-.3,aLz:-.12,aLf:-.4,look:.15,lean:.1});
 K.at(.2,()=>{let st=0;const a=handW(K,me);rk.position.copy(a);K.add(rk,(e)=>{if(e.t<.7){rk.position.copy(handW(K,me));rk.position.y+=Math.sin(Math.min(1,e.t/.7)*Math.PI)*1.6*TZ(me);rk.rotation.x+=.1}else rk.position.copy(handW(K,me));return e.t<12})})};
S3.zk={surfOf,shell,tuft,fur,flush,bake};
})();
