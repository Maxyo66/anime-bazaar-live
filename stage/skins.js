// Collection skins on the pixel stage (the owner 2026-12-12: an equipped skin shows on the hero's pixel figure in battle).
// S3.skins[id] = {base, form?, on?, mod?}: a skin that IS one of the hero's forms (Super Saiyan, Gear 5, Bankai...) starts the
// fight in that form; any other skin restyles the figure each time it is built (stage3d setFig calls mod(K,o,b) on the fig
// named by `on`, else `base`). Restyles recolour whole parts (never single pixels: no speckle) and add only chunky,
// solid pieces (coats, hoods, sashes, ornaments), every coat tail hung as a stage3d flap so it swings plumb and never
// stabs into the floor.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;const SK=S3.skins=S3.skins||{};
// ---------- helpers ----------
// recolour: every mesh under the figure (or under the named bones) whose colour is a key of map takes the new colour
function rc(o,b,map,only){const roots=only?only.map(k=>b[k]).filter(Boolean):[o];const seen=new Set();
 for(const R of roots)R.traverse(m=>{if(!m.isMesh||!m.material||!m.material.color||seen.has(m))return;seen.add(m);const h=m.material.color.getHex();if(!(h in map))return;
  const mt=m.material.clone();mt.color.setHex(map[h]);if(mt.userData){mt.userData.own=1;/* SKINFIX-1220: the lighting pass (rimSweep) rebuilds toon materials from abKey, so it must name the new colour or the restyle reverts */if(mt.userData.abKey!=null)mt.userData.abKey=map[h]}m.material=mt})}
// local box of a bone's own meshes (not its child bones)
function lbox(b,k){const T=THREE,bone=b[k],bx=new T.Box3(),tmp=new T.Box3();if(!bone)return null;const bones=new Set(Object.values(b));
 const walk=(n,M)=>{for(const c of n.children){if(bones.has(c))continue;c.updateMatrix();const MM=M.clone().multiply(c.matrix);if(c.isMesh&&c.geometry&&!c.userData.cover){c.geometry.computeBoundingBox();tmp.copy(c.geometry.boundingBox).applyMatrix4(MM);bx.union(tmp)}walk(c,MM)}};
 walk(bone,new T.Matrix4());return bx.isEmpty()?null:bx}
const show=(b,k,v)=>{if(b[k])b[k].visible=v};
// SAIBODY-1231: Saitama out of his hero suit: no cape, buckle or glove flares, sleeves down to the wrist and his own bare hands
function saiPlain(K,b,sl,cuff){const T=THREE;show(b,'cape',false);show(b,'capeTop',false);for(const j of ['body','aRf','aLf','lLk','lRk'])for(const m of [...b[j].children]){if(!m.isMesh)continue;const p=m.userData.part;if(p==='gold'||p==='cuff'||j==='body'&&(p==='suit2'||p==='belt')){b[j].remove(m);continue}
  if(p!=='glove'||!/^a/.test(j))continue;const g=m.geometry,A=g.attributes.position,ix=g.index.array,up=[],dn=[];for(let i=0;i<ix.length;i+=3)((A.getY(ix[i])+A.getY(ix[i+1])+A.getY(ix[i+2]))/3<-.232?dn:up).push(ix[i],ix[i+1],ix[i+2]);
  for(const [l,c] of [[up,sl],[dn,0xf7dcc6]]){const h=new T.BufferGeometry();h.setAttribute('position',A.clone());h.setAttribute('normal',g.attributes.normal.clone());h.setIndex(l);const q=new T.Mesh(h,K.M(c));q.castShadow=q.receiveShadow=true;b[j].add(q)}b[j].remove(m);b[j].add(K.cyl(.05,.051,.03,cuff,0,-.228,0,20))}}
// a piece of cloth lying on the front of his chest: at(u,v) gives x,y and the sheet is laid on the body's own surface, d out
function onBody(K,b,at,nu,nv,d,col){const T=THREE,ms=b.body.children.filter(m=>m.isMesh&&m.userData.part==='suit').map(m=>new T.Mesh(m.geometry,new T.MeshBasicMaterial()));if(!ms.length)return null;const rc2=new T.Raycaster(),P=[],ix=[];let zl=.1;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,y]=at(i/nu,j/nv);rc2.set(new T.Vector3(x,y,1),new T.Vector3(0,0,-1));const h=rc2.intersectObjects(ms)[0];if(h&&h.point.z>.02)zl=h.point.z;P.push(x,y,zl+d)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,c=a+nu+1;ix.push(a,c,a+1,a+1,c,c+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,K.M(col));m.material.side=2;m.receiveShadow=true;return m}
// a long coat or cloak: a shell over the torso, short shells over the upper arms, and tails (back + two sides, open
// front halves) hung from the hips as flaps. col = cloth, trim = edge band colour, hem = function(g,w,len) for a pattern
function coat(K,b,col,o={}){const bx=o.bx||lbox(b,'body');if(!bx)return;const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());
 const w=s.x+.05,d=s.z+.05,top=bx.max.y+.015,y0=Math.max(bx.min.y,c.y-s.y*.45),h=top-y0,len=o.len||.55,th=.035,trim=o.trim;
 const g=K.group();b.body.add(g);
 // the torso: back panel, two sides, two front panels left open down the middle, a collar
 g.add(K.box(w,h,th,col,c.x,y0+h/2,bx.min.z-.03));
 // a cape (o.cape): only the back panel and the back tail, held at the shoulders by two short caps and a clasp band
 if(o.cape){for(const sd of [-1,1])g.add(K.box(w*.3,.06,d*.75,col,c.x+sd*w*.33,top-.02,c.z-.02));g.add(K.box(w*.7,.05,.03,o.trim||col,c.x,top-.06,bx.max.z+.02))}
 else{g.add(K.box(th,h,d,col,bx.min.x-.03,y0+h/2,c.z),K.box(th,h,d,col,bx.max.x+.03,y0+h/2,c.z));for(const sd of [-1,1])g.add(K.box(w*.3,h,th,col,c.x+sd*w*.36,y0+h/2,bx.max.z+.03))}
 if(o.collar!==false&&!o.cape)g.add(K.box(w*.8,.07,d*.9,trim||col,c.x,top,c.z));
 if(trim)for(const sd of [-1,1])g.add(K.box(.03,h,.012,trim,c.x+sd*w*.21,y0+h/2,bx.max.z+.062));
 // tails
 b.flaps=b.flaps||[];const tail=(px,pz,ax,sg,ww,dd)=>{const fp=K.group();fp.position.set(px,y0+.02,pz);b.body.add(fp);const p=K.box(ww,len,dd,col,0,-len/2,0);fp.add(p);
  if(trim)fp.add(K.box(ww+.024,.05,dd+.024,trim,0,-len+.025,0));if(o.hem)o.hem(K,fp,ww,dd,len);b.flaps.push({g:fp,ax,sg,len})};
 tail(c.x,bx.min.z-.03,'x',1,w,th);if(!o.cape)for(const sd of [-1,1])tail(bx.min.x-.03+(sd>0?s.x+.06:0),c.z,'z',sd,th,d);
 if(o.front!==false&&!o.cape)for(const sd of [-1,1])tail(c.x+sd*w*.36,bx.max.z+.03,'x',-1,w*.3,th);
 // sleeves over the upper arms
 if(o.sleeves!==false)for(const k of ['aR','aL']){const ab=lbox(b,k);if(!ab)continue;const as=ab.getSize(new T.Vector3()),ac=ab.getCenter(new T.Vector3());const L=o.short?as.y*.55:as.y;
  b[k].add(K.box(as.x+.05,L,as.z+.05,col,ac.x,ab.max.y-L/2,ac.z))}
 return g}
// flame tongues along a hem (the Hokage cloak): flat pointed tongues in two shades standing up from the bottom edge
const flameHem=(cA,cB)=>(K,fp,ww,dd,len)=>{const wide=ww>dd,n=Math.max(2,Math.round(Math.max(ww,dd)/.075));for(const side of [-1,1])for(let i=0;i<n;i++){const t=(i+.5)/n,hh=.13+((i*7)%3)*.05;
 const x=wide?-ww/2+t*ww:side*(ww/2+.012),z=wide?side*(dd/2+.012):-dd/2+t*dd;const f=K.cone(.04,hh,i%2?cA:cB,x,-len+hh/2+.03,z,4);f.scale.set(wide?1:.12,1,wide?.12:1);f.castShadow=false;fp.add(f)}};
// a hood: a rounded cowl over the head (up) or hanging behind the neck (down)
function hood(K,b,col,up=true){const hb=lbox(b,'head');if(!hb)return;const T=THREE,s=hb.getSize(new T.Vector3()),c=hb.getCenter(new T.Vector3());
 const g=K.group();b.head.add(g);if(up){g.add(K.box(s.x+.08,s.y*.55,s.z+.06,col,c.x,hb.max.y-s.y*.2,c.z-.02),K.box(.04,s.y*.8,s.z+.04,col,hb.min.x-.04,c.y+.02,c.z-.02),K.box(.04,s.y*.8,s.z+.04,col,hb.max.x+.04,c.y+.02,c.z-.02),
  K.box(s.x+.08,s.y*.9,.04,col,c.x,c.y+.02,hb.min.z-.04),K.box(s.x*.5,.05,.04,col,c.x,hb.max.y+.02,hb.max.z-.01))}
 return g}
// ---------- animated ambient effects (the owner 2026-12-12: show energy with an animated ambient effect, not static lines) ----------
// chain a per-frame idle step onto the figure (stage3d calls b.skinIdle(f,t,dt) every frame after the fig's own idle)
function onIdle(b,fn){const prev=b.skinIdle;b.skinIdle=prev?(f,t,dt)=>{prev(f,t,dt);fn(f,t,dt)}:fn}
// the figure's standing size (root space)
function figBox(o){o.updateMatrixWorld(true);const T=THREE,bx=new T.Box3();const inv=new T.Matrix4().copy(o.matrixWorld).invert(),tmp=new T.Box3();
 o.traverse(m=>{if(!m.isMesh||!m.geometry||(m.material&&m.material.transparent))return;m.geometry.computeBoundingBox();tmp.copy(m.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));bx.union(tmp)});return bx}
// a DBZ-style aura: ONE continuous translucent egg round the body whose upper edge keeps flickering up into soft points
// (two nested shells, never stacked flame cut-outs); the bottom is flattened onto the floor so it never sinks into it
function flameAura(K,o,b,col,core,opt={}){const T=THREE,bx=figBox(o),h=bx.max.y,cy=h*.5,rx=opt.rx||Math.max(.42,(bx.max.x-bx.min.x)*.62),rz=opt.rz||rx*.8,ry=h*.56,op=(opt.op||.12)*.7,sp=opt.sp||1,pts=opt.pts||7;
 const g=new T.Group();g.position.y=cy;o.add(g);if(b.halo)b.halo.visible=false;
 const L=[[1,op,col],[.78,op*1.1,core]].map(([sc,a,c],li)=>{const geo=new T.SphereGeometry(1,20,14);const base=geo.attributes.position.array.slice();
  const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,transparent:true,opacity:a,depthWrite:false,side:T.DoubleSide}));m.castShadow=m.receiveShadow=false;m.renderOrder=5;m.userData.fx=1;g.add(m);return {m,geo,base,sc,a,li}});
 let last=-1;onIdle(b,(f,t)=>{if(t-last<.033)return;last=t;
  for(const l of L){const P=l.geo.attributes.position.array,B=l.base;for(let i=0;i<P.length;i+=3){const x=B[i],y=B[i+1],z=B[i+2],a=Math.atan2(z,x),up=Math.max(0,y),tp=y<0?1+y*.4:1;
    const sp1=Math.pow(.5+.5*Math.sin(a*pts+t*9*sp+l.li*2.1+Math.sin(a*3-t*4*sp)),3),wob=1+.05*Math.sin(t*7*sp+a*5+l.li);
    let ny=(y+up*up*sp1*.55*(opt.tall||1))*ry*l.sc;ny=Math.max(ny,.03-cy);P[i]=x*rx*l.sc*wob*tp;P[i+1]=ny;P[i+2]=z*rz*l.sc*wob*tp}
   l.geo.attributes.position.needsUpdate=true;l.m.material.opacity=l.a*(1+.22*Math.sin(t*11*sp+l.li*1.7))}});return g}
// crackling energy: short jagged 3-segment arcs re-thrown over the named limbs every few frames (Full Cowl, railgun sparks)
function crackle(K,b,cols,n,parts,opt={}){const T=THREE;parts=parts.filter(k=>b[k]);const box={};for(const k of parts)box[k]=lbox(b,k);const th=opt.th||.022,seg=opt.seg||.06,rate=opt.rate||.07,on=opt.on||.8;
 const mats=cols.map(c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.95,depthWrite:false}));const bolts=[];
 for(let i=0;i<n;i++){const g=new T.Group();for(let j=0;j<3;j++){const m=new T.Mesh(new T.BoxGeometry(th,seg,th),mats[(i+j)%mats.length]);m.castShadow=m.receiveShadow=false;g.add(m)}g.visible=false;bolts.push(g)}
 let last=-1;onIdle(b,(f,t)=>{if(t-last<rate)return;last=t;
  for(const g of bolts){if(Math.random()>on){g.visible=false;continue}const k=parts[Math.floor(Math.random()*parts.length)],bx=box[k];if(!bx)continue;if(g.parent!==b[k])b[k].add(g);
   const s=bx.getSize(new T.Vector3()),face=Math.floor(Math.random()*4),u=opt.uRange?opt.uRange(k):Math.random();const p=new T.Vector3(bx.min.x+Math.random()*s.x,bx.min.y+u*s.y,bx.min.z+Math.random()*s.z);
   if(face===0)p.z=bx.max.z+.012;else if(face===1)p.z=bx.min.z-.012;else if(face===2)p.x=bx.max.x+.012;else p.x=bx.min.x-.012;g.position.copy(p);
   let x=0,y=0;g.children.forEach(m=>{const a=(Math.random()-.5)*2.2;m.rotation.set(face<2?0:a,0,face<2?a:0);const Ln=seg*(1+Math.random()*1.2);m.scale.y=Ln/seg;const dx=Math.sin(a)*Ln*.5,dy=Math.cos(a)*Ln*.5;
    if(face<2)m.position.set(x+dx*(face===0?-1:1),y+dy,0);else m.position.set(0,y+dy,x+dx);x+=dx*2;y+=dy*2});g.visible=true}});return bolts}
// rising wisps: long tapered translucent tongues that drift up round the body and fade (shadow smoke, dark reiatsu)
function wisps(K,o,b,col,n,opt={}){const T=THREE,bx=figBox(o),h=bx.max.y,R=opt.r||Math.max(.3,(bx.max.x-bx.min.x)*.5),op=opt.op||.35;const W=[];
 for(let i=0;i<n;i++){const m=new T.Mesh(new T.ConeGeometry(opt.w||.06,1,5),new T.MeshBasicMaterial({color:col,transparent:true,opacity:0,depthWrite:false}));m.castShadow=m.receiveShadow=false;m.userData.fx=1;o.add(m);
  W.push({m,ph:i/n,a:i/n*Math.PI*2+i*.7,sp:.45+((i*7)%5)*.07})}
 onIdle(b,(f,t)=>{for(const w of W){const u=(t*w.sp+w.ph)%1,hh=(opt.len||.45)*(.6+.4*Math.sin(u*Math.PI)),a=w.a+Math.sin(t*.8+w.ph*6)*.3,r=R*(1-u*.35);
  w.m.position.set(Math.cos(a)*r,.05+u*h*(opt.top||.95)+hh/2,Math.sin(a)*r*.8);w.m.scale.set(1-u*.5,hh,1-u*.5);w.m.rotation.z=Math.sin(t*2+w.ph*9)*.15;w.m.material.opacity=op*Math.sin(u*Math.PI)}});return W}
// Gojo without the blindfold: the white hair falls forward over his brow in loose bangs, and the Six Eyes shimmer
function gojoBangs(K,b,long){const W=0xeef3fa,h=b.head;if(!h)return;h.add(K.box(.34,.06,.05,W,0,.3,.165));for(const [x,bot,w] of [[-.135,.235,.055],[-.075,.245,.05],[0,.2,.035],[.075,.245,.05],[.135,.23,.055]])h.add(K.box(w,.3-bot,.04,W,x,(.3+bot)/2,.17));
 for(const sd of [-1,1])h.add(K.box(.04,long?.24:.16,.2,W,sd*.18,long?.2:.24,.02));if(long)h.add(K.box(.34,.2,.05,W,0,.24,-.17))}
function sixEyes(b,lo,hi){if(!b.eyes)return;const ms=[];b.eyes.traverse(m=>{if(m.isMesh){m.material=m.material.clone();ms.push(m.material)}});const A=new THREE.Color(lo),B=new THREE.Color(hi);
 onIdle(b,(f,t)=>{const k=.5+.5*Math.sin(t*2.3);for(const m of ms)m.color.copy(A).lerp(B,k)})}
// hanfu sleeves: wide drooping cuffs round the forearms (the hands still show below), and a tied sash bow at the back
function robeSleeves(K,b,col,trim){for(const k of ['aRf','aLf']){const bx=lbox(b,k);if(!bx)continue;const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());const y0=bx.min.y+s.y*.42;
  b[k].add(K.box(s.x+.09,s.y*.42,s.z+.11,col,c.x,y0+s.y*.21,c.z-.012),K.box(s.x+.1,.035,s.z+.12,trim,c.x,y0+.012,c.z-.012))}}
function sashBow(K,b,col){const bx=lbox(b,'body');if(!bx)return;const T=THREE,c=bx.getCenter(new T.Vector3()),y=bx.min.y+(bx.max.y-bx.min.y)*.4;
 for(const sd of [-1,1]){const l=K.box(.12,.08,.04,col,c.x+sd*.07,y,bx.min.z-.03);l.rotation.z=sd*.3;b.body.add(l)}const tl=K.group();tl.position.set(c.x,y-.02,bx.min.z-.03);b.body.add(tl);tl.add(K.box(.05,.26,.025,col,-.025,-.13,0),K.box(.05,.22,.025,col,.035,-.11,0));(b.flaps=b.flaps||[]).push({g:tl,ax:'x',sg:1,len:.26})}
const F=(base,form,extra)=>Object.assign({base,form},extra||{});
// ---------- skins that are forms ----------
Object.assign(SK,{
 // the Saiyan forms: the static halo becomes a living aura in the form's own colour (SSJ gold, UI silver-blue, Blue, Ultra Ego violet)
 goku_ssj:F('goku','goku_ssj',{on:'goku_ssj',mod:(K,o,b)=>flameAura(K,o,b,0xffd23a,0xfff2a8,{op:.11})}),
 goku_ui:F('goku','goku_ui',{on:'goku_ui',mod:(K,o,b)=>{flameAura(K,o,b,0xa8c4ff,0xffffff,{op:.1,sp:.7,pts:5});
  /* Ultra Instinct's silver wisps of ki drifting up off his body */wisps(K,o,b,0xe8f0ff,8,{op:.4,w:.03,len:.32})}}),
 vegeta_blue:F('vegeta','vegeta_blue',{on:'vegeta_blue',mod:(K,o,b)=>flameAura(K,o,b,0x2f74ff,0x9ad4ff,{op:.12})}),
 vegeta_ego:F('vegeta','vegeta_ego',{on:'vegeta_ego',mod:(K,o,b)=>flameAura(K,o,b,0x8a2ad0,0xf08ae8,{op:.13,sp:.8,tall:1.3})}),

 luffy_gear5:F('luffy','luffy_g5'),naruto_sage:F('naruto','naruto_sage'),naruto_kurama:F('naruto','naruto_kcm',{on:'naruto_kcm',mod:(K,o,b)=>{/* Kurama Link: the chakra cloak as one golden flickering shroud round his whole body (not a flame blob at his feet) */if(b.cloak)b.cloak.visible=false;flameAura(K,o,b,0xffb820,0xfff0a0,{op:.13,sp:1.1,pts:9,tall:1.2})}}),
 ichigo_bankai:F('ichigo','ichigo_bankai',{on:'ichigo_bankai',mod:(K,o,b)=>{/* Bankai reiatsu: black, red-edged wisps streaming up off him */wisps(K,o,b,0x140a10,8,{op:.5,w:.05,len:.45});wisps(K,o,b,0xc81e2a,5,{op:.35,w:.025,len:.35})}}),ichigo_hollow:F('ichigo','ichigo_vasto'),ichigo_mugetsu:F('ichigo','ichigo_mugetsu',{on:'ichigo_mugetsu',mod:(K,o,b)=>{/* the Final Getsuga: his body IS Getsuga, black reiatsu pouring up off him like smoke */wisps(K,o,b,0x1c1222,16,{op:.72,w:.09,len:.65,top:.95})}}),
 denji_devil:F('denji','csm'),misaka_level6:F('misaka','misaka_l6',{on:'misaka_l6',mod:(K,o,b)=>{/* the Level 6 shift still crackles with her electricity: pale arcs flicking over the dark body */crackle(K,b,[0xbfe8ff,0xffffff,0x6ab8ff],7,['body','aR','aL','aRf','aLf','head'],{rate:.09,on:.55})}}),ryuko_kamui:F('ryuko','ryuko_kamui'),ryuko_kisaragi:F('ryuko','ryuko_kisaragi'),
 andy_victor:F('andy','victor'),ainz_momon:F('ainz','momon'),
 // PASS-S3-1213: Majin Vegeta (Buu saga) and Junketsu Ryuko (Kill la Kill ep 21-22) are figures the stage already has
 vegeta_majin:F('vegeta','vegeta_majin'),ryuko_junketsu:F('ryuko','ryuko_junketsu')});
// ---------- restyles ----------
const M=(base,mod,extra)=>Object.assign({base,mod},extra||{});
// Snakeman: Gear Fourth's leaner speed form - the chest far less inflated than Boundman's, a thick ring of steam lying
// round his shoulders like a collar, haki-black limbs with the red flame marks
SK.luffy_snakeman={base:'luffy',form:'luffy_g4',on:'luffy_g4',mod:(K,o,b)=>{const T=THREE;const bx=lbox(b,'body');const BN=Object.values(b),thin=(bone,k)=>{if(!bone)return;for(const c of bone.children){if(BN.includes(c))continue;c.scale.x*=k;c.scale.z*=k;c.position.x*=k;c.position.z*=k}};
  if(bx){thin(b.body,.72);for(const k of ['aR','aL','aRf','aLf'])thin(b[k],.68);
  const top=bx.max.y,cz=(bx.min.z+bx.max.z)/2,R=(bx.max.x-bx.min.x)*.36;for(let i=0;i<12;i++){const a=i/12*Math.PI*2,p=K.ball(.11+((i*5)%3)*.025,0xf4f0ea,Math.cos(a)*R,top-.02+((i*3)%2)*.03,cz+Math.sin(a)*R*.8,0);p.castShadow=false;b.body.add(p)}}}};
Object.assign(SK,{
 // Super Saiyan God: crimson hair and eyes, a leaner, younger build, and the god ki burning round him in a red-orange aura
 goku_god:M('goku',(K,o,b)=>{rc(o,b,{0x141418:0xc8182c},['hair']);rc(o,b,{0x16161c:0xa8141e},['head']);
  for(const k of ['body','aR','aL','aRf','aLf'])if(b[k])for(const c of b[k].children)if(c.isMesh)c.scale.x*=.92;
  flameAura(K,o,b,0xe83a2a,0xff9a6a,{op:.12,sp:.8})}),
 // Seventh Hokage: black-and-orange jacket under the white Hokage cloak with red-orange flames round the hem
 naruto_hokage:M('naruto',(K,o,b)=>{rc(o,b,{0xf07a1e:0x22222a},['body','aR','aL','aRf','aLf']);coat(K,b,0xf2f0ea,{len:.5,short:true,hem:flameHem(0xe8401e,0xf08a1e),front:true})}),
 // Sun Breathing: the crimson-red Nichirin blade (Akaaka) and the hanafuda earrings swinging
 tanjiro_sun:M('tanjiro',(K,o,b)=>{rc(o,b,{0x1a1a22:0xb8201c,0xd8dde8:0xffc8a0},['blade']);
  /* Hinokami Kagura: low flame tongues licking up off the crimson blade, always rising toward the sky whatever the blade's angle */
  const bl=b.blade,L=b.bladeLen||.74;if(bl){const T=THREE,q=new T.Quaternion(),fl=[];for(let i=0;i<6;i++){const m=new T.Mesh(new T.ConeGeometry(.035,1,5),new T.MeshBasicMaterial({color:i%2?0xffb04a:0xff5a24,transparent:true,opacity:.5,depthWrite:false}));
   m.castShadow=m.receiveShadow=false;m.userData.fx=1;m.scale.z=.35;m.position.y=-L*(.2+i*.13);bl.add(m);fl.push(m)}
   onIdle(b,(f,t)=>{bl.getWorldQuaternion(q);q.invert();for(let i=0;i<fl.length;i++){const m=fl[i],hh=.11+.08*(.5+.5*Math.sin(t*13+i*1.9));m.quaternion.copy(q);m.scale.y=hh;m.material.opacity=.5+.2*Math.sin(t*9+i*2.3)}})}}),
 // Demon Slayer Mark: the flame mark spread across his forehead, eyes gone red
 tanjiro_mark:M('tanjiro',(K,o,b)=>{if(b.mark){b.mark.visible=true;/* the mark's flame licks further across the brow */b.mark.add(K.box(.05,.05,.022,0xc8282e,.135,.27,.138),K.box(.06,.04,.022,0xc8282e,.015,.25,.138),K.box(.03,.04,.022,0xc8282e,.085,.34,.138))}show(b,'scar',false);rc(o,b,{0x9a2224:0xd02a1e},['head'])}),
 // Infinite Void: blindfold off, the Six Eyes lit, the uniform gone night-indigo
 gojo_void:M('gojo',(K,o,b)=>{show(b,'blind',false);show(b,'eyes',true);show(b,'shades',false);rc(o,b,{0x1e2236:0x241a40,0x343a58:0x3a2a66});
  /* the domain's edge round his feet: a soft violet ring and a dark pool, lying on the floor */
  const T=THREE;const pool=new T.Mesh(new T.CircleGeometry(.75,20),K.BM(0x120a24,.45));pool.rotation.x=-Math.PI/2;pool.position.y=.045;pool.castShadow=false;o.add(pool);const ring=new T.Mesh(new T.RingGeometry(.72,.8,28),K.BM(0x9a6aff,.4));ring.rotation.x=-Math.PI/2;ring.position.y=.056;ring.castShadow=false;o.add(ring);
  /* the ring breathes and the pool slowly swirls; bangs down, the Six Eyes shimmering violet-blue */
  gojoBangs(K,b);sixEyes(b,0x5ab8ff,0xd8c8ff);onIdle(b,(f,t)=>{const k=1+.05*Math.sin(t*1.6);ring.scale.set(k,k,1);ring.rotation.z=t*.3;ring.material.opacity=.32+.12*Math.sin(t*1.6);pool.material.opacity=.4+.06*Math.sin(t*1.1)})}),
 // Six Eyes Unveiled: blindfold pulled off, bright blue eyes, the plain dark uniform
 gojo_eyes:M('gojo',(K,o,b)=>{show(b,'blind',false);show(b,'eyes',true);show(b,'shades',false);gojoBangs(K,b);sixEyes(b,0x3ab8ff,0xbff0ff)}),
 // Hidden Inventory: teenage Gojo, black high-collared school uniform and round dark sunglasses
 gojo_teen:M('gojo',(K,o,b)=>{show(b,'blind',false);show(b,'eyes',false);show(b,'shades',true);rc(o,b,{0x1e2236:0x15151c,0x343a58:0x24242e});
  /* his hair longer and loose at seventeen, the tall collar closed by the gold swirl button */gojoBangs(K,b,true);b.body.add(K.box(.4,.12,.35,0x15151c,0,.86,0),K.box(.07,.07,.02,0xd8b040,0,.84,.185))}),
 // Brotherhood epilogue: Ed travelling in a long brown coat over a white shirt
 edward_brother:M('edward',(K,o,b)=>{rc(o,b,{0xc0201e:0x7a5a3e,0x8a1414:0x5a4028,0x1c1c24:0x2a2a30},['body','aR','aL','aRf','aLf']);rc(o,b,{0xf4f4f0:0xf4cfa8},['aRf','aLf'])}),
 // Truth Seeker: at the Gate in his black jacket, the red coat gone
 edward_gate:M('edward',(K,o,b)=>{rc(o,b,{0xc0201e:0x1c1c24,0x8a1414:0x14141a},['body','aR','aL','aRf','aLf'])}),
 // Great Mage: a full mage's mantle in lavender-white with gold trim over her robe
 frieren_great:M('frieren',(K,o,b)=>{coat(K,b,0xd8ccf4,{len:.6,trim:0xc8a040,sleeves:false,cape:true})}),
 // Ancient Elf: Frieren of a thousand years ago, a teal travelling cloak with its hood down
 frieren_ancient:M('frieren',(K,o,b)=>{rc(o,b,{0xf2f0ea:0x5a8f88},['body','aR','aL','aRf','aLf']);coat(K,b,0x3e6e68,{len:.5,sleeves:false,cape:true})}),
 // Full Cowl 45%: green energy lines running over his arms and legs, eyes lit green
 // Delusional Full Cowl: green lightning crackling over his whole body, never still - short jagged arcs that jump from
 // limb to limb and flicker, a faint green glow round him, and his eyes lit green
 deku_cowl:M('deku',(K,o,b)=>{const T=THREE,G=0x8aff9a,G2=0x3ae07a,W=0xeaffee;const parts=['body','aR','aL','aRf','aLf','lL','lR','lLk','lRk'].filter(k=>b[k]);const box={};for(const k of parts)box[k]=lbox(b,k);
  const mats=[new T.MeshBasicMaterial({color:G,transparent:true,opacity:.95,depthWrite:false}),new T.MeshBasicMaterial({color:W,transparent:true,opacity:.95,depthWrite:false}),new T.MeshBasicMaterial({color:G2,transparent:true,opacity:.9,depthWrite:false})];
  const bolts=[];for(let i=0;i<14;i++){const g=new T.Group();for(let j=0;j<3;j++){const m=new T.Mesh(new T.BoxGeometry(.026,.07,.026),mats[(i+j)%3]);m.castShadow=false;m.receiveShadow=false;g.add(m)}g.visible=false;bolts.push(g)}
  // the glow: a soft green shell round the body, breathing
  const gl=new T.Mesh(new T.SphereGeometry(1,14,10),new T.MeshBasicMaterial({color:G,transparent:true,opacity:.08,depthWrite:false}));gl.castShadow=false;gl.scale.set(.42,.95,.34);gl.position.y=.05;if(b.body)b.body.add(gl);
  if(b.eyes)b.eyes.traverse?.(m=>{if(m.isMesh&&m.material&&m.material.color){m.material=m.material.clone();m.material.color.setHex(0x7dff9a)}});
  let last=-1;b.skinIdle=(f,t)=>{gl.material.opacity=.06+.04*Math.sin(t*7)+(Math.random()<.1?.03:0);if(t-last<.07)return;last=t;
   for(const g of bolts){if(Math.random()<.2){g.visible=false;continue}const k=parts[Math.floor(Math.random()*parts.length)],bx=box[k];if(!bx)continue;const bone=b[k];if(g.parent!==bone)bone.add(g);
    const s=bx.getSize(new T.Vector3()),face=Math.floor(Math.random()*4),u=k==='body'?Math.random()*.5:Math.random();const p=new T.Vector3(bx.min.x+Math.random()*s.x,bx.min.y+u*s.y,bx.min.z+Math.random()*s.z);
    if(face===0)p.z=bx.max.z+.012;else if(face===1)p.z=bx.min.z-.012;else if(face===2)p.x=bx.max.x+.012;else p.x=bx.min.x-.012;g.position.copy(p);
    let x=0,y=0;g.children.forEach((m,j)=>{const a=(Math.random()-.5)*2.2;m.rotation.set(face<2?0:a,0,face<2?a:0);const L=.07+Math.random()*.08;m.scale.y=L/.07;const dx=Math.sin(a)*L*.5,dy=Math.cos(a)*L*.5;if(face<2){m.position.set(x+dx*(face===0?-1:1),y+dy,0)}else{m.position.set(0,y+dy,x+dx)}x+=dx*2;y+=dy*2});g.visible=true}}}),
 // Vigilante Deku: the worn-dark costume under a ragged grey cloak with the hood up
 deku_vigilante:M('deku',(K,o,b)=>{/* Dark Deku (anime S6, vigilante arc): the full green mask pulled over his head with its two long
  ragged ears and black hair bursting out of the top, the steel mouthguard bared like teeth, a torn mustard scarf wound
  round his neck and flaring off both shoulders, red sleeves and belt, big grey support gauntlets, a yellow backpack, and
  his shins wrapped in black rags above the red boots */
  const T=THREE,MG=0x2f5a46,MG2=0x1e3a2e,SC=0xc8a64a,SC2=0xa8863a,RG=0x141618;
  rc(o,b,{0x7ad0a0:0x1e4a36,0x2e6a4a:0x2a5c44},['body','lL','lR']);rc(o,b,{0x2e6a4a:0x7a2a2e},['aL','aR']);rc(o,b,{0x1c2a22:0x9a2a2a},['body']);rc(o,b,{0xf2f2ee:0xc8c6b8},['aLf','aRf']);
  b.body.traverse(m=>{if(m.isMesh&&m.material&&m.material.color&&[0xa8acb4,0x6a6e78].includes(m.material.color.getHex()))m.visible=false});
  for(const k of ['aL','aR']){const ab=lbox(b,k);if(!ab)continue;const as=ab.getSize(new T.Vector3()),ac=ab.getCenter(new T.Vector3());b[k].add(K.box(as.x+.03,as.y*.8,as.z+.03,0x7a2a2e,ac.x,ab.max.y-as.y*.4,ac.z))}
  // the mask: the head's own pieces hidden, one rounded green shell over it
  const hb=lbox(b,'head');if(hb){const hs=hb.getSize(new T.Vector3()),hc=hb.getCenter(new T.Vector3()),bones=new Set(Object.values(b));
   for(const m of b.head.children)if(!bones.has(m)&&m.isMesh)m.visible=false;if(b.hair)b.hair.visible=false;
   const sh=K.ball(.5,MG,hc.x,hc.y+.01,hc.z,2);sh.scale.set(hs.x*1.08,hs.y*1.08,hs.z*1.08);b.head.add(sh);
   const fz=hc.z+hs.z*.5,fy=hc.y;
   // eye holes in shadow with a small pale glint, the brow ridge of the mask pulled low over them
   for(const sd of [-1,1]){b.head.add(K.box(.075,.04,.02,0x0a120e,sd*.062,fy+.035,fz-.002),K.box(.024,.016,.012,0xe8f0e0,sd*.058,fy+.035,fz+.01));const br=K.box(.09,.025,.03,MG2,sd*.06,fy+.068,fz-.004);br.rotation.z=sd*.22;b.head.add(br)}
   // the steel mouthguard: a curved plate over the lower face, a dark bite line and teeth ridges
   const mg=K.ball(.5,0xa4aaae,hc.x,fy-.07,fz-.045,1);mg.scale.set(hs.x*.78,.09,.11);b.head.add(mg);
   b.head.add(K.box(.15,.014,.02,0x2a2e32,0,fy-.07,fz+.008));for(const x of [-.05,0,.05])b.head.add(K.box(.014,.07,.02,0x6a7076,x,fy-.07,fz+.004));
   // two long ragged ears rising from the crown and leaning out, each with a notch tooth
   for(const sd of [-1,1]){const e=K.cone(.055,.38,MG,sd*.075,hb.max.y+.13,hc.z-.02,5);e.rotation.z=-sd*.32;e.rotation.x=-.12;b.head.add(e);
    const n=K.cone(.03,.13,MG2,sd*.13,hb.max.y+.08,hc.z-.0,4);n.rotation.z=-sd*1.0;b.head.add(n)}
   // black hair bursting out of the top and back between the ears
   for(const [x,z,rz,rx,l] of [[0,0,0,-.2,.2],[-.04,-.06,.35,-.5,.18],[.04,-.07,-.35,-.5,.18],[0,-.1,0,-.9,.17],[-.06,.03,.6,.1,.14],[.06,.03,-.6,.1,.14]]){const h=K.cone(.04,l,0x16261e,hc.x+x,hb.max.y+l*.35,hc.z+z,4);h.rotation.set(rx,0,rz);b.head.add(h)}}
  const bb=lbox(b,'body');if(bb){const bs=bb.getSize(new T.Vector3()),bc=bb.getCenter(new T.Vector3()),top=bb.max.y,fz=bb.max.z,bz=bb.min.z;
   // the scarf wound thick round the neck
   const nk=new T.Mesh(new T.TorusGeometry(.13,.065,8,16),K.M(SC));nk.rotation.x=Math.PI/2;nk.position.set(bc.x,top+.04,bc.z);nk.scale.set(1.15,1,1);nk.castShadow=true;b.body.add(nk);
   const nk2=new T.Mesh(new T.TorusGeometry(.12,.05,8,16),K.M(SC2));nk2.rotation.x=Math.PI/2;nk2.position.set(bc.x,top+.1,bc.z);nk2.castShadow=true;b.body.add(nk2);
   // flaring off both shoulders in torn points
   for(const sd of [-1,1]){const w=K.box(.2,.05,.2,SC,bc.x+sd*(bs.x*.5+.03),top-.02,bc.z-.02);w.rotation.z=-sd*.35;b.body.add(w);
    for(const k of [0,1,2]){const t=K.cone(.045,.16+k*.04,k%2?SC2:SC,bc.x+sd*(bs.x*.5+.1+k*.02),top-.1-k*.03,bc.z-.08+k*.07,4);t.rotation.z=sd*(.35+k*.15);t.rotation.x=Math.PI;b.body.add(t)}}
   // one torn end hanging down his chest on the left
   const fe=K.box(.09,.26,.03,SC,bc.x-.08,top-.16,fz+.03);fe.rotation.z=.08;b.body.add(fe);for(const x of [-.025,.025]){const t=K.cone(.03,.09,SC,bc.x-.08+x,top-.33,fz+.03,4);t.rotation.x=Math.PI;b.body.add(t)}
   // the yellow backpack, then the scarf's long tail hung down his back over it, swinging as a flap
   b.body.add(K.box(.26,.24,.1,0xb8923a,bc.x,bc.y+.04,bz-.06),K.box(.27,.04,.11,0x8a6a2a,bc.x,bc.y+.14,bz-.06));
   const fp=K.group();fp.position.set(bc.x,top-.02,bz-.13);b.body.add(fp);const L=.42;fp.add(K.box(.34,L,.03,SC,0,-L/2,0));
   for(let i=0;i<5;i++){const t=K.cone(.035,.1+(i%2)*.06,i%2?SC2:SC,-.14+i*.07,-L-.04-(i%2)*.03,0,4);t.rotation.x=Math.PI;fp.add(t)}(b.flaps=b.flaps||[]).push({g:fp,ax:'x',sg:1,len:L+.1})}
  // big grey support gauntlets with steel bands
  for(const k of ['aLf','aRf']){const f=b[k];if(!f)continue;f.add(K.box(.165,.17,.18,0xc8c6b8,0,-.31,0),K.box(.17,.035,.185,0x7a7e84,0,-.21,0),K.box(.17,.03,.185,0x7a7e84,0,-.29,0))}
  // shins bound in black rags, torn ends sticking out, over the red boots
  for(const k of ['lLk','lRk']){const l=b[k];if(!l)continue;const H=b.legH||.7;l.add(K.box(.19,H*.5,.2,RG,0,-H*.12,0));
   for(const [x,z,ry] of [[-.09,.06,0],[.09,-.05,0],[.0,.1,1.2],[-.05,-.1,2]]){const t=K.cone(.035,.12,RG,x,H*.15,z,4);t.rotation.set(.3,ry,x<0?.5:-.5);l.add(t);const u=K.cone(.03,.1,RG,x*.9,-H*.38,z,4);u.rotation.set(Math.PI-.3,ry,x<0?-.4:.4);l.add(u)}}
 }),
 // Captain Levi: off duty in the black suit jacket and white cravat
 levi_captain:M('levi',(K,o,b)=>{rc(o,b,{0x9c7446:0x18181e,0x7a5632:0x101014},['body','aR','aL','aRf','aLf']);
  /* off duty: no Survey Corps cloak (its panels, hood and the Wings on its back come off) */for(const c of [...b.body.children]){const col=c.material&&c.material.color&&c.material.color.getHex();if(col===0x37603f||col===0x2a4c32||(c.isGroup&&c.position.z<-.17&&!c.isMesh))c.visible=false}}),
 // Ackerman Power: after the blast, bandages across his face and the cloak torn dark
 levi_ackerman:M('levi',(K,o,b)=>{const hb=lbox(b,'head');if(hb){const T=THREE,s=hb.getSize(new T.Vector3()),c=hb.getCenter(new T.Vector3());
   const bd=K.box(s.x+.02,.07,.04,0xe8e2d4,c.x,c.y+.02,hb.max.z+.005);bd.rotation.z=.35;b.head.add(bd,K.box(s.x+.03,.05,s.z+.03,0xe8e2d4,c.x,hb.max.y-.07,c.z))}
   rc(o,b,{0x37603f:0x2a3a2c,0x2a4c32:0x1c281e});
   /* the blast's scars: three healed cuts down the uncovered side of his face, and a torn hem on the cloak */
   if(hb){const c=hb.getCenter(new THREE.Vector3());for(const [x,y,l,r] of [[-.075,-.02,.13,.3],[-.035,-.03,.11,.3]]){const sc=K.box(.014,l,.012,0x9a3a34,c.x+x,c.y+y,hb.max.z+.008);sc.rotation.z=r;b.head.add(sc)}}}),
 // Serious Mode: the serious face and a battle-torn cape
 saitama_serious:M('saitama',(K,o,b)=>{show(b,'ser',true);show(b,'calm',false);if(b.cape)b.cape.scale.y*=.82;
  /* the cape torn ragged at the hem, always stirring as if a wind blows past him */if(b.capeM)b.capeM.userData.rag=true;
  onIdle(b,(f,t)=>{f.flags.wind=Math.max(f.flags.wind||0,.25+.1*Math.sin(t*1.3))})}),
 // Casual Hoodie: his pink hoodie, dark track trousers and trainers, no cape
 saitama_hoodie:M('saitama',(K,o,b)=>{const P=0xd24a8a,PD=0xb03a74,TR=0x34343e;saiPlain(K,b,P,PD);rc(o,b,{0xf4cc30:P,0xd2a41c:PD,0x1c1c20:P,0xf8f8f4:PD,0xc4c8d0:PD},['body','aR','aL']);rc(o,b,{0xd8282a:0xe8e8ec,0x1c1c20:0xb8b8c0},['lLft','lRft']);rc(o,b,{0xf4cc30:TR,0xd8282a:TR},['lL','lR','lLk','lRk']);
   /* the hood lying in folds behind his neck, the pouch and the two white drawstrings */const T=THREE,hood=new T.Mesh(new T.TorusGeometry(.098,.044,12,30,Math.PI*1.5),K.M(PD));hood.rotation.set(-Math.PI/2+.28,0,-Math.PI*.25);hood.position.set(0,.6,-.018);const bag=new T.Mesh(new T.SphereGeometry(.12,22,14),K.M(PD));bag.scale.set(1.3,.6,.3);bag.position.set(0,.545,-.112);bag.rotation.x=.12;b.body.add(hood,bag);
   for(const sd of [-1,1]){const l=onBody(K,b,(u,v)=>[sd*(.046+.006*v)+(u-.5)*.013,.545-v*(sd>0?.15:.13)],2,8,.007,0xf4f4f0);l&&b.body.add(l)}const po=onBody(K,b,(u,v)=>[(u-.5)*(.17+.05*v),.27-v*.11],10,6,.012,PD);po&&b.body.add(po)}),
 // Palace Attire: the court lady's red robe and Jinshi's hairpin
 maomao_palace:M('maomao',(K,o,b)=>{rc(o,b,{0x9ccc98:0xc0392b,0xc8e8c0:0xf0d8c8,0x4e7468:0x8a2a24,0x3e6458:0x6a1e1a,0x2e4a44:0xd8a040});const hb=lbox(b,'head');if(hb)b.head.add(K.box(.04,.04,.24,0xd8b048,hb.max.x-.02,hb.max.y-.06,hb.min.z+.02),K.box(.07,.07,.07,0xe8e0f0,hb.max.x-.02,hb.max.y-.06,hb.min.z-.08));robeSleeves(K,b,0xc0392b,0xd8a040);sashBow(K,b,0xd8a040)}),
 // Verdigris House: the courtesan's violet robe, red lips and flowers in her hair
 maomao_verdigris:M('maomao',(K,o,b)=>{rc(o,b,{0x9ccc98:0x6a3a7a,0xc8e8c0:0xd8b8e8,0x4e7468:0x4a2a58,0x3e6458:0x3a2048,0x2e4a44:0xc8a040,0xb87070:0xc8283a});const hb=lbox(b,'head');if(hb)for(const [x,z,c] of [[-.08,-.02,0xf4a0c0],[.06,-.06,0xf0d0e8],[.12,.02,0xd84a8a]])b.head.add(K.box(.08,.06,.08,c,hb.min.x+(hb.max.x-hb.min.x)/2+x,hb.max.y-.01,(hb.min.z+hb.max.z)/2+z));robeSleeves(K,b,0x6a3a7a,0xc8a040);sashBow(K,b,0xd84a8a)}),
 // Hero of Hell: the Chainsaw Devil gone black and red
 denji_hell:Object.assign({base:'denji',form:'csm',on:'csm',mod:(K,o,b)=>{const map={};o.traverse(m=>{if(!m.isMesh||!m.material||!m.material.color)return;const c=m.material.color;const l=(c.r+c.g+c.b)/3;if(c.r>c.g*1.6&&c.r>.35)map[c.getHex()]=0x8a0a10;else if(l>.55)map[c.getHex()]=0x2a2a30});rc(o,b,map)}}),
 // Tokiwadai Uniform: the winter blazer in brown over the white blouse
 misaka_tokiwadai:M('misaka',(K,o,b)=>{/* the Railgun's static: little blue sparks snapping off her bangs now and then */crackle(K,b,[0x9ad8ff,0xffffff],3,['head'],{rate:.11,on:.35,th:.016,seg:.045,uRange:()=>.55+Math.random()*.4});rc(o,b,{0xf4f4f0:0x7a5a3e,0xd8c49a:0x6a4a30},['body','aR','aL']);rc(o,b,{0xf4f4f0:0x7a5a3e},['aRf','aLf'])}),
 // Stardust Crusader: the coat in its Stardust Crusaders blue-violet
 jotaro_crusader:M('jotaro',(K,o,b)=>{rc(o,b,{0x1c2030:0x2c3870,0x2a3046:0x3a4888})}),
 // Stone Ocean: the coat gone near-black violet with white trim and cuffs
 jotaro_heaven:M('jotaro',(K,o,b)=>{rc(o,b,{0x1c2030:0x2a2238,0x2a3046:0xe4e0d8},['body','tails','aR','aL','aRf','aLf'])}),
 // Diamond is Unbreakable: the long white coat with gold emblems, dark green turtleneck and trousers
 jotaro_diu:M('jotaro',(K,o,b)=>{rc(o,b,{0x1c2030:0xf4f1ea,0x2a3046:0xe8e4dc,0x3c4a4a:0x2a4a3a},['body','tails','aR','aL','aRf','aLf']);rc(o,b,{0x1c2030:0x2a4a3a},['lL','lR','lLk','lRk']);
  /* the gold emblems: an anchor on the left breast and the heart badge at the collar */const bx=lbox(b,'body');if(bx){const T=THREE,c=bx.getCenter(new T.Vector3()),G=0xd8b040,z=bx.max.z+.045,x=c.x-(bx.max.x-bx.min.x)*.26,y=bx.max.y-.2;
   b.body.add(K.box(.018,.11,.012,G,x,y,z),K.box(.07,.016,.012,G,x,y+.03,z),K.box(.07,.018,.012,G,x,y-.05,z));for(const sd of [-1,1]){const h=K.box(.04,.04,.012,G,c.x+(bx.max.x-bx.min.x)*.2+sd*.014,bx.max.y-.06,z);h.rotation.z=sd*.6;b.body.add(h)}}}),
 // Union Uniform: the Union's dark suit jacket over his bare chest
 andy_union:M('andy',(K,o,b)=>{const T=THREE,full=lbox(b,'body'),xa=Math.abs(b.aR.position.x),top=b.aR.position.y+.03;
   /* his torso only (Fuuko rides on his shoulders, so the body's own box is far too big): shoulder to shoulder, waist to collar */
   const bx=new T.Box3(new T.Vector3(-xa+.05,Math.max(full.min.y,top-.62),-.13),new T.Vector3(xa-.05,top,.13));coat(K,b,0x2a2a4a,{bx,len:.22,trim:0xc8202a})}),
 // Company 8: turnout gear with gold reflective bands
 shinra_company8:M('shinra',(K,o,b)=>{rc(o,b,{0x8ad8f0:0xf0d040})}),
 // Adolla Link: the eyes gone red and glowing
 shinra_adolla:M('shinra',(K,o,b)=>{rc(o,b,{0xffffff:0xff7a4a,0xd8202a:0xffd040},['head']);rc(o,b,{0x8ad8f0:0xff6a3a});
  /* Adolla Burst: the devil's footprints, flames always licking up from his soles, drawn as flickering tongues that rise skyward */
  const T=THREE,q=new T.Quaternion(),fl=[];for(const k of ['lLk','lRk']){const bn=b[k],bx=lbox(b,k);if(!bn||!bx)continue;const c=bx.getCenter(new T.Vector3());
   for(let i=0;i<4;i++){const m=new T.Mesh(new T.ConeGeometry(.07,1,5),new T.MeshBasicMaterial({color:[0xff6a1a,0xffb040,0xff8a2a,0xffd070][i],transparent:true,opacity:.5,depthWrite:false}));m.castShadow=m.receiveShadow=false;m.userData.fx=1;
    m.position.set(c.x+(i%2-.5)*.08,bx.min.y+.13,c.z+(i>1?-.05:.04));bn.add(m);fl.push([m,bn,i+(k==='lRk'?4:0)])}}
  onIdle(b,(f,t)=>{for(const [m,bn,i] of fl){bn.getWorldQuaternion(q);q.invert();m.quaternion.copy(q);const hh=.16+.12*(.5+.5*Math.sin(t*12+i*1.7));m.scale.set(1,hh,1);m.position.y=m.position.y;m.material.opacity=.4+.2*Math.sin(t*8+i*2.1)}})}),
 // Hunter: E-rank Jinwoo in his blue track jacket
 jinwoo_hunter:M('jinwoo',(K,o,b)=>{rc(o,b,{0x1e1e27:0x415382,0x32323e:0x34446e},['body','aR','aL','aRf','aLf'])}),
 // Shadow Monarch: black armour with violet seams and violet eyes
 jinwoo_monarch:M('jinwoo',(K,o,b)=>{rc(o,b,{0x1e1e27:0x14101c,0x32323e:0x2a1a44,0x4a5066:0x3a1a5a});rc(o,b,{0xa8e0ff:0xc8a0ff,0x4aa8ff:0x9a5aff},['eyeG']);show(b,'eyeG',true);
  /* the Monarch's shadow smoke curling up off him in long dark-violet wisps */wisps(K,o,b,0x5a28a8,12,{op:.55,w:.05,len:.5,top:.8})}),
 // ---------- PASS-S3-1213: Bazaar Pass Season 3 "Turning Points" ----------
 // Salaryman Saitama (anime ep 1 flashback): before he was a hero, with a full head of black hair, in a dark business
 // suit, white shirt and a dark tie; no cape, no gloves, black shoes
 saitama_salaryman:M('saitama',(K,o,b)=>{const SU=0x2a2e3a,SD=0x22252f,HC=0x16161a,T=THREE;saiPlain(K,b,SU,SD);
   rc(o,b,{0xf4cc30:SU,0xd2a41c:SD,0x1c1c20:SU,0xc4c8d0:0xf4f4f0},['body','aR','aL']);rc(o,b,{0xd8282a:0x141418},['lLft','lRft']);rc(o,b,{0xf4cc30:SU,0xd8282a:SU},['lL','lR','lLk','lRk']);
   /* the shirt front between the lapels, the lapels and the tie, all lying on his chest */
   for(const m of [onBody(K,b,(u,v)=>[(u-.5)*.15*(1-v)+0*v,.575-v*.25],10,12,.006,0xf4f4f0),onBody(K,b,(u,v)=>[(u-.5)*(.026+.022*v)*(v>.93?1-(v-.93)*9:1),.565-v*.235],3,14,.013,0x24305a),onBody(K,b,(u,v)=>[(u-.5)*(.044-.012*v),.582-v*.034],3,3,.02,0x24305a),
    ...[-1,1].map(sd=>onBody(K,b,(u,v)=>[sd*(.07*(1-v)+u*(.012+.045*Math.sin(Math.min(1,v*1.5)*Math.PI*.72))*(1-v*.6)),.575-v*.26],4,14,.012,SD))])if(m)b.body.add(m);
   /* short black hair: grown from the shape of his own skull, with a ragged fringe over the brow */
   const sk=b.head.children.find(m=>m.isMesh&&m.userData.part==='skin');if(sk){const g=sk.geometry.index?sk.geometry.toNonIndexed():sk.geometry.clone(),A=g.attributes.position,Q=[],c=[0,.21,-.006],line=(x,y,z)=>y-(z>.03?.248:z>-.02?.2:.105)-(z>.03?.012*Math.sin(x*90):0);
    for(let i=0;i<A.count;i+=3){let n=0;for(let k=0;k<3;k++)if(line(A.getX(i+k),A.getY(i+k),A.getZ(i+k))>0)n++;if(n<2)continue;for(let k=0;k<3;k++){const x=A.getX(i+k),y=A.getY(i+k),z=A.getZ(i+k),l=line(x,y,z),q=1+(l<.012?.02:.1+.022*Math.sin(Math.atan2(x,z)*11)*Math.min(1,l*12));Q.push(c[0]+(x-c[0])*q,c[1]+(y-c[1])*q+.004,c[2]+(z-c[2])*q)}}
    const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(Q,3));h.computeVertexNormals();const hm=new T.Mesh(h,K.M(HC));hm.material.side=2;hm.castShadow=true;b.head.add(hm);
    for(let i=0;i<9;i++){const u=(i-4)/4,t=new T.Mesh(new T.ConeGeometry(.02,.085+.014*((i*5)%3),8),K.M(HC));t.scale.z=.45;t.position.set(u*.094,.246-.012*u*u,.112*Math.sqrt(1-u*u*.72)+.004);t.rotation.set(Math.PI-.12,u*.9,.22+u*.12,'YXZ');b.head.add(t)}
    for(let i=0;i<7;i++){const a=i/7*6.28,t=new T.Mesh(new T.ConeGeometry(.03,.07,8),K.M(HC));t.position.set(Math.sin(a)*.05,.325,Math.cos(a)*.05-.01);t.rotation.set(Math.cos(a)*.95,0,-Math.sin(a)*.95);b.head.add(t)}}}),
 // Briggs Winter Coat (Brotherhood ep 33-34): a deep red-maroon winter parka with thick white fur on the collar and cuffs
 edward_briggs:M('edward',(K,o,b)=>{rc(o,b,{0xc0201e:0x8a2a3a,0x8a1414:0x5e1a28},['body','aR','aL','aRf','aLf']);
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),FU=0xf4f2ec,y=bx.max.y+.01;
    b.body.add(K.box(s.x+.12,.09,s.z+.12,FU,c.x,y,c.z),K.box(s.x*.5,.12,.06,FU,c.x,y+.04,bx.min.z-.04));for(const sd of [-1,1])b.body.add(K.box(.07,s.y*.7,.03,FU,c.x+sd*.07,bx.max.y-s.y*.35,bx.max.z+.035))}
   for(const k of ['aRf','aLf']){const hb=lbox(b,k);if(!hb)continue;const T=THREE,s=hb.getSize(new T.Vector3()),c=hb.getCenter(new T.Vector3());b[k].add(K.box(s.x+.05,.05,s.z+.05,0xf4f2ec,c.x,hb.min.y+s.y*.4,c.z))}}),
 // Luffytaro (Wano, Okobore Town): a red kimono tied with a white cord at the neck, a light-blue patterned under-layer
 // showing at the sleeves, straw hat on
 luffy_luffytaro:M('luffy',(K,o,b)=>{const KI=0xc41e2a,KD=0x8e1620,SA=0x6ab0d8;rc(o,b,{0xc8232c:KI,0xf0c234:SA,0xf2e6b8:KI,0xb87a66:KD},['body','aR','aL','aRf','aLf']);rc(o,b,{0x3d5fa8:KI,0x6d8cc8:KD},['lL','lR']);
   robeSleeves(K,b,SA,0x3a7ab0);const bx=lbox(b,'body');if(bx){const T=THREE,c=bx.getCenter(new T.Vector3()),h=bx.max.y-bx.min.y,z=bx.max.z+.01;
    /* the crossed kimono collar: two dark bands meeting low on his chest */b.body.add(K.box(.12,.02,.014,0xf4f2ea,c.x,bx.max.y-.05,z+.004));for(const sd of [-1,1]){const l=K.box(.05,h*.55,.012,KD,c.x+sd*.05,bx.max.y-h*.27,z);l.rotation.z=sd*.35;b.body.add(l)}}}),
 // Cleaning Duty (Attack on Titan S1 ep 15): Levi without his cloak and jacket, in a grey shirt and his gear straps, a
 // white kerchief tied over his hair and a white cloth tied over his nose and mouth
 levi_cleaning:M('levi',(K,o,b)=>{rc(o,b,{0x9c7446:0xb8bab8,0x7a5632:0x9a9c9a},['body','aR','aL','aRf','aLf']);
   for(const c of [...b.body.children]){const col=c.material&&c.material.color&&c.material.color.getHex();if(col===0x37603f||col===0x2a4c32||(c.isGroup&&c.position.z<-.17&&!c.isMesh))c.visible=false}
   const hd=lbox(b,'head');if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3()),W=0xf4f4f0,W2=0xdedcd4;
    b.head.add(K.box(s.x+.07,.1,s.z+.07,W,c.x,hd.max.y+.03,c.z),K.box(s.x+.07,s.y*.4,.05,W,c.x,hd.max.y-s.y*.18,hd.min.z-.03),K.box(.05,s.y*.3,s.z*.85,W2,hd.min.x-.03,hd.max.y-s.y*.12,c.z-.02),K.box(.05,s.y*.3,s.z*.85,W2,hd.max.x+.03,hd.max.y-s.y*.12,c.z-.02),
     /* the knot at the back */K.box(.08,.06,.05,W2,c.x,hd.max.y-s.y*.35,hd.min.z-.06),
     /* the mask over nose and mouth */K.box(s.x+.03,s.y*.3,.04,W,c.x,hd.min.y+s.y*.22,hd.max.z+.01))}}),
 // ---------- PASS-S4-1213: Bazaar Pass Season 4 "Hidden Power" ----------
 // Quirkless Izuku (MHA S1 ep 1): the black Aldera Junior High gakuran with gold buttons, bare hands, his red sneakers
 // and the big yellow backpack on his back
 deku_quirkless:M('deku',(K,o,b)=>{const GK=0x1c1e26,GD=0x14151b;rc(o,b,{0x2e6a4a:GK,0x7ad0a0:GK,0x1c2a22:GD,0xb88a3a:GD,0xa8acb4:GD,0x6a6e78:GD,0x24563c:GD,0xc8ccd4:GD},['body','aR','aL','lL','lR','lLk','lRk']);
   rc(o,b,{0x2e6a4a:GK,0x1c2a22:GD,0xf2f2ee:0xf6d8bc,0xd8282a:GK},['aRf','aLf']);rc(o,b,{0xf2f2ee:GK},['lLk','lRk']);
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),z=bx.max.z+.008;
    /* stand-up collar, five gold buttons down the front */b.body.add(K.box(s.x*.55,.06,s.z+.03,GD,c.x,bx.max.y-.01,c.z));for(let i=0;i<5;i++)b.body.add(K.box(.028,.028,.016,0xd8b048,c.x,bx.max.y-.08-i*s.y*.17,z));
    /* the yellow backpack with its flap and two straps over the shoulders */const bp=K.group(K.box(s.x*.8,s.y*.62,.16,0xf2c41e,0,0,0),K.box(s.x*.82,s.y*.2,.17,0xd8a816,0,s.y*.22,0),K.box(s.x*.4,s.y*.14,.02,0xd8a816,0,-s.y*.12,.09));
    bp.position.set(c.x,c.y+s.y*.05,bx.min.z-.1);b.body.add(bp);for(const sd of [-1,1])b.body.add(K.box(.04,s.y*.55,.02,0xd8a816,c.x+sd*s.x*.26,bx.max.y-s.y*.27,z))}}),
 // Daihasei Festival (Railgun T ep 2-3): Tokiwadai's sports kit - a white sleeveless top with a maroon collar and arm
 // trim, dark maroon shorts and white socks; no skirt, no sweater vest, her flower hairpin stays
 misaka_daihasei:M('misaka',(K,o,b)=>{const MR=0x8a2438,MS=0x5a1a28;show(b,'skirt',false);rc(o,b,{0xd8c49a:0xf6f6f2,0xd8b84a:MR},['body']);rc(o,b,{0xf4f4f0:0xf8e2d2},['aR','aL','aRf','aLf']);
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());
    /* the maroon V collar and armhole trim */b.body.add(K.box(s.x*.5,.035,s.z+.02,MR,c.x,bx.max.y-.005,c.z));for(const sd of [-1,1]){const v=K.box(.03,.1,.012,MR,c.x+sd*.035,bx.max.y-.05,bx.max.z+.008);v.rotation.z=sd*.5;b.body.add(v);b.body.add(K.box(.025,s.y*.3,s.z+.02,MR,c.x+sd*(s.x/2+.006),bx.max.y-s.y*.15,c.z))}
    /* the shorts' waistband */b.body.add(K.box(s.x+.02,s.y*.2,s.z+.02,MS,c.x,bx.min.y+s.y*.08,c.z))}
   for(const k of ['lL','lR']){const lb=lbox(b,k);if(!lb)continue;const T=THREE,s=lb.getSize(new T.Vector3()),c=lb.getCenter(new T.Vector3());b[k].add(K.box(s.x+.03,Math.min(.16,s.y*.5),s.z+.03,MS,c.x,lb.max.y-Math.min(.08,s.y*.25),c.z))}}),
 // Sumiko (Demon Slayer, Entertainment District): Tanjiro dressed as a girl for the Tokito house - a full-length kimono
 // in his own green-and-black check with a white under-collar, a wide red obi, a red bow in his hair, round rouge
 // on the cheeks and red lips; no sword, no Nezuko box
 tanjiro_sumiko:M('tanjiro',(K,o,b)=>{const OB=0xc8202a,OD=0x9a1820;
   rc(o,b,{0xeeeeea:0x1d1d26,0xc8c8c0:0x1d1d26,0xc9a24a:0x1d1d26,0x6a4a2a:0x1d1d26},['body']);rc(o,b,{0xeeeeea:0x1d1d26,0xcfcfc6:0x1d1d26},['lL','lR','lLk','lRk']);
   show(b,'box',false);show(b,'scar',false);if(b.mark)b.mark.visible=false;for(const k of ['blade','grip'])show(b,k,false);
   for(const c of [...b.body.children]){if(c.isGroup&&!c.isMesh&&Math.abs(c.rotation.x-1.15)<.01)c.visible=false;const col=c.material&&c.material.color&&c.material.color.getHex();if(col===0x6a4a2a)c.visible=false}
   {const T=THREE,bx=new T.Box3(new T.Vector3(-.19,0,-.12),new T.Vector3(.19,.68,.12)),s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),z=bx.max.z+.07;
    /* the wide red obi with its knot at the back, the white under-collar crossing at the throat */
    b.body.add(K.box(s.x+.1,s.y*.18,s.z+.16,OB,c.x,bx.min.y+s.y*.3,c.z-.01),K.box(.16,.1,.06,OD,c.x,bx.min.y+s.y*.3,bx.min.z-.1));
    /* the kimono itself: the check closes over the chest and falls to the ankles (the haori's own checked cloth) */
    let ck=null;b.body.traverse(m=>{if(!ck&&m.isMesh&&m.material&&m.material.map)ck=m.material});
    if(ck){const box=(w,h,d,x,y,zz)=>{const m=K.box(w,h,d,0xffffff,x,y,zz);m.material=ck;return m};b.body.add(box(s.x*.7,s.y*.8,.02,c.x,bx.max.y-s.y*.42,bx.max.z+.05),box(s.x+.08,.16,s.z+.12,c.x,bx.min.y+.01,c.z-.01));
     /* below the hips the cloth wraps each leg (it moves with the leg, so a stride never pokes through it) */
     for(const k of ['lL','lR','lLk','lRk']){const lb=lbox(b,k);if(!lb)continue;const ls=lb.getSize(new T.Vector3()),lc=lb.getCenter(new T.Vector3());b[k].add(box(ls.x+.07,ls.y,ls.z+.07,lc.x,lc.y,lc.z))}}
    for(const sd of [-1,1]){const l=K.box(.04,s.y*.3,.012,0xf4f0e8,c.x+sd*.04,bx.max.y-s.y*.15,z);l.rotation.z=sd*.4;b.body.add(l)}}
   const hd=lbox(b,'head');if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3()),zf=hd.max.z+.004;
    b.head.add(K.box(.06,.012,.012,0xd81e2a,c.x,hd.min.y+s.y*.22,zf),K.box(.05,.04,.01,0xf08a8a,c.x-.09,c.y-s.y*.08,zf),K.box(.05,.04,.01,0xf08a8a,c.x+.09,c.y-s.y*.08,zf),
     /* the red bow on top */K.box(.05,.04,.04,OB,c.x,hd.max.y+.06,c.z),K.box(.07,.07,.03,OB,c.x-.06,hd.max.y+.07,c.z),K.box(.07,.07,.03,OB,c.x+.06,hd.max.y+.07,c.z))}}),
 // The Weakest Hunter (Solo Leveling ep 1): E-rank Jinwoo before the Double Dungeon - a blue hoodie (hood down) over an
 // orange tee, the green straps of his backpack, a plaster on his cheek, dark jeans and trainers; no coat, no glow
 jinwoo_erank:M('jinwoo',(K,o,b)=>{const HO=0x2a5a9a,HD=0x22487e,JE=0x2a2e3a;show(b,'eyeG',false);rc(o,b,{0x1e1e27:HO,0x32323e:HD,0x4a5066:0xe0862a,0x3a3c48:0xe0862a,0x101014:HD},['body','aR','aL','aRf','aLf']);
   rc(o,b,{0x23232c:JE},['lL','lR','lLk','lRk']);rc(o,b,{0x111115:0xe8e8e4},['lLft','lRft']);
   /* a hoodie stops at the hips: the coat skirts go */if(b.tails)for(const [segs] of b.tails)segs[0].parent.visible=false;
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),z=bx.max.z+.01;
    /* hood lying behind the neck, white drawstrings, the green backpack straps and the pack itself */b.body.add(K.box(s.x*.7,.1,.12,HD,c.x,bx.max.y+.01,bx.min.z-.02),K.box(.015,.14,.012,0xe8e8e4,c.x-.05,bx.max.y-.08,z),K.box(.015,.14,.012,0xe8e8e4,c.x+.05,bx.max.y-.08,z));
    for(const sd of [-1,1])b.body.add(K.box(.045,s.y*.6,.02,0x3a8a4a,c.x+sd*s.x*.3,bx.max.y-s.y*.3,z+.004));b.body.add(K.box(s.x*.7,s.y*.5,.12,0x2e6a3e,c.x,c.y+s.y*.08,bx.min.z-.08))}
   const hd=lbox(b,'head');if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3());b.head.add(K.box(.06,.035,.01,0xf4eadc,c.x+.085,c.y-s.y*.05,hd.max.z+.004))}}),
 // Flamme's Apprentice (Frieren ep 10 flashback): Frieren as the girl Flamme took in - a plain white sleeveless shift
 // gathered at the waist, falling below the knee, bare arms, her hair loose; no cape, no gold trim
 frieren_young:M('frieren',(K,o,b)=>{const WD=0xf4f2ec,SK=0xf8e2d0;rc(o,b,{0xc8a040:WD,0x1c1c24:0xd8d4cc},['body']);rc(o,b,{0xf2f0ea:SK,0xc8a040:SK},['aR','aL','aRf','aLf']);rc(o,b,{0x1c1c24:SK},['lL','lR','lLk','lRk']);
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());
    /* gathered waist tie, and the skirt of the shift hanging over the thighs */b.body.add(K.box(s.x+.03,.04,s.z+.03,0xd8d4cc,c.x,bx.min.y+s.y*.35,c.z),K.box(s.x+.06,.08,s.z+.06,WD,c.x,bx.min.y+.01,c.z))}
   /* the shift's skirt wraps each thigh down past the knee, so it moves with the stride and never clips */for(const k of ['lL','lR']){const lb=lbox(b,k);if(!lb)continue;const T=THREE,ls=lb.getSize(new T.Vector3()),lc=lb.getCenter(new T.Vector3());b[k].add(K.box(ls.x+.06,ls.y,ls.z+.06,WD,lc.x,lc.y,lc.z))}}),
 // Super Saiyan 4 (Dragon Ball DAIMA ep 19-20): crimson-pink fur over his arms and the sides of his chest, bare chest
 // and abs down the middle, a long mane of crimson spikes, red-rimmed eyes, blue wristbands, his gold-orange trousers,
 // a red tail and a red-gold aura
 goku_ssj4:M('goku',(K,o,b)=>{const FU=0xc0284e,HR=0xa8203e;rc(o,b,{0xf0862a:FU,0x22408f:FU},['body']);rc(o,b,{0xf1d1b4:FU,0x22408f:FU},['aR','aL']);rc(o,b,{0xf1d1b4:FU},['aRf','aLf']);rc(o,b,{0x141418:HR},['hair']);
   const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());
    /* the bare chest and abs down the front */b.body.add(K.box(s.x*.5,s.y*.72,.012,0xf1d1b4,c.x,bx.max.y-s.y*.4,bx.max.z+.006));
    /* the tail curling out from the small of his back */const tl=K.group(K.box(.06,.06,.3,FU,0,0,-.15),K.box(.06,.22,.06,FU,0,.11,-.3));tl.position.set(c.x,bx.min.y+s.y*.1,bx.min.z);tl.rotation.x=-.3;b.body.add(tl)}
   const hd=lbox(b,'head');if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3());
    /* red rims round the eyes */for(const sd of [-1,1])b.head.add(K.box(.07,.012,.012,0xc8202a,c.x+sd*.065,c.y+s.y*.12,hd.max.z+.004));
    /* the long mane of spikes down his back */for(let i=0;i<4;i++){const sp=K.cone(.09,.42,HR,c.x+(i-1.5)*.07,hd.min.y-.05,hd.min.z-.06,4);sp.rotation.x=Math.PI-.25;b.head.add(sp)}}
   flameAura(K,o,b,0xd8302a,0xffc040,{op:.11,sp:.9})}),
 // ---------- PASS-S5-1220: Bazaar Pass Season 5 "Bonds" (re-tuned to the owner's art picks, 2026-12-20) ----------
 // Gear 4 Boundman (Dressrosa vs Doflamingo): the stage's Gear Fourth figure is Boundman already
 luffy_boundman:F('luffy','luffy_g4'),
 // Debt-Ridden Denji (Chainsaw Man ep 1, the owner's pick): the worn olive-brown coat hanging open over a dark tank top,
 // dark work trousers, and the black eyepatch over his right eye
 denji_ragged:M('denji',(K,o,b)=>{const CO=0x6a5e3e,TK=0x3a3a3e,DP=0x2e2c28;rc(o,b,{0xf4f2ee:TK,0xd8d4cc:TK,0x18181c:TK},['body']);rc(o,b,{0xf4f2ee:CO,0xd8d4cc:0x5a5034},['aR','aL','aRf','aLf']);rc(o,b,{0x1c1c22:DP},['lL','lR','lLk','lRk']);
   coat(K,b,CO,{len:.42,trim:0x5a5034});const hd=lbox(b,'head');
   if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3());b.head.add(K.box(.09,.075,.016,0x101012,c.x-.065,c.y+s.y*.1,hd.max.z+.008))}}),
 // Garden Party Maomao (Apothecary Diaries, the owner's pick): dressed up by the Jade Pavilion ladies - a pink robe over a white
 // inner top, pale green collar and sash, gold hairpins with dangling ornaments
 maomao_garden:M('maomao',(K,o,b)=>{rc(o,b,{0x9ccc98:0xe0809e,0xc8e8c0:0xe0809e,0xd8d4c8:0xe0809e,0xf0eee6:0xf0b0c4,0x4e7468:0xc0587a,0x3e6458:0xb8e890,0x2e4a44:0xd8a040});const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());/* the white inner top under a pale green collar */b.body.add(K.box(s.x*.34,s.y*.42,.014,0xf6f6f2,c.x,bx.max.y-s.y*.3,bx.max.z+.008),K.box(s.x*.5,.05,.016,0xb8e890,c.x,bx.max.y-s.y*.1,bx.max.z+.01))}const hb=lbox(b,'head');
   if(hb){const cx=(hb.min.x+hb.max.x)/2,cz=(hb.min.z+hb.max.z)/2;for(const sd of [-1,1])b.head.add(K.box(.03,.03,.22,0xe8c050,cx+sd*.09,hb.max.y-.03,cz),K.box(.035,.09,.035,0xf4e0a0,cx+sd*.12,hb.max.y-.1,cz+.08),K.box(.06,.05,.05,0xf48aa8,cx+sd*.1,hb.max.y-.01,cz+.1))}
   robeSleeves(K,b,0xe0809e,0xb8e890);sashBow(K,b,0xb8e890)}),
 // Jujutsu Kaisen 0 Gojo: the black blindfold swapped for white bandages wound round his eyes and head
 gojo_jjk0:M('gojo',(K,o,b)=>{show(b,'eyes',false);show(b,'shades',false);rc(o,b,{0x0b0b0e:0xf2f0ea},['blind']);const hd=lbox(b,'head');
   if(hd){const T=THREE,s=hd.getSize(new T.Vector3()),c=hd.getCenter(new T.Vector3());/* a second, slightly tilted wrap below the first, and loose ends at the back */const w=K.box(s.x+.05,.05,s.z+.05,0xe4e0d6,c.x,c.y+s.y*.02,c.z);w.rotation.z=.06;b.head.add(w);
    for(const sd of [-1,1]){const e=K.box(.04,.16,.02,0xe4e0d6,c.x+sd*.04,c.y-s.y*.05,hd.min.z-.03);e.rotation.z=sd*.25;b.head.add(e)}}}),
 // Six Paths Sage Mode (vs Madara): the golden Six Paths cloak with the black magatama round the collar, and the
 // nine black Truth-Seeking Orbs floating in a ring behind his back
 naruto_sixpaths:F('naruto','naruto_kcm',{on:'naruto_kcm',mod:(K,o,b)=>{rc(o,b,{0xffe070:0xffd040,0xffd860:0xf8c030,0xf08a1a:0x1a1a1e});const bx=lbox(b,'body');
   if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3());/* magatama ring round the collar */for(let i=0;i<6;i++){const a=i/6*Math.PI*2;b.body.add(K.ball(.025,0x141418,c.x+Math.cos(a)*s.x*.3,bx.max.y-.08+Math.sin(a)*.05,bx.max.z+.02,0))}
    /* the Truth-Seeking Orbs */const R=s.x*.95;for(let i=0;i<9;i++){const a=Math.PI*(.1+.8*i/8);const q=K.ball(.07,0x0c0c10,c.x+Math.cos(a)*R,bx.max.y+.08+Math.sin(a)*R*.55,bx.min.z-.18,1);q.castShadow=false;b.body.add(q)}}
   flameAura(K,o,b,0xffc020,0xfff6c0,{op:.1,sp:.9,pts:7})}})
});
// ---------- PASS-S6-1231: Bazaar Pass Season 6 "Suit Up" (tuned to the owner's art picks, 2026-12-31) ----------
// a bone's own meshes only (not its child bones' nor a rider's), for restyles where one colour means skin on the face and cloth on the body
function own(b,k,fn){const bone=b[k];if(!bone)return;const bones=new Set(Object.values(b).filter(x=>x&&x.isObject3D));if(b.fk&&b.fk.root)bones.add(b.fk.root);const walk=n=>{for(const c of [...n.children]){if(bones.has(c))continue;if(c.isMesh)fn(c);walk(c)}};walk(bone)}
function paint(m,hex){const mt=m.material.clone();mt.color.setHex(hex);if(mt.map){mt.map=null}if(mt.userData){mt.userData.own=1;if(mt.userData.abKey!=null)mt.userData.abKey=hex}m.material=mt}
const rcOwn=(b,keys,map)=>{for(const k of keys)own(b,k,m=>{const h=m.material&&m.material.color&&m.material.color.getHex();if(h!=null&&h in map)paint(m,map[h])})};
// a sleeve over part of an arm bone, from its top down to share u of its length
function sleeve(K,b,k,col,u,pad=.035,trim){const bx=lbox(b,k);if(!bx)return;const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),L=s.y*u;b[k].add(K.box(s.x+pad,L,s.z+pad,col,c.x,bx.max.y-L/2,c.z));if(trim)b[k].add(K.box(s.x+pad+.012,.03,s.z+pad+.012,trim,c.x,bx.max.y-L+.015,c.z))}
Object.assign(SK,{
 // Bad Man (Dragon Ball Z ep 122, the owner's pick): the pink button-up shirt with BADMAN across the back, yellow trousers, bare arms
 vegeta_badman:M('vegeta',(K,o,b)=>{const PK=0xe070c8,PK2=0xc858b0,TR=0xd8c070,SH=0x7a4a2a,SKN=0xf1d1b4;const bd=b.body;
   rcOwn(b,['body'],{0x1f2a6b:PK,0xf2f2ee:PK,0xcfcfc8:PK,0xdadad3:PK2,0xe6c03a:PK});rc(o,b,{0x1f2a6b:TR,0xf2f2ee:SH,0xe6c03a:0x5a3418},['lL','lR','lLk','lRk']);rc(o,b,{0xf2f2ee:SKN},['aL','aR','aLf','aRf']);
   for(const k of ['aL','aR'])sleeve(K,b,k,PK,.62,.05,PK2);const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),fz=bx.max.z;
    /* white undershirt at the open neck, collar points, button line, chest pocket, belt */
    bd.add(K.box(.1,.09,.014,0xf4f2ee,0,bx.max.y-.12,fz+.006),K.box(.018,s.y*.62,.014,PK2,0,bx.max.y-.17-s.y*.31,fz+.006),K.box(.1,.018,.014,PK2,.11,bx.max.y-.24,fz+.007));
    for(const sd of [-1,1]){const cl=K.box(.12,.05,.05,PK2,sd*.085,bx.max.y-.085,fz-.005);cl.rotation.z=sd*.5;bd.add(cl)}for(let i=0;i<4;i++)bd.add(K.box(.022,.022,.012,0xfff4fb,0,bx.max.y-.22-i*.1,fz+.016));
    bd.add(K.box(s.x*.93,.045,s.z*.98,0x5a3418,c.x,bx.min.y+.03,c.z));
    if(typeof document!=='undefined'){const cv=document.createElement('canvas');cv.width=256;cv.height=96;const x=cv.getContext('2d');x.fillStyle='#fffaf0';x.font='900 58px Impact,Arial Black,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('BADMAN',128,50,236);
     const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace||tx.colorSpace;const m=new T.Mesh(new T.PlaneGeometry(.36,.135),new T.MeshBasicMaterial({map:tx,color:0xd8d8d8,transparent:true,alphaTest:.4}));m.material.userData.own=1;m.position.set(0,bx.max.y-.27,bx.min.z-.012);m.rotation.y=Math.PI;m.castShadow=m.receiveShadow=false;bd.add(m)}}}),
 // Old West Andy (Undead Unluck ep 21, the owner's pick): white open-collared shirt with the sleeves pushed up, brown leather
 // vest, jeans and boots, a revolver on his hip, bandages across his cheek
 andy_oldwest:M('andy',(K,o,b)=>{const SH=0xf0eee8,SH2=0xd8d4ca,VE=0x7a4a30,VE2=0x5a3420,JE=0x3c4c6c,BO=0x5a3a24,SKN=0xe8c4a4;
   rcOwn(b,['body'],{[SKN]:SH,0xc8a080:SH,0x2a2a2e:SH,0xb07060:SH,0x1e1e24:JE,0xe8e4dc:VE2});rcOwn(b,['aL','aR'],{[SKN]:SH});rcOwn(b,['lL','lR','lLk','lRk','lLft','lRft'],{0x1e1e24:JE,[SKN]:BO});
   for(const k of ['aLf','aRf'])sleeve(K,b,k,SH,.45,.03,SH2);const bx=lbox(b,'body');if(bx){const T=THREE,s=bx.getSize(new T.Vector3()),W=.5,fz=.15;
    /* the vest: a back, two sides and two open front halves, stopping at the belt */const y0=.13,h=.48,cy=y0+h/2;
    b.body.add(K.box(W+.03,h,.03,VE,0,cy,-.165));for(const sd of [-1,1]){b.body.add(K.box(.03,h,.3,VE,sd*(W/2+.02),cy,-.005),K.box(.13,h,.03,VE,sd*.19,cy,fz+.015),K.box(.02,h,.036,VE2,sd*.125,cy,fz+.016),K.box(.075,.05,.02,VE2,sd*.19,y0+.12,fz+.03));
     const cl=K.box(.13,.05,.05,SH2,sd*.09,.645,.13);cl.rotation.z=sd*.5;b.body.add(cl)}
    /* open throat, buttons, belt buckle */b.body.add(K.box(.08,.12,.014,SKN,0,.56,fz+.004));for(let i=0;i<3;i++)b.body.add(K.box(.02,.02,.012,0x8a8478,0,.42-i*.1,fz+.006));b.body.add(K.box(.08,.055,.02,0xd8b458,0,.1,.152));
    /* the revolver in its holster on his right hip */b.body.add(K.box(.05,.2,.09,VE2,-.27,-.02,.03),K.box(.045,.09,.05,0x3a2418,-.275,.12,.0),K.box(.05,.05,.07,0x9aa0aa,-.275,.075,.04))}
   /* bandage across the cheek and nose */b.head.add(K.box(.13,.05,.014,0xf4f0e8,.055,.1,.144),K.box(.05,.09,.012,0xe8e2d6,.095,.1,.146))}),
 // Swordsmith Village Tanjiro (Demon Slayer S3 ep 1, the owner's pick): the pale striped yukata under a dark wine-red haori,
 // sandals and bare shins, the travelling box and Corps uniform left behind
 tanjiro_yukata:M('tanjiro',(K,o,b)=>{const YU=0xc4cbe6,YU2=0x9aa4cc,HA=0x5e2036,HA2=0x481828,OB=0x2c2440,SKN=0xf2c9a0;show(b,'box',false);
   for(const k of ['body','aL','aR','aLf','aRf'])own(b,k,m=>{if(m.material&&m.material.map)paint(m,HA)});
   rcOwn(b,['body'],{0x1d1d26:YU,0xeeeeea:OB,0xc8c8c0:0xd8c8a0});own(b,'body',m=>{const h=m.material.color.getHex();if(h===0x16161a&&m.parent===b.body)paint(m,HA2);if(h===0xc9a24a||h===0x6a4a2a)m.visible=false});
   rcOwn(b,['aLf','aRf'],{0x1d1d26:SKN});rcOwn(b,['lL','lR'],{0x1d1d26:YU});rcOwn(b,['lLk','lRk'],{0x1d1d26:SKN,0xeeeeea:SKN,0xcfcfc6:SKN});
   /* the crossed collar and thin stripes of the yukata */for(const sd of [-1,1]){const l=K.box(.05,.34,.016,sd>0?0xe8ecf8:YU2,sd*.045,.5,.122);l.rotation.z=-sd*.3;b.body.add(l)}for(const x of [-.05,0,.05])b.body.add(K.box(.01,.2,.012,YU2,x,.2,.118));
   b.body.add(K.box(.385,.05,.245,0x4a3c68,0,.09,0));
   /* the yukata's skirt: hinged panels to the shin, so his legs move under it */b.flaps=b.flaps||[];for(const [x,z,w,ax,sg] of [[-.085,.115,.18,'x',-1],[.085,.125,.18,'x',-1],[0,-.115,.34,'x',1]]){const f=K.group();f.position.set(x,.04,z);b.body.add(f);const L=.44;f.add(K.box(w,L,.022,YU,0,-L/2,0));for(let i=-1;i<2;i++)f.add(K.box(.01,L-.03,.026,YU2,i*w*.3,-L/2,0));b.flaps.push({g:f,ax,sg,len:L})}
   for(const sd of [-1,1]){const f=K.group();f.position.set(sd*.185,.04,0);b.body.add(f);f.add(K.box(.022,.44,.22,YU,0,-.22,0));b.flaps.push({g:f,ax:'z',sg:sd,len:.44})}}),
 // Touch Me's Armor (Overlord ep 13, the owner's pick): Ainz in the white-silver full plate of Compliance with Law, his skull bare
 // between tall shoulder guards, the great blue gem on the chest and a long red cape
 ainz_touchme:F('ainz','momon',{on:'momon',mod:(K,o,b)=>{const S1=0xdadfe8,S2=0xb4bccb,S3c=0x808a9c,TR=0xf6f8fc;rc(o,b,{0x1c1c26:S1,0x2c2c38:S2,0x0e0e14:S3c,0xc8a040:TR,0x9a1822:0xb81c28,0x761018:0x921420});
   own(b,'head',m=>{m.visible=false});if(STAGE3D.ovl&&STAGE3D.ovl.skull)STAGE3D.ovl.skull(K,b);
   /* the gem in its silver mount, engraved ridges on the breastplate */b.body.add(K.box(.15,.19,.03,TR,0,.45,.16),K.box(.1,.14,.03,0x1a5ad8,0,.45,.172),K.box(.04,.05,.012,0x9ac8ff,-.015,.48,.19));for(const sd of [-1,1])for(const [y,r] of [[.53,.5],[.38,-.5]]){const e=K.box(.09,.014,.012,S3c,sd*.14,y,.147);e.rotation.z=sd*r;b.body.add(e)}
   /* the tall guards standing up either side of the skull, a raised gorget behind it */for(const sd of [-1,1]){const g=K.group();g.position.set(sd*.24,.62,-.02);g.rotation.z=-sd*.12;b.body.add(g);g.add(K.box(.07,.3,.22,S1,0,.12,0),K.box(.08,.03,.23,TR,0,.27,0),K.box(.075,.22,.03,S3c,0,.1,.112))}
   b.body.add(K.box(.36,.2,.04,S2,0,.68,-.15),K.box(.37,.025,.05,TR,0,.785,-.15))}}),
 // Complete Fullbring (Bleach ep 359, the owner's pick): the stage's Fullbring figure already wears the white bone armour
 ichigo_fullbring:F('ichigo','ichigo_fullbring'),
 // Shinra Banshoman (Fire Force S3 ep 24, the owner's pick): charcoal skin with white lines, white hair, ringed black horns, pink
 // eyes, black fins and red-marked banners - the same form his finisher shows, worn for the whole fight
 shinra_banshoman:M('shinra',(K,o,b)=>{const T=THREE,hair=new Set();if(b.hair)b.hair.traverse(m=>{if(m.isMesh)hair.add(m)});
   o.traverse(m=>{if(!m.isMesh||!m.material||!m.material.color)return;const c=m.material.color;if(Math.min(c.r,c.g,c.b)>.9)return;paint(m,hair.has(m)?0xe8e8ee:0x3a3e4a)});
   if(STAGE3D.banshoman)STAGE3D.banshoman(K,b).set(1);if(b.halo)b.halo.visible=false;
   wisps(K,o,b,0xff4a4a,4,{op:.22,w:.022,len:.3})})
});
})();
