// Finishers on the pixel stage: when a fight is won the winner ends it with their signature, lore-accurate finishing
// blow (the owner 2026-12-10), the environment taking the damage - enemies smashed through rock and walls, craters, the
// stage left wrecked - and for the very strongest the camera pulls all the way out to space to watch the blast (or the
// planet itself split), staying out there for the victory screen with the debris still drifting.
// Photosensitivity: no full-screen flashes, glows rise and fall softly, the sky only darkens.
// S3.finish[fig](K,me,foe) returns the seconds before the win pose (ignored once the camera has gone to space).
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;const MV=S3.moves,FIN=S3.finish=S3.finish||{},SET=S3.finSet=S3.finSet||{};
const clamp01=x=>Math.max(0,Math.min(1,x)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,easeOut=k=>1-(1-k)*(1-k),lerp=(a,b,k)=>a+(b-a)*k;
const smooth01=x=>{x=clamp01(x);return x*x*(3-2*x)};
const ST=()=>S3._st&&S3._st();
// ---------- the loser's flight: taken out of the physics (flags.fin) and flown along a path we control ----------
// path(k) -> position; spin around the body; onLand at the end. The fighter stays where it lands.
function fly(K,f,t0,d,path,o={}){K.at(t0,()=>{f.flags.gone=1;f.flags.fin=1;f.vel.set(0,0,0);const r0=f.o.rotation.clone();
 K.add(K.group(),(e)=>{const k=clamp01(e.t/d);f.pos.copy(path(o.ease?o.ease(k):k));f.o.position.copy(f.pos);if(o.spin)f.o.rotation.x=r0.x+o.spin*k;if(o.roll)f.o.rotation.z=r0.z+o.roll*k;if(o.tick)o.tick(k,e.t);
  if(k>=1){if(o.lie){f.o.rotation.set(-Math.PI/2*(o.lie>0?1:-1),f.o.rotation.y,0);f.pos.y=.12;f.o.position.copy(f.pos)}if(o.land)o.land(f.pos.clone())}return k<1})})}
const arc=(a,b,h)=>k=>a.clone().lerp(b,k).add(new (ST().T.Vector3)(0,Math.sin(k*Math.PI)*h,0));
const line=(a,b)=>k=>a.clone().lerp(b,k);
// ---------- rock and rubble ----------
// chunks that fly, fall, bounce once and settle - and stay (persist) as rubble
function chunks(K,p,n,col,spd=4,size=.22,dir=null,keep=true){for(let i=0;i<n;i++){const s=size*(.5+Math.random());const m=K.box(s,s*.8,s*1.1,Array.isArray(col)?col[i%col.length]:col);m.castShadow=true;m.position.copy(p).add(K.V((Math.random()-.5)*.4,Math.random()*.4,(Math.random()-.5)*.4));
 const v=K.V((Math.random()-.5)*spd,spd*(.5+Math.random()*.8),(Math.random()-.5)*spd);if(dir)v.addScaledVector(dir,spd*.8);const w=K.V(Math.random()*8,Math.random()*8,0);let rest=false;
 // kept rubble lives in the world and its updater ends once it settles (it used to tick for the rest of the fight)
 if(keep)K.world(m);K.add(keep?K.group():m,(e,dt)=>{dt=dt||.016;if(!rest){v.y-=9.8*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w.x*dt;m.rotation.y+=w.y*dt;if(m.position.y<s*.4){m.position.y=s*.4;if(v.y<-2){v.y*=-.3;v.x*=.5;v.z*=.5;w.multiplyScalar(.4)}else{rest=true;m.rotation.x=Math.round(m.rotation.x/(Math.PI/2))*(Math.PI/2);m.rotation.z=0;restOn(K,m)}}}return keep?!rest&&e.t<8:e.t<2.5})}}
// ---------- breakable structures (the owner 2026-12-11) ----------
// A wall, fence, pillar or cliff face is built from separate pieces (bricks, blocks, planks, panels, rock slabs) and
// stands on the stage from the start of the fight (S3.finSet places it where that finisher will need it). hit() breaks
// only what is actually struck: pieces inside the hole tear loose and are thrown along the blow, tumbling, bouncing and
// settling as rubble that stays; the ring of pieces round the hole cracks and shifts; pieces left with nothing under
// them sag and drop a beat later; dust rolls out of the hole and hangs, pebbles spray. The hole stays for good.
// Local frame: x along the wall, y up, +z = the direction the blow travels (the side the body comes out of).
function debris(K,m,v,w,o={}){const half=o.half||.1;let rest=false,n=0;
 K.add(m,(e,dt)=>{if(rest)return true;dt=Math.min(dt||.016,.05);v.y-=9.8*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w.x*dt;m.rotation.y+=w.y*dt;m.rotation.z+=w.z*dt;
  if(m.position.y<half){m.position.y=half;if(v.y<-1.4&&n<3){n++;v.y*=-.3;v.x*=.55;v.z*=.55;w.multiplyScalar(.5);if(n===1&&o.dust!==false&&Math.random()<.35)K.dust(m.position.clone().setY(.05),1,.16,o.dcol||0x8a8070,.8)}
   else{rest=true;m.rotation.x=Math.round(m.rotation.x/(Math.PI/2))*(Math.PI/2)+(Math.random()-.5)*.12;m.rotation.z=Math.round(m.rotation.z/(Math.PI/2))*(Math.PI/2)+(Math.random()-.5)*.12;restOn(K,m)}}return true})}
// a settled piece sits ON the ground: its lowest point touches y=0 (no sinking into the floor, no hovering)
function restOn(K,m,y0=0){m.updateMatrixWorld(true);const b=new K.T.Box3().setFromObject(m);if(isFinite(b.min.y))m.position.y+=y0+.005-b.min.y}
function pebbles(K,p,n,cols,dir,spd=3){for(let i=0;i<n;i++){const s=.03+Math.random()*.05;const m=K.box(s,s,s,cols[i%cols.length]);m.castShadow=false;m.position.copy(p).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3));
 debris(K,m,dir.clone().multiplyScalar(spd*(.4+Math.random())).add(K.V((Math.random()-.5)*spd,Math.random()*spd*.8,(Math.random()-.5)*spd)),K.V(Math.random()*12,Math.random()*12,Math.random()*12),{half:s/2,dust:false})}}
function haze(K,p,col,n=6,life=3,spread=1){for(let i=0;i<n;i++)K.at(i*.06,()=>{const m=K.glow(.16+Math.random()*.14,col,.3);m.castShadow=false;m.material.depthWrite=false;m.position.copy(p).add(K.V((Math.random()-.5)*spread,Math.random()*spread*.6,(Math.random()-.5)*spread));const v=K.V((Math.random()-.5)*.5,.12+Math.random()*.2,(Math.random()-.5)*.5);
 K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt||.016);m.scale.setScalar(1+e.t*.6);m.material.opacity=.3*(e.t<.3?e.t/.3:Math.max(0,1-(e.t-.3)/(life-.3)));return e.t<life})})}
function structure(K,p,dir,build,o={}){const g=K.group();g.position.copy(p).setY(o.y||0);g.rotation.y=Math.atan2(dir.x,dir.z);K.add(g,()=>true);const P=[];
 const S={g,P,dir:dir.clone(),cols:o.cols||[0x8a8070],dcol:o.dcol||0x9a8e7c,
  // a piece: its mesh plus its rectangle in the wall plane (centre x,y and size w,h) and its thickness
  add(m,x,y,w,h,t,q={}){m.castShadow=true;m.receiveShadow=true;g.add(m);const pc={m,x,y,w,h,t,fixed:!!q.fixed,gone:false,strong:q.strong||1,split:q.split};P.push(pc);return pc},
  // world point at local (x,y) on the face the blow arrives at (z<0)
  // default: on the FACE the blow arrives at (z = -thickness/2), so a body stopped "in front of" this point never sinks
  // into the wall
  th:o.th||.3,at(x,y,z){if(z==null)z=-(o.th||.3)/2;g.updateMatrixWorld(true);return g.localToWorld(K.V(x,y,z))},
  // gate: call every frame while a body flies at the wall; the moment the body's chest reaches the face (within pad) the
  // wall breaks right where it is struck, at the body's own height and position along the wall
  gate(foe,vel,r,q={},pad=.3){if(S._gated)return false;g.updateMatrixWorld(true);const lp=g.worldToLocal(K.chest(foe).clone());const half=S.th/2;
   if(lp.z>-(half+pad)&&lp.z<half+.5){S._gated=1;S.hit(g.localToWorld(K.V(lp.x,Math.max(.25,lp.y),-half)),vel,r,q);return true}return false}};
 const loose=(pc,v,delay=0)=>{if(pc.gone)return;pc.gone=true;K.at(delay,()=>{const m=pc.m;g.updateMatrixWorld(true);K.s.fxRoot.attach(m);
   if(pc.split&&pc.h>.5){/* a long plank or post snaps into two lengths, each flying on its own */const n=2;const L=pc.h/n;const base=m.position.clone(),q=m.quaternion.clone();m.visible=false;
    for(let i=0;i<n;i++){const c=m.clone();c.scale.y=1/n*.96;c.visible=true;c.position.copy(base).add(K.V(0,(i-.5)*L,0).applyQuaternion(q));K.s.fxRoot.add(c);debris(K,c,v.clone().add(K.V((Math.random()-.5),i*.8,(Math.random()-.5))),K.V(Math.random()*10,Math.random()*6,Math.random()*10),{half:Math.min(pc.w,pc.t)/2,dcol:S.dcol})}return}
   debris(K,m,v,K.V((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()-.5)*14),{half:Math.min(pc.w,pc.h,pc.t)/2,dcol:S.dcol})})};
 // hit: pt (world), the blow's velocity vector, hole radius
 S.hit=(pt,vel,r=.8,q={})=>{g.updateMatrixWorld(true);const lp=g.worldToLocal(pt.clone());const sp=vel.length(),vd=vel.clone().normalize();const hole=[];
  for(const pc of P){if(pc.gone||pc.fixed)continue;const dx=Math.max(0,Math.abs(pc.x-lp.x)-pc.w/2),dy=Math.max(0,Math.abs(pc.y-lp.y)-pc.h/2),d=Math.hypot(dx,dy*1.15);
   const jag=r*(.78+.44*((Math.sin(pc.x*17.3+pc.y*9.1)+1)/2))/pc.strong;
   if(d<jag){const k=1-d/jag;loose(pc,vd.clone().multiplyScalar(sp*(.35+.55*k)).add(K.V((Math.random()-.5)*2.4,.8+Math.random()*2.2*k,(Math.random()-.5)*2.4)),Math.random()*.05);hole.push(pc)}
   else if(d<jag*1.55){// the ring round the hole: cracked, nudged out along the blow, a little skewed
    const m=pc.m,a=m.position.clone(),r0=m.rotation.clone(),pz=.03+.08*(1-(d-jag)/(jag*.55)),tz=(Math.random()-.5)*.22,tx=(Math.random()-.5)*.16;
    K.add(K.group(),(e)=>{const k=Math.min(1,e.t/.12);m.position.set(a.x,a.y,a.z+pz*k);m.rotation.set(r0.x+tx*k,r0.y,r0.z+tz*k);return k<1})}}
  // cracks run out from the hole across the face it was struck on, and the back face
  for(const side of [-1,1]){const n=q.cracks??7;for(let i=0;i<n;i++){let a=i/n*Math.PI*2+Math.random()*.6,x=lp.x+Math.cos(a)*r*.9,y=lp.y+Math.sin(a)*r*.9;const segs=2+(i%3);for(let j=0;j<segs;j++){const L=.15+Math.random()*.25;a+=(Math.random()-.5)*.8;const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;
    const zf=side*((o.th||.3)/2+.012);const c=K.box(Math.hypot(x2-x,y2-y)+.02,.025,.006,0x1a1612);c.castShadow=false;c.position.set((x+x2)/2,(y+y2)/2,zf);c.rotation.z=Math.atan2(y2-y,x2-x);if(c.position.y>.02&&c.position.y<(o.hh||9))g.add(c);x=x2;y=y2}}}
  // anything left hanging over the hole sags and drops a beat later, bottom row first
  const live=P.filter(pc=>!pc.gone&&!pc.fixed).sort((a,b)=>a.y-b.y);let changed=true,round=0;while(changed&&round<6){changed=false;round++;
   for(const pc of live){if(pc.gone)continue;if(pc.y-pc.h/2<.03)continue;const sup=P.some(q2=>q2!==pc&&!q2.gone&&q2.y<pc.y&&pc.y-pc.h/2-(q2.y+q2.h/2)<.03&&Math.abs(q2.x-pc.x)<(q2.w+pc.w)/2-.04);
    if(!sup){changed=true;const m=pc.m,a=m.position.clone(),d0=.12+round*.12+Math.random()*.2;K.add(K.group(),(e)=>{if(pc.gone&&e.t>d0)return false;const k=Math.min(1,e.t/d0);m.position.set(a.x,a.y-.03*k,a.z+.02*k);m.rotation.z=(Math.random()<.5?-1:1)*.0;return k<1});loose(pc,K.V(0,-.5,0).addScaledVector(vd,.6+Math.random()*.8),d0)}}}
  // dust and pebbles out of the hole, haze hanging after
  const w=pt.clone();K.dust(w,10,.4,S.dcol,1.4);pebbles(K,w,q.pebbles??18,S.cols,vd,sp*.5);haze(K,w.clone().addScaledVector(vd,.4),S.dcol,6,2.2,r*1.2);K.impact(q.shake??.12,q.amp??2.2);return hole.length};
 return S}
// builders, one per material. w = width, h = height, th = thickness; each returns the structure
const BUILD={
 // a brick wall: staggered courses of bricks in a few tones, a row of coping on top, optional pilasters at the ends
 brick(K,p,dir,o={}){const w=o.w||3.2,h=o.h||2.6,th=o.th||.32,bw=o.bw||.44,bh=o.bh||.2,cols=o.cols||[0x8a4a3a,0x7a4032,0x96564a,0x804638],cap=o.cap||0x8a8074;
  const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0xa08870,th,hh:h});let r=0;for(let y=0;y<h-.01;y+=bh,r++){const off=(r%2)*bw/2;for(let x=-w/2-off;x<w/2;x+=bw){const x0=Math.max(-w/2,x),x1=Math.min(w/2,x+bw);if(x1-x0<.05)continue;
    const m=K.box(x1-x0-.012,bh-.012,th,cols[Math.abs(r*5+Math.round((x0+5)*3))%cols.length]);m.position.set((x0+x1)/2,y+bh/2,0);S.add(m,(x0+x1)/2,y+bh/2,x1-x0,bh,th)}}
  for(let x=-w/2;x<w/2-.01;x+=.5){const x1=Math.min(w/2,x+.5);const m=K.box(x1-x+.0,.1,th+.08,cap);m.position.set((x+x1)/2,h+.05,0);S.add(m,(x+x1)/2,h+.05,x1-x,.1,th+.08)}
  if(o.piers)for(const sx of [-1,1]){const m=K.box(.4,h+.2,th+.14,o.pier||cols[0]);m.position.set(sx*(w/2+.2),(h+.2)/2,0);S.add(m,sx*(w/2+.2),(h+.2)/2,.4,h+.2,th+.14,{fixed:true})}
  // a thin mortar sheet set back inside the wall so the joints read dark (never coplanar with a brick face)
  const mo=K.box(w-.02,h-.02,th*.4,o.mortar||0x5a5048);mo.position.set(0,h/2,0);mo.castShadow=false;S.mortar=S.add(mo,0,h/2,w,h,th*.4,{fixed:true});
  S.hit0=S.hit;S.hit=(pt,v,r,q)=>{const n=S.hit0(pt,v,r,q);// the mortar sheet behind the hole crumbles too: rebuilt around a gap
   const lp=S.g.worldToLocal(pt.clone());S.mortar.m.visible=false;const gap=r*.85;for(const [x0,x1,y0,y1] of [[-w/2,lp.x-gap,0,h],[lp.x+gap,w/2,0,h],[lp.x-gap,lp.x+gap,0,Math.max(0,lp.y-gap)],[lp.x-gap,lp.x+gap,lp.y+gap,h]]){if(x1-x0<.05||y1-y0<.05)continue;const m=K.box(x1-x0,y1-y0,th*.4,o.mortar||0x5a5048);m.position.set((x0+x1)/2,(y0+y1)/2,0);m.castShadow=false;S.g.add(m)}return n};
  return S},
 // dressed stone: courses of big blocks of uneven length (a castle, fort or plaza wall)
 stone(K,p,dir,o={}){const w=o.w||3.4,h=o.h||2.8,th=o.th||.5,cols=o.cols||[0x8a8478,0x7a7468,0x968e80];const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0xa8a090,th,hh:h});
  let y=0,r=0;const ch=o.ch||[.42,.36,.48];while(y<h-.05){const bh=Math.min(ch[r%ch.length],h-y);let x=-w/2;let i=0;while(x<w/2-.02){const bw=Math.min(w/2-x,[.62,.86,.5,.74][(r*3+i)%4]);const m=K.box(bw-.02,bh-.02,th,cols[(r+i*2)%cols.length]);m.position.set(x+bw/2,y+bh/2,0);S.add(m,x+bw/2,y+bh/2,bw,bh,th,{strong:1.1});x+=bw;i++}y+=bh;r++}
  if(o.cap!==false){const m=K.box(w+.12,.12,th+.12,o.cap||cols[2]);m.position.set(0,h+.06,0);S.add(m,0,h+.06,w+.12,.12,th+.12,{fixed:false})}return S},
 // a wooden fence or plank wall: posts in the ground, two rails, vertical boards nailed on (boards snap in two)
 plank(K,p,dir,o={}){const w=o.w||3.2,h=o.h||2,th=o.th||.08,cols=o.cols||[0x7a5a3a,0x6a4c30,0x84643f],bw=o.bw||.24;const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0x8a7050,th:th+.2,hh:h});
  for(const x of [-w/2,0,w/2]){const m=K.box(.14,h+.15,.14,o.post||0x5a4028);m.position.set(x,(h+.15)/2,.11);S.add(m,x,(h+.15)/2,.14,h+.15,.14,{fixed:x!==0,split:1})}
  for(const y of [h*.22,h*.78])for(const sx of [-1,1]){const m=K.box(w/2-.02,.1,.08,o.rail||0x5e442c);m.position.set(sx*w/4,y,.06);S.add(m,sx*w/4,y,w/2,.1,.08,{split:1})}
  for(let x=-w/2+bw/2,i=0;x<w/2;x+=bw,i++){const bh=h-.06*(i%3);const m=K.box(bw-.03,bh,th,cols[i%cols.length]);m.position.set(x,bh/2,-.04);S.add(m,x,bh/2,bw,bh,th,{split:1})}return S},
 // a rock face / cliff: big faceted slabs piled and wedged together, darker in the cracks
 rock(K,p,dir,o={}){const w=o.w||3.6,h=o.h||3.2,th=o.th||.9,cols=o.cols||[0x7a7064,0x6a6058,0x8a8074];const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0x9a9080,th,hh:h});
  const back=K.box(w*.96,h*.96,th*.5,cols[1]);back.position.set(0,h*.48,th*.2);back.castShadow=false;S.add(back,0,h*.48,w,h,th*.5,{fixed:true});
  let y=.0,r=0;while(y<h-.1){const sh=.45+((r*7)%3)*.12;let x=-w/2;let i=0;while(x<w/2-.05){const sw=Math.min(w/2-x,.5+((r*5+i*3)%4)*.14);const m=K.ball(.5,cols[(r+i)%cols.length],0,0,0,0);m.scale.set(sw*1.12,sh*1.18,th*.8);m.rotation.set((i%2)*.3,((r+i)%3)*.7,(r%2)*.25);m.position.set(x+sw/2,y+sh/2,-.06*((i+r)%2));S.add(m,x+sw/2,y+sh/2,sw,sh,th,{strong:1.15});x+=sw;i++}y+=sh*.86;r++}return S},
 // a corrugated metal wall (a freight car side, a shed): ribbed panels in a frame; panels tear off and spin like sheets
 metal(K,p,dir,o={}){const w=o.w||3.6,h=o.h||2.4,th=o.th||.12,cols=o.cols||[0x7a3a2a,0x6a3224,0x82402e];const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0x8a8278,th:th+.1,hh:h+.3});
  const fr=o.frame||0x3a3632;for(const y of [.12,h+.06]){const m=K.box(w+.1,.12,.16,fr);m.position.set(0,y,0);S.add(m,0,y,w+.1,.12,.16,{fixed:true})}
  for(let x=-w/2;x<w/2-.01;x+=.6){const x1=Math.min(w/2,x+.6);for(let y=.18;y<h-.01;y+=.75){const y1=Math.min(h,y+.75);const g=K.group();const pm=K.box(x1-x-.02,y1-y-.02,th,cols[Math.round((x+y)*5)%cols.length&1]);g.add(pm);for(let k=x+.1;k<x1-.05;k+=.15){const rb=K.box(.04,y1-y-.04,.04,cols[2],k-(x+x1)/2,0,-th/2-.02);g.add(rb)}
   g.position.set((x+x1)/2,(y+y1)/2,0);g.castShadow=true;S.add(g,(x+x1)/2,(y+y1)/2,x1-x,y1-y,th)}}
  for(let x=-w/2;x<=w/2+.01;x+=1.2){const m=K.box(.1,h+.1,.18,fr);m.position.set(x,h/2+.06,0);S.add(m,x,h/2+.06,.1,h+.1,.18,{fixed:Math.abs(x)>w/2-.1})}return S},
 // a stone balustrade: a top rail on short turned balusters between square posts (Honnoji's forecourt)
 balustrade(K,p,dir,o={}){const w=o.w||3.6,h=o.h||1.1,cols=o.cols||[0xd8d0c0,0xc8c0b0,0xe0d8ca];const S=structure(K,p,dir,null,{cols,dcol:o.dcol||0xd0c8b8,th:.3,hh:h+.2});
  const bh=o.bh||.16,bt=o.bt||.34;const base=(x0,x1)=>{const m=K.box(x1-x0-.01,bh,bt,cols[1]);m.position.set((x0+x1)/2,bh/2,0);S.add(m,(x0+x1)/2,bh/2,x1-x0,bh,bt)};
  for(let x=-w/2;x<w/2-.01;x+=.6)base(x,Math.min(w/2,x+.6));
  if(o.sq){for(let x=-w/2+(o.step||.9)/2;x<w/2;x+=o.step||.9){const m=K.box(.16,h-.25,.16,cols[0]);m.position.set(x,.1+(h-.25)/2,0);S.add(m,x,.1+(h-.25)/2,.16,h-.25,.16)}}
  else for(let x=-w/2+.15;x<w/2;x+=.3){const m=K.cyl(.05,.07,h-.3,cols[0],0,0,0,6);m.position.set(x,.16+(h-.3)/2,0);S.add(m,x,.16+(h-.3)/2,.14,h-.3,.14)}
  const rh=o.rh||.14,rt=o.rt||.32;for(let x=-w/2;x<w/2-.01;x+=.6){const x1=Math.min(w/2,x+.6);const m=K.box(x1-x-.01,rh,rt,cols[2]);m.position.set((x+x1)/2,h-rh/2,0);S.add(m,(x+x1)/2,h-rh/2,x1-x,rh,rt)}
  if(!o.noEnds)for(const x of [-w/2-.15,w/2+.15]){const m=K.box(.3,h+.12,.36,cols[1]);m.position.set(x,(h+.12)/2,0);S.add(m,x,(h+.12)/2,.3,h+.12,.36,{fixed:true})}return S}};
// a standing tree that a body can snap: the trunk breaks where it is struck and everything above it (trunk and crown)
// falls as one, pivoting on the break and crashing down along the blow, the crown bouncing once; the stump stays,
// splintered
function snapTree(K,tree,pt,dir){const g=tree.g,cut=Math.max(.3,Math.min(tree.h-.6,pt.y));g.updateMatrixWorld(true);
 const top=K.group();const base=g.position.clone();top.position.copy(base).setY(cut);K.add(top,()=>true);
 for(const m of [...tree.parts]){const wp=m.getWorldPosition(K.V());if(wp.y>cut){top.attach(m)}}
 // the splintered stump top and the break on the falling part
 for(let i=0;i<6;i++){const s=K.box(.05,.14+Math.random()*.12,.05,tree.wood||0x6a4a30);s.position.set(base.x+Math.cos(i)*tree.r*.6,cut+.04,base.z+Math.sin(i)*tree.r*.6);s.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5);K.add(s,()=>true)}
 const ax=K.V(dir.z,0,-dir.x).normalize();let ang=0,av=.6,bounce=0;
 K.add(top,(e,dt)=>{dt=Math.min(dt||.016,.05);if(bounce>2)return true;av+=dt*3.2*Math.cos(ang)+dt*.4;ang+=av*dt;if(ang>=Math.PI/2-.08){ang=Math.PI/2-.08;if(bounce===0){K.impact(.1,1.6);const land=base.clone().addScaledVector(dir,(tree.h-cut)*.7).setY(.1);K.dust(land,12,.45,0x6a5a48,1.4);haze(K,land,0x7a6a58,5,2.6,1.6)}av=-av*.25;bounce++}
  top.quaternion.setFromAxisAngle(ax,ang);return true});
 pebbles(K,pt,14,[tree.wood||0x6a4a30,0x8a6a48],dir,3)}
// a crater: a dark scorched bowl with a ring of broken rock round its lip and dust
// is there walkable ground right under p? (a crack or a crater rock must lie on something: never over a drop, an island
// edge or open air, the owner 12-11). Casts down at the stage's own world meshes and wants a floor near ground level.
// is there walkable ground (a surface top between -.25 and .35) under p? Uses a cached list of world-space boxes (one per
// mesh, one per instance) rebuilt every quarter second, so cracks and craters can test hundreds of points per frame
// without ray-casting every instance of the big scatter meshes (that stalled the frame on busy stages like the railyard)
let _gb=null,_gbT=-1,_gbW=null;function groundBoxes(K){const s=ST();if(_gb&&_gbW===s.world&&Math.abs(s.t-_gbT)<.25)return _gb;const T=K.T,out=[],bx=new T.Box3(),M=new T.Matrix4(),W=new T.Matrix4();
 s.world.updateMatrixWorld(true);s.world.traverseVisible(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const gb=o.geometry.boundingBox;
  if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);W.multiplyMatrices(o.matrixWorld,M);bx.copy(gb).applyMatrix4(W);if(bx.max.y-bx.min.y<1e-4&&bx.max.x-bx.min.x<1e-4)continue;out.push(bx.min.x,bx.max.x,bx.min.z,bx.max.z,bx.max.y)}}
  else{bx.copy(gb).applyMatrix4(o.matrixWorld);out.push(bx.min.x,bx.max.x,bx.min.z,bx.max.z,bx.max.y)}});
 _gb=out;_gbT=s.t;_gbW=s.world;return out}
function onGround(K,p){const s=ST();if(!s||!s.world)return true;const b=groundBoxes(K);for(let i=0;i<b.length;i+=5){const y=b[i+4];if(y>.35||y<=-.25)continue;if(p.x>=b[i]&&p.x<=b[i+1]&&p.z>=b[i+2]&&p.z<=b[i+3])return true}return false}
function crater(K,p,r=1.4,col=0x4a4038,rock=[0x6a6058,0x5a5048,0x7a7064],sz=1,grow=.3){const c=p.clone().setY(.02);K.scorch(c,r,0x1a1612,.85,60);
 // the bowl opens out and the rim is shoved up over 'grow' seconds (it forms with the blast, it doesn't pop in); the
 // pieces then stay as scenery (world), so their updaters stop instead of running for the rest of the fight
 const disc=new K.T.Mesh(new K.T.CircleGeometry(r*.8,20),K.BM(col,.9));disc.rotation.x=-Math.PI/2;disc.position.copy(c).setY(.025);disc.scale.setScalar(.02);K.world(disc);K.add(K.group(),(e)=>{disc.scale.setScalar(Math.max(.02,easeOut(clamp01(e.t/grow))));return e.t<grow});
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2+Math.random()*.2,s=(.18+Math.random()*.22)*sz,q=K.V(c.x+Math.cos(a)*r,0,c.z+Math.sin(a)*r);if(!onGround(K,q))continue;const m=K.box(s*1.4,s,s,rock[i%rock.length],q.x,-s,q.z);m.rotation.set(Math.random()*.6,a,Math.random()*.6);const d0=Math.random()*.3;K.world(m);K.add(K.group(),(e)=>{m.position.y=-s+s*1.35*easeOut(clamp01((e.t-d0*grow)/grow));return e.t<grow*(1+d0)})}
 K.dust(c,10,.4,0x9a9080,1.4);K.flatRing(c.clone().setY(.06),0xe0d8c8,r*1.6,.4,.6)}
// cracks running out across the ground from a point
// ground cracks from an impact at p: a spider-web of fractures like real broken ground or paving. n main cracks run out
// jagged (many short kinked segments), tapering from a wide split at the root to a hairline at the tip, forking into
// smaller branches; short ring fractures join them near the centre; every split has a pale broken lip along both
// edges catching the light, and chips of the surface lie kicked up beside it. They race outward from the centre.
// Built as a few merged meshes (one per stage of the spread), so a big web costs only a handful of draw calls.
function cracks(K,p,n=7,len=3,col=0x141210){const T=K.T,BK=6,Q=[...Array(BK)].map(()=>({c:[],l:[]})),c0=p.clone().setY(0),tGrow=Math.min(.55,.12+len*.07);
 const quad=(arr,a,b,w0,w1,y)=>{const d=b.clone().sub(a).setY(0),L=d.length();if(L<1e-4)return;d.divideScalar(L);const nx=-d.z,nz=d.x;
  arr.push(a.x+nx*w0,y,a.z+nz*w0, a.x-nx*w0,y,a.z-nz*w0, b.x+nx*w1,y,b.z+nz*w1, a.x-nx*w0,y,a.z-nz*w0, b.x-nx*w1,y,b.z-nz*w1, b.x+nx*w1,y,b.z+nz*w1)};
 const bucket=r=>Q[Math.min(BK-1,Math.floor(r/len*BK))];
 const run=(q,a,L,w,depth)=>{const segs=Math.max(4,Math.round(L/.18));let r=q.distanceTo(c0);for(let j=0;j<segs;j++){const sl=L/segs*(.7+Math.random()*.6);a+=(Math.random()-.5)*(depth?.9:.6);const b=q.clone().add(K.V(Math.cos(a)*sl,0,Math.sin(a)*sl));if(!onGround(K,b))break;
   const k0=j/segs,k1=(j+1)/segs,w0=w*(1-k0*.85),w1=w*(1-k1*.85);const B=bucket(r);
   quad(B.l,q,b,w0*2.1+.012,w1*2.1+.008,.022);quad(B.c,q,b,w0,w1,.032);
   if(Math.random()<.18&&w0>.02){const ch=K.box(.04+Math.random()*.05,.025,.03+Math.random()*.04,col);ch.position.copy(b).add(K.V(-Math.sin(a)*w0*3*(Math.random()<.5?1:-1),.03,Math.cos(a)*w0*3));ch.rotation.set(Math.random()*.6,Math.random()*3,Math.random()*.6);ch.castShadow=false;ch.visible=false;B.chips=(B.chips||[]).concat(ch)}
   if(depth<2&&Math.random()<(depth?.12:.28)&&j>0&&j<segs-1)run(b.clone(),a+(Math.random()<.5?1:-1)*(.5+Math.random()*.5),L*(1-k1)*(.45+Math.random()*.3),w1*.7,depth+1);
   q=b;r=q.distanceTo(c0)}};
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2+(Math.random()-.5)*(Math.PI*2/n)*.7;run(c0.clone(),a,len*(.65+Math.random()*.5),.042+len*.016,0)}
 // short arcs between the spokes
 // ring fractures round the centre (only over real ground)
 for(let ring=0;ring<2;ring++){const R=len*(.22+ring*.2)*(.8+Math.random()*.3);let a=Math.random()*6.28;const arcs=4+ring*2;for(let i=0;i<arcs;i++){const a0=a+Math.random()*.4,a1=a0+.35+Math.random()*.5;let q=c0.clone().add(K.V(Math.cos(a0)*R,0,Math.sin(a0)*R));if(!onGround(K,q)){a=a1;continue}
   for(let t=1;t<=4;t++){const aa=a0+(a1-a0)*t/4,rr=R*(1+(Math.random()-.5)*.12),b=c0.clone().add(K.V(Math.cos(aa)*rr,0,Math.sin(aa)*rr));if(!onGround(K,b))break;const B=bucket(R);quad(B.l,q,b,.03,.025,.022);quad(B.c,q,b,.013,.01,.032);q=b}a=a1+Math.random()*.6}}
 const mc=new T.MeshBasicMaterial({color:col,side:T.DoubleSide}),ml=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide});mc.userData.own=ml.userData.own=true;
 Q.forEach((B,i)=>{const meshes=[];for(const [arr,mat] of [[B.l,ml],[B.c,mc]]){if(!arr.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.computeVertexNormals();const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=false;m.visible=false;meshes.push(m)}
  const all=meshes.concat(B.chips||[]);if(!all.length)return;const g=K.group();all.forEach(m=>g.add(m));g.position.set(0,0,0);const at=tGrow*i/BK;K.add(g,(e)=>{if(e.t>=at&&!g.userData.on){g.userData.on=1;all.forEach(m=>m.visible=true)}return true})})}
// a wall of rock (or brick, by colour) standing in the way, built from blocks; .smash(dir) blows it apart
function wall(K,p,dir,w=2.2,h=2.4,cols=[0x7a7064,0x6a6058,0x8a8074]){const g=K.group();g.position.copy(p).setY(0);g.rotation.y=Math.atan2(dir.x,dir.z);const B=[];
 for(let y=0;y<h;y+=.4)for(let x=-w/2;x<w/2;x+=.5){const b=K.box(.48,.38,.5,cols[(B.length*7)%cols.length],x+.25+((y/.4)%2?.12:0),y+.2,0);b.castShadow=true;g.add(b);B.push(b)}K.add(g,()=>!g.userData.gone);
 g.userData.smash=(d)=>{g.userData.gone=1;g.updateMatrixWorld(true);for(const b of B){const p2=b.getWorldPosition(K.V());const m=K.box(.48,.38,.5,b.material.color.getHex());m.position.copy(p2);m.castShadow=true;
  const v=d.clone().multiplyScalar(4+Math.random()*5).add(K.V((Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3)),w2=K.V(Math.random()*9,Math.random()*9,0);let rest=false;
  K.add(m,(e,dt)=>{dt=dt||.016;if(!rest){v.y-=9.8*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w2.x*dt;m.rotation.y+=w2.y*dt;if(m.position.y<.19){m.position.y=.19;if(v.y<-2){v.y*=-.25;v.x*=.4;v.z*=.4}else rest=true}}return true})}K.dust(p,12,.4,0xa89c88,1.5)};
 g.scale.set(1,.01,1);K.add(K.group(),(e)=>{g.scale.y=Math.max(.01,easeOut(clamp01(e.t/.25)));return e.t<.25});return g}
// the stage left wrecked: smouldering craters, scattered rubble, smoke columns and small fires that keep burning
function wreck(K,o={}){const r=()=>Math.random();const rock=o.rock||[0x6a6058,0x5a5048,0x7a7064];
 for(let i=0;i<(o.craters??2);i++)crater(K,K.V(-3+r()*5,0,-4+r()*8),.7+r()*.6,0x3a342e,rock);
 for(let i=0;i<(o.rubble??24);i++){const s=.12+r()*.25;const m=K.box(s*1.3,s,s,rock[i%rock.length],-5+r()*9,s*.4,-5+r()*10);m.rotation.set(r(),r()*3,r());K.add(m,()=>true)}
 for(let i=0;i<(o.smoke??3);i++){const p=K.V(-4+r()*7,0,-4+r()*8);K.add(K.group(),(e)=>{if(Math.random()<.18){const m=K.glow(.14+Math.random()*.1,o.smokeCol||0x3a3836,.55);m.castShadow=false;m.position.copy(p).add(K.V((Math.random()-.5)*.3,.1,(Math.random()-.5)*.3));
  K.add(m,(e2,dt)=>{m.position.y+=dt*(.8+e2.t*.3);m.position.x+=dt*.25;m.scale.setScalar(1+e2.t*1.2);m.material.opacity=.55*(1-e2.t/2.4);return e2.t<2.4})}return true})}
 for(let i=0;i<(o.fires??3);i++){const p=K.V(-4+r()*7,0,-4+r()*8),T=K.T;const fl=[];for(let j=0;j<3;j++){const c=new T.Mesh(new T.ConeGeometry(.12+j*.03,.4+j*.12,5),K.BM([0xffd27a,0xff9a3a,0xe8582a][j],.9));c.castShadow=false;c.position.copy(p).add(K.V((j-1)*.1,.2+j*.06,0));fl.push(c)}
  const g=K.group(...fl);K.add(g,(e)=>{fl.forEach((c,j)=>{c.scale.y=1+Math.sin(e.t*(9+j*3)+j)*.25;c.rotation.y=e.t*(2+j)});return true})}}
// a soft glow that swells and fades (no flash: the colour rises over .25 s and fades over the rest)
function bloom(K,p,r,col,life=1.2,op=.7){const m=K.glow(r,col,op);m.castShadow=false;m.position.copy(p);m.scale.setScalar(.2);K.add(m,(e)=>{const k=e.t/life;m.scale.setScalar(.2+easeOut(Math.min(1,k*2))*1);m.material.opacity=op*(k<.2?k/.2:1-(k-.2)/.8);return k<1});return m}

// ---------- space: the camera pulls out until the whole planet is in view ----------
// o.planet 'earth'|'namek'; returns P with P.at(t,fn) helpers: P.blast(r,col), P.wave(col), P.split(), P.clouds (for clearing)
function noise(x,y,z,seed){return Math.sin(x*2.1+seed)*Math.cos(y*1.7-seed*.5)+Math.sin(z*2.9+x*1.3+seed*1.7)*.6+Math.sin(y*4.1+z*3.3+seed)*.3}
function planetGeo(K,R,kind,half){const T=K.T;const g=half?new T.SphereGeometry(R,40,24,half>0?0:Math.PI,Math.PI):new T.IcosahedronGeometry(R,4);const ng=g.index?g.toNonIndexed():g;const P=ng.attributes.position,col=[],c=new T.Color();
 const pal=kind==='namek'?{sea:0x3aa88a,sea2:0x2a8a74,land:0x78c050,land2:0x5aa040,hi:0xb8d890,ice:0xe8f4e8}:kind==='dusk'?{sea:0x4a4a7a,sea2:0x3a3a68,land:0x8a7a6a,land2:0x6a5a4e,hi:0xa89880,ice:0xe0dcf0}:{sea:0x2a62b8,sea2:0x1e4a98,land:0x4a9a48,land2:0x8a7a4a,hi:0xc8b080,ice:0xf4f6fa};
 for(let i=0;i<P.count;i+=3){let cx=0,cy=0,cz=0;for(let j=0;j<3;j++){cx+=P.getX(i+j);cy+=P.getY(i+j);cz+=P.getZ(i+j)}cx/=3*R;cy/=3*R;cz/=3*R;const n=noise(cx*2.2,cy*2.2,cz*2.2,kind==='namek'?3:1);
  let h=n>.75?pal.hi:n>.45?pal.land2:n>.2?pal.land:n>-.1?pal.sea:pal.sea2;if(cy<-.86)h=pal.ice;c.setHex(h);for(let j=0;j<3;j++)col.push(c.r,c.g,c.b)}
 ng.setAttribute('color',new T.Float32BufferAttribute(col,3));ng.computeVertexNormals();return ng}
// FLASH-1214 (the owner: photosensitivity-safe, no flashbangs): the cloud veil of the climb to space used to reach 90-95% of
// a near-white colour, so Goku's, Saitama's, Frieza's and Boros's finishers whited out the whole screen for a moment.
// It is capped and toned down to an atmosphere blue haze; tests/stage_flash.cjs keeps every finisher under the limit.
const VEILMAX=.62,VEILTONE=.8;
function space(K,o={}){const s=ST(),T=K.T,R=o.R||60,kind=o.planet||'earth',dur=(o.dur||2.6)*1.25;s.space=1;s.scene.fog=null;
 const dir=s.camBase.clone().normalize(),up=s.camUp.clone(),Pc=K.V(0,-R,0);const asp=(s.cam.right-s.cam.left)/(s.cam.top-s.cam.bottom),H0=(s.cam.top-s.cam.bottom)/2,H1=R*(o.fit||1.45),c0=up.clone().multiplyScalar((s.cam.top+s.cam.bottom)/2);
 const P={R,Pc,root:K.group()};P.root.position.copy(Pc);const M=new T.MeshToonMaterial({vertexColors:true,gradientMap:s.grad});
 P.body=new T.Mesh(planetGeo(K,R,kind),M);P.root.add(P.body);
 const atm=new T.Mesh(new T.SphereGeometry(R*1.035,40,24),K.BM(kind==='namek'?0x9af0c0:0x9ac8ff,.22));atm.material.side=T.BackSide;atm.material.depthWrite=false;P.root.add(atm);
 // clouds: flattened puffs on a shell just above the surface (instanced), so a blast can sweep them away
 {const N=150,m=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),K.BM(0xf4f6fa,.85),N),ob=new T.Object3D();P.cloudPts=[];for(let i=0;i<N;i++){const v=K.V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();P.cloudPts.push({v,s:R*(.04+Math.random()*.06)})}
  P.clouds=m;P.cloudUpd=(push)=>{P.cloudPts.forEach((c,i)=>{let v=c.v;if(push)v=push(v,c)||v;ob.position.copy(v).multiplyScalar(R*1.02);ob.lookAt(0,0,0);ob.scale.set(c.s*1.6,c.s,c.s*.3);ob.updateMatrix();m.setMatrixAt(i,ob.matrix)});m.instanceMatrix.needsUpdate=true};P.cloudUpd();m.castShadow=false;P.root.add(m)}
 // the deep sky behind it all (the owner 12-11: space must not look empty), on planes square to the view, all still or
 // drifting very slowly (no twinkle flashes): three layers of stars in a few colours, a dense Milky Way band with a
 // soft glow under it, nebula clouds in soft purple / blue / teal, the moon (or Namek's sister worlds) and a far
 // ringed giant
 {const g=K.group(),right=new T.Vector3().crossVectors(up,dir).normalize(),back=(k)=>Pc.clone().addScaledVector(dir,-k*R);
  const soft=(col)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.4,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
   const t=new T.CanvasTexture(c);return new T.MeshBasicMaterial({map:t,color:col,transparent:true,opacity:1,depthWrite:false,blending:T.AdditiveBlending})};
  const sq=(m,p,sx,sy,rot=0)=>{m.position.copy(p);m.quaternion.copy(s.cam.quaternion);m.rotateZ(rot);m.scale.set(sx,sy,1);m.castShadow=false;m.renderOrder=-5;g.add(m);return m};
  const SC=[0xffffff,0xdce6ff,0xb8ccff,0xfff0d0,0xffe0b0,0xe8ecff];
  for(const [N,sz,k] of [[700,.006,3.4],[260,.011,3.2],[60,.02,3.0]]){const m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),K.BM(0xffffff,.95),N),ob=new T.Object3D(),col=new T.Color();
   for(let i=0;i<N;i++){ob.position.copy(back(k)).addScaledVector(right,(Math.random()-.5)*R*9).addScaledVector(up,(Math.random()-.5)*R*6);ob.scale.setScalar(R*sz*(.5+Math.random()));ob.updateMatrix();m.setMatrixAt(i,ob.matrix);m.setColorAt(i,col.setHex(SC[i%SC.length]))}
   m.instanceColor.needsUpdate=true;g.add(m)}
  // the Milky Way: a diagonal band of fine stars over a faint milky glow
  {const N=900,m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),K.BM(0xf0f2ff,.8),N),ob=new T.Object3D(),a=.55,bx=right.clone().multiplyScalar(Math.cos(a)).addScaledVector(up,Math.sin(a)),by=up.clone().multiplyScalar(Math.cos(a)).addScaledVector(right,-Math.sin(a));
   for(let i=0;i<N;i++){const u=(Math.random()-.5)*R*9,v=(Math.random()+Math.random()+Math.random()-1.5)*R*.35;ob.position.copy(back(3.3)).addScaledVector(bx,u).addScaledVector(by,v);ob.scale.setScalar(R*.004*(.5+Math.random()));ob.updateMatrix();m.setMatrixAt(i,ob.matrix)}g.add(m);
   for(let i=0;i<5;i++)sq(new T.Mesh(new T.PlaneGeometry(1,1),soft(0x8a90b8)),back(3.45).addScaledVector(bx,(i-2)*R*1.9),R*2.6,R*.9,a).material.opacity=.32}
  // nebulae: overlapping soft clouds, each a few tints
  for(const [u,v,w,h,cols] of [[-2.6,1.3,3.2,2.0,[0x6a3a9a,0x9a4a8a]],[2.8,-1.1,2.8,1.8,[0x2a5a9a,0x3a8a9a]],[3.4,1.8,1.8,1.2,[0x8a4a6a,0x5a3a8a]],[-3.2,-1.8,2.2,1.4,[0x2a7a7a,0x3a5a9a]]])
   for(let i=0;i<4;i++)sq(new T.Mesh(new T.PlaneGeometry(1,1),soft(cols[i%2])),back(3.5).addScaledVector(right,(u+(Math.random()-.5)*.8)*R).addScaledVector(up,(v+(Math.random()-.5)*.5)*R),w*R*(.6+Math.random()*.5),h*R*(.6+Math.random()*.5),Math.random()*3).material.opacity=.22+Math.random()*.12;
  // the planet's neighbours
  const ball=(r,c,p,det=2)=>{const m=new T.Mesh(new T.IcosahedronGeometry(r,det),new T.MeshLambertMaterial({color:c,flatShading:true}));m.position.copy(p);m.castShadow=m.receiveShadow=false;g.add(m);return m};
  if(kind==='namek'){ball(R*.14,0x6aa86a,back(1.6).addScaledVector(right,R*2.1).addScaledVector(up,R*1.15));ball(R*.09,0x8ab88a,back(1.8).addScaledVector(right,-R*2.3).addScaledVector(up,R*.9));for(const [x,y,c] of [[-2.9,1.9,0xfff2c0],[3.1,1.7,0xffe8b0],[2.4,-1.9,0xfff8d8]])sq(new T.Mesh(new T.PlaneGeometry(1,1),soft(c)),back(3.2).addScaledVector(right,x*R).addScaledVector(up,y*R),R*.5,R*.5).material.opacity=.7}
  else{const moon=ball(R*.18,0xb8b8c0,back(1.5).addScaledVector(right,R*2.0).addScaledVector(up,R*1.1));for(let i=0;i<7;i++){const c=ball(R*.035*(.6+Math.random()),0x8a8a94,moon.position.clone().add(new T.Vector3().randomDirection().multiplyScalar(R*.17)),0);c.scale.y=.4;c.lookAt(moon.position);c.rotateX(Math.PI/2)}
   const red=ball(R*.07,0xb8643a,back(2.2).addScaledVector(right,-R*2.6).addScaledVector(up,R*1.3));}
  {const gp=back(2.6).addScaledVector(right,-R*3.1).addScaledVector(up,-R*1.6);const gg=ball(R*.32,0xc8a878,gp,3);const ring=new T.Mesh(new T.RingGeometry(R*.42,R*.62,48),new T.MeshBasicMaterial({color:0xd8c8a0,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}));ring.position.copy(gp);ring.lookAt(gp.clone().addScaledVector(dir,1).addScaledVector(up,1.6));g.add(ring);
   for(let i=0;i<3;i++){const b=new T.Mesh(new T.TorusGeometry(R*.32,R*.012,4,40),new T.MeshBasicMaterial({color:[0xa88a5a,0xb89a6a,0x9a7a4a][i]}));b.position.copy(gp).addScaledVector(up,(i-1)*R*.12);b.lookAt(gp.clone().add(up));b.scale.setScalar(Math.cos((i-1)*.4));g.add(b)}}
  g.traverse(m=>{if(m.isMesh)m.castShadow=false});P.stars=g;g.visible=false;K.add(g,(e,dt)=>{g.rotation.z+=0;return true})}
 // everything already on the stage (craters, rubble, scorch, effects) is stage-sized: hidden with the stage once we are out in
 // space, or it shows as a dark hole punched in the middle of the planet
 const pre=s.fxRoot.children.slice();
 P.root.visible=false;K.add(P.root,(e,dt)=>{if(!o.face)P.root.rotation.y+=(dt||.016)*(o.turn??.02);return true});
 // o.face (a point on the stage): as the globe comes clear, the planet turns that spot toward the viewer (o.faceK of
 // the way), so a mark left along the attack's line lies across the planet's face in the same screen direction the
 // attack went, instead of running off over the horizon (the owner 12-13: zoom-outs must line up with the attack)
 if(o.face){const sn=o.face.clone().sub(Pc).normalize();P.faceAx=sn.clone().cross(dir).normalize();P.faceTh=Math.acos(Math.max(-1,Math.min(1,sn.dot(dir))))*(o.faceK??.8);P.faceQ=new T.Quaternion()}
 const veil=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:o.veilCol??(kind==='namek'?0xe8f4ee:0xeef2f8),transparent:true,opacity:0,depthTest:false,depthWrite:false}));veil.renderOrder=999;veil.castShadow=false;veil.visible=false;veil.material.color.multiplyScalar(VEILTONE);K.add(veil,(e)=>e.t<(dur+.2)||(veil.visible=false));
 // the stage does not linger as a flat block of buildings over the globe (the owner 12-12): as the view pulls out, every
 // building, rock and tree of the stage wraps round the curve of the planet (each piece carried to the same arc
 // distance on the sphere and tilted to stand on it, so the far scenery sinks under the horizon), and settles flat
 // into the surface; wide sheets that cannot bend (ground planes, merged tile sets) go out under the veil
 let bend=null;const bendStage=(H)=>{const b=smooth01((H-H0*1.15)/(R*.3-H0*1.15));if(b<=0&&!bend)return;
  if(!bend){bend=[];const bx=new T.Box3(),v=K.V();for(const grp of [s.world,s.decals])for(const c of grp.children){bx.setFromObject(c);if(bx.isEmpty())continue;const z=bx.getSize(v),ctr=bx.getCenter(K.V());
    bend.push({c,grp,wide:Math.max(z.x,z.z)>14,c0:K.V(ctr.x,0,ctr.z),p0:c.position.clone(),q0:c.quaternion.clone(),sy:c.scale.y,vis:c.visible})}}
  const sq=Math.max(.02,1-smooth01((H-R*.2)/(R*.5-R*.2))),Q=new T.Quaternion(),I=new T.Quaternion(),ax=K.V(),hz=K.V(),cn=K.V(),rel=K.V();
  for(const e of bend){const {c}=e;if(e.wide){if(H>R*.3)c.visible=false;c.scale.y=e.sy*Math.max(.05,sq);c.updateMatrix();continue}
   const d=Math.hypot(e.c0.x,e.c0.z),th=Math.min(1.5,d/R);hz.set(e.c0.x,0,e.c0.z);if(d>1e-4)hz.multiplyScalar(1/d);ax.set(hz.z,0,-hz.x);
   Q.setFromAxisAngle(ax,th);Q.slerpQuaternions(I,Q,b);cn.set(0,-R,0).addScaledVector(K.V(0,1,0),R*Math.cos(th)).addScaledVector(hz,R*Math.sin(th));cn.lerpVectors(e.c0,cn,b).sub(e.grp.position);
   rel.copy(e.p0).sub(K.V(e.c0.x,-e.grp.position.y,e.c0.z)).applyQuaternion(Q);c.position.copy(cn).add(rel);c.quaternion.copy(Q).multiply(e.q0);c.scale.y=e.sy*sq;c.updateMatrix()}};
 let farHid=0;const bigs=[];const bg0=s.scene.background?s.scene.background.clone():new T.Color(0x111111),bg1=new T.Color(0x04050c);const D=30+3*R;s.cam.far=D+4*R;s.cam.near=.1;
 K.add(K.group(),(e)=>{const u=ease(clamp01(e.t/dur)),H=H0*Math.pow(H1/H0,u),w=(H-H0)/(H1-H0);const c=c0.clone().lerp(Pc.clone().add(up.clone().multiplyScalar(R*(o.lift??.05))),w);
  s.camBase.copy(c).addScaledVector(dir,D);s.cam.left=-H*asp;s.cam.right=H*asp;s.cam.top=H;s.cam.bottom=-H;s.cam.updateProjectionMatrix();s.unit=2*H/(s.smooth?Math.ceil(s.H/Math.max(1,Math.round(s.H/180))):s.R.domElement.height||180);
  if(s.scene.background&&s.scene.background.isColor)s.scene.background.copy(bg0).lerp(bg1,clamp01(w*4));P.root.visible=H>Math.min(H0*1.4,R*.55);if(!farHid&&H>H0*1.4){farHid=1;s.world.children.forEach(c=>{const b=new T.Box3().setFromObject(c),z=b.getSize(K.V());if(z.x>30||z.z>30){c.visible=false;bigs.push(c)}})}
  // the climb out through the sky: a veil of cloud-white haze swells over the view as the stage gives way to the globe,
  // so the hand-over never pops; it peaks exactly at the switch and thins away as the planet comes clear
  // the stage does not linger as a little block on the globe (the owner 12-12): as the planet comes in, every building,
  // tree and rock of the stage settles flat into the surface (world squashed to nothing) and is gone before the veil clears
  {const x=Math.log(H/(R*.3))/.42,op=Math.min(VEILMAX,o.veil??.9)*Math.exp(-x*x/2);veil.visible=op>.01;veil.material.opacity=op;veil.position.copy(s.camBase).addScaledVector(dir,-2);veil.quaternion.copy(s.cam.quaternion);veil.scale.set(H*asp*2.2,H*2.2,1)}P.stars.visible=H>R*.25;const showStage=H<R*.6;s.world.visible=s.decals.visible=showStage;bendStage(H);if(P.clouds)P.clouds.visible=!showStage;pre.forEach(c=>{if(c!==P.root&&c!==P.stars&&!c.userData.inSpace)c.visible=showStage});s.scene.children.forEach(c=>{if(c.userData.amb&&!c.userData.inSpace)c.visible=showStage});if(!showStage)s.fxRoot.children.forEach(c=>{if(c!==P.root&&c!==P.stars&&c!==veil&&!c.userData.inSpace&&c.visible&&!pre.includes(c))c.visible=false});['a','b'].forEach(k=>{if(s.f[k].o)s.f[k].o.visible=H<R*.35&&!s.f[k].flags.hidden});
  if(o.face&&P.faceAx.lengthSq()>.5){P.faceQ.setFromAxisAngle(P.faceAx,P.faceTh*smooth01((H-R*.25)/(R*1.1)));P.root.quaternion.copy(P.faceQ)}
  if(o.tick)o.tick(u,e.t,H);return e.t<dur});
 // a blast at the stage spot: a dome of light swelling over the surface, then a pressure band racing round the globe
 P.blast=(r=R*.4,col=0xffc878,life=3)=>{const g=K.group();g.position.set(0,0,0);const d=new T.Mesh(new T.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI/2),K.BM(col,.85));const core=new T.Mesh(new T.SphereGeometry(.6,20,10,0,Math.PI*2,0,Math.PI/2),K.BM(0xfff4dc,.9));g.add(d,core);d.castShadow=core.castShadow=false;
  K.add(g,(e)=>{const k=e.t/life,sc=r*easeOut(Math.min(1,k*1.6));g.scale.setScalar(Math.max(.01,sc));d.material.opacity=.85*(k<.15?k/.15:Math.max(0,1-(k-.15)/.85));core.material.opacity=d.material.opacity;return k<1})};
 P.wave=(col=0xfff0d0,life=3.2,op=.6)=>{const band=new T.Mesh(new T.SphereGeometry(R*1.01,64,2,0,Math.PI*2,0,.05),K.BM(col,op));band.material.side=T.DoubleSide;band.material.depthWrite=false;band.castShadow=false;P.root.add(band);
  K.add(K.group(),(e)=>{const k=e.t/life,th=k*Math.PI*.95;band.geometry.dispose();band.geometry=new T.SphereGeometry(R*1.01,64,2,0,Math.PI*2,Math.max(0,th-.06),.08);band.material.opacity=op*(1-k);if(k>=1)P.root.remove(band);return k<1})};
 // split the planet in two along the view's vertical: a glowing crack, then the halves drift apart with molten faces
 // P.split: the planet is cut along the plane square to the screen's right. The two halves are the SAME planet (copies
 // of its own surface and clouds, each clipped at the cut), so it reads as one world coming apart: first a glowing seam
 // along the cut, then the gap opens and the molten cut faces (crust, mantle, core) show as the halves drift apart
 P.split=(life=4,nrm=null)=>{const s2=ST();if(s2.R)s2.R.localClippingEnabled=true;const right=nrm?nrm.clone().normalize():new T.Vector3().crossVectors(up,dir).normalize();
  // the halves open about the cut's own line as seen from the camera (screen-up for the default vertical cut)
  const hinge=nrm?new T.Vector3().crossVectors(dir,right).normalize():up;
  P.root.updateMatrixWorld(true);const qi=P.root.getWorldQuaternion(new T.Quaternion()).invert(),rL=right.clone().applyQuaternion(qi);
  const halves=[];P.body.visible=false;if(P.clouds)P.clouds.visible=false;P.root.children.forEach(c=>{if(c.material&&c.material.side===T.BackSide)c.visible=false});const upL=hinge.clone().applyQuaternion(qi);
  for(const sd of [-1,1]){const h=new T.Group();P.root.add(h);const plane=new T.Plane(right.clone().multiplyScalar(sd),0);
   const bm=P.body.material.clone();bm.clippingPlanes=[plane];bm.clipShadows=true;const b=new T.Mesh(P.body.geometry,bm);b.position.copy(P.body.position);b.quaternion.copy(P.body.quaternion);h.add(b);
   if(P.clouds){const cm=P.clouds.material.clone();cm.clippingPlanes=[plane];const c=new T.InstancedMesh(P.clouds.geometry,cm,P.clouds.count);c.instanceMatrix.copy(P.clouds.instanceMatrix);c.castShadow=false;h.add(c)}
   // the cut face: layered rock and fire, facing into the gap
   const face=new T.Group();[[.995,0x4a3426],[.93,0xb83a18],[.72,0xe8642a],[.45,0xff9a3a],[.22,0xffd27a]].forEach(([k,c],i)=>{const d=new T.Mesh(new T.CircleGeometry(R*k,48),K.BM(c));d.position.z=.002*R*i;d.material.side=T.DoubleSide;face.add(d)});
   face.quaternion.setFromUnitVectors(K.V(0,0,1),rL.clone().multiplyScalar(-sd));h.add(face);
   // each half also turns a little toward the camera as it drifts, like a book opening, so the cut faces can be seen
   const th=(right.clone().multiplyScalar(-sd).applyAxisAngle(hinge,.1).dot(dir)>0?1:-1);halves.push({h,sd,plane,face,th})}
  // the seam: a thin bright line round the planet where the cut went in, glowing hot, before the halves move
  const seam=new T.Mesh(new T.TorusGeometry(R*1.004,R*.012,6,96),K.BM(0xffe6c0,.95));seam.quaternion.setFromUnitVectors(K.V(0,0,1),rL);P.root.add(seam);
  const glow=new T.Mesh(new T.TorusGeometry(R*1.01,R*.04,6,96),K.BM(0xff8a3a,.45));glow.material.depthWrite=false;glow.quaternion.copy(seam.quaternion);P.root.add(glow);
  const wp=K.V();
  K.add(K.group(),(e,dt)=>{const t=e.t,k0=clamp01(t/.7),k=clamp01((t-.55)/life);const dd=R*(.004*k0+.6*easeOut(k))+Math.max(0,t-.55-life)*R*.01;
   seam.material.opacity=.95*(1-clamp01((t-.5)/.4));seam.visible=seam.material.opacity>.01;glow.material.opacity=.45*(t<.5?k0:1-clamp01((t-.5)/1.2));glow.visible=glow.material.opacity>.01;
   P.root.updateMatrixWorld(true);const ang=.55*easeOut(k);halves.forEach(({h,sd,plane,th})=>{h.position.copy(rL).multiplyScalar(sd*dd);h.quaternion.setFromAxisAngle(upL,th*ang);h.updateMatrixWorld(true);h.getWorldPosition(wp);plane.normal.copy(right).multiplyScalar(sd).applyAxisAngle(hinge,th*ang);plane.constant=-plane.normal.dot(wp)});return true});
  for(let i=0;i<40;i++){const c=K.box(1,1,1,i%3?0x6a5a4a:0xe8642a);const s2=R*(.02+Math.random()*.05);c.scale.setScalar(s2);c.position.copy(Pc).add(K.V((Math.random()-.5)*R*.2,(Math.random()-.5)*R*1.6,(Math.random()-.5)*R*.2));const v=right.clone().multiplyScalar((Math.random()-.5)*R*.5).add(K.V((Math.random()-.5),(Math.random()-.5),(Math.random()-.5)).multiplyScalar(R*.25));
   K.add(c,(e,dt)=>{c.position.addScaledVector(v,(dt||.016)*(e.t<1?1:.3));c.rotation.x+=(dt||.016)*.6;return true})}};
 return P}
S3.fin={fly,arc,line,chunks,crater,cracks,wall,wreck,bloom,space};
// the camera eases back (z>1) so a giant blow fits in frame; the ground line stays near the bottom of the view.
// up = how much of the extra height goes above the stage (0..1)
function camZoom(K,t0,z,d=.6,up=.62){K.at(t0,()=>{const s=ST(),c=s.cam;const L=c.left,R=c.right,Tp=c.top,B=c.bottom,hh0=(Tp-B)/2,cy0=(Tp+B)/2,cx0=(L+R)/2,asp=(R-L)/(Tp-B),u0=s.unit;
 K.add(K.group(),(e)=>{if(s.space)return false;const k=ease(clamp01(e.t/d)),zz=1+(z-1)*k,hh=hh0*zz,cy=cy0+(hh-hh0)*(up*2-1);c.left=cx0-hh*asp;c.right=cx0+hh*asp;c.top=cy+hh;c.bottom=cy-hh;c.updateProjectionMatrix();s.unit=u0*zz;return k<1})})}
S3.fin.camZoom=camZoom;

// ================= the finishers =================
const fwd=(K,me)=>K.V(0,0,K.toward(me));
// the finisher's own set dressing (placed at mount by S3.finSet; built on the spot if the stage was mounted without it)
const propOf=(K,me,foe,fig)=>me.finProp||(SET[fig]?(me.finProp=SET[fig](K,me,foe)):null);
// a body thrown along a path of key points (Catmull-Rom through them), its own tumble, calling hit(k) on the way
function toss(K,f,t0,d,pts,o={}){const T=K.T;let C=null;fly(K,f,t0,d,k=>{if(!C)C=new T.CatmullRomCurve3(pts());return C.getPoint(k)},o)}
// ---------- a planet-scale explosion seen from space, where the blast really hit (no splitting the planet) ----------
// n = unit normal of the spot on the globe. Layered domes of light swell over the surface (white core, gold, orange),
// a pressure ring races outward, debris specks fly off, then a scorched, glowing scar stays on the planet.
function planetBoom(K,P,n,o={}){const T=K.T,R=P.R,life=o.life||3.4,r=o.r||R*.55;const q=new T.Quaternion().setFromUnitVectors(K.V(0,1,0),n);
 const g=K.group();g.position.copy(n).multiplyScalar(R*.995);g.quaternion.copy(q);P.root.add(g);
 const cols=o.cols||[0xfff8e8,0xffd870,0xff9a3a,0xff5a2a],OPS=[.95,.55,.32,.2],RS=[.42,.66,.86,1];const domes=cols.map((c,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(1,3),K.BM(c,OPS[i]));m.castShadow=false;m.material.depthWrite=false;m.material.blending=T.AdditiveBlending;g.add(m);return m});
 const t0=o.t0||0;K.add(K.group(),(e)=>{const k=(e.t+t0)/life;domes.forEach((m,i)=>{const kk=clamp01(k*1.8-i*.06);m.scale.setScalar(Math.max(.01,r*RS[i]*easeOut(kk)*(1+.05*Math.sin(e.t*9+i))));
   m.material.opacity=OPS[i]*(k<.1?k/.1:Math.max(0,1-(k-.4)/.55))});return k<1});
 // the shock ring running over the globe
 const band=new T.Mesh(new T.TorusGeometry(1,.012,4,64),K.BM(0xfff0d0,.7));band.rotation.x=Math.PI/2;band.castShadow=false;g.add(band);
 K.add(K.group(),(e)=>{const k=e.t/(life*1.1),ang=Math.min(Math.PI*.6,k*1.4);band.scale.setScalar(Math.max(.01,R*Math.sin(ang)));band.position.y=-R*(1-Math.cos(ang));band.material.opacity=.7*(1-k);return k<1});
 // debris thrown up off the surface, falling back
 for(let i=0;i<60;i++){const c=K.box(1,1,1,i%3?0x6a5a4a:0xffb060);c.castShadow=false;const s=R*(.006+Math.random()*.012);c.scale.setScalar(s);const a=Math.random()*6.28,sp=R*(.25+Math.random()*.5);
  const v=K.V(Math.cos(a)*sp*.5,sp,Math.sin(a)*sp*.5);c.position.set(0,0,0);g.add(c);K.add(K.group(),(e,dt)=>{dt=dt||.016;v.y-=R*.35*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*3;if(c.position.y<0){g.remove(c);return false}return e.t<6})}
 // the scar that stays: dark scorched ground with molten glow cooling at its heart
 // the scar: the scorched crater spreads out under the fireball while it burns and is fully formed as the fireball
 // fades (the owner 12-11: it forms as the explosion finishes, it doesn't pop in after); molten glow cooling at its heart
 {const SC=(o.scar||.3),sc=new T.Mesh(new T.SphereGeometry(R*1.003,32,6,0,Math.PI*2,0,.001),K.BM(0x2a1a12,.92)),mo=new T.Mesh(new T.SphereGeometry(R*1.005,24,4,0,Math.PI*2,0,.001),K.BM(0xff7a2a,.85));
  [sc,mo].forEach(m=>{m.quaternion.copy(q);m.castShadow=false;m.visible=false;P.root.add(m)});const c0=new T.Color(0xff8a2a),c1=new T.Color(0x8a2a14);let last=-1;
  K.add(K.group(),(e)=>{const k=(e.t+t0)/life,g2=easeOut(clamp01((k-.22)/.6));if(g2>0){sc.visible=mo.visible=true;const st=Math.round(g2*40);if(st!==last){last=st;const a=Math.max(.001,SC*st/40);sc.geometry.dispose();sc.geometry=new T.SphereGeometry(R*1.003,32,6,0,Math.PI*2,0,a);mo.geometry.dispose();mo.geometry=new T.SphereGeometry(R*1.005,24,4,0,Math.PI*2,0,a*.45)}}
   const tc=Math.max(0,k-.82)*life;mo.material.color.copy(c0).lerp(c1,clamp01(tc/6));mo.material.opacity=.85-.3*clamp01(tc/6);return true})}
 return g}
// the stage spot's normal on the globe for a point near the stage (the stage sits on top of the planet)
const spotN=(K,P,p)=>p.clone().sub(P.Pc).normalize();
// a stage-scale ki beam that can outgrow the stage: the camera's zoom (H) keeps it readable from space
function kiBeam(K,from,dir,o){const {beam}=S3.fx;const bm=beam(K,o.r,o.col,o.core);bm.position.copy(from);bm.lookAt(from.clone().add(dir));bm.userData.L=0;return bm}
// Goku: a full-power Kamehameha (Frieza on Namek). He draws his cupped hands back to his hip as a ball of ki swells
// to the size of his body, the ground cracking round him; then a beam as wide as a man is tall roars out, swallows
// Frieza and carries him across the plain to the horizon, ploughing a burnt trench under it, and where it ends a
// huge dome of an explosion swells up. From space, the explosion blossoms over that side of the planet and leaves
// a glowing scar.
FIN.goku=(K,me,foe)=>{const f=fwd(K,me),s=ST();const {kiBall}=S3.fx;const sd=me.home.x>=0?1:-1;const R0=rocks();
 K.pose(me,{twist:sd*.95,lLz:-.35,lRz:.35,crouch:.2,aR:.5,aRz:-.2,aRf:-1.3,aL:.35,aLz:1.15,aLf:-.7,lean:-.05},1.7);me.flags.hold=K.now()+6;
 K.lamp&&K.lamp(0x4aa0ff,(e)=>e.t<4.2&&[e.t<1.7?K.chest(me):K.chest(me).addScaledVector(f,6),e.t<1.7?e.t*.6:e.t<3.6?1.2:Math.max(0,1.2-(e.t-3.6)*2)],5);
 const orb=kiBall(K,.1,0x2f86ff,0xe8f6ff);K.add(orb,(e)=>{orb.position.lerpVectors(K.hand(me,'aL'),K.hand(me,'aR'),.5);orb.scale.setScalar(1+clamp01(e.t/1.7)*7*(1+Math.sin(e.t*30)*.05));return e.t<1.75});
 // his power cracks the ground and lifts pebbles round him while he charges
 K.at(.6,()=>{cracks(K,me.pos,6,1.6);K.impact(.03,1)});K.add(K.group(),(e)=>{if(Math.random()<.35){const p=me.pos.clone().add(K.V((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4));const m=K.box(.08,.06,.08,R0[0]);m.position.copy(p).setY(.04);K.add(m,(e2)=>{m.position.y+=.012;m.rotation.y+=.1;return e2.t<.9})}return e.t<1.7});
 const far=foe.pos.clone().addScaledVector(f,22).setY(0);let bm,from;const TRN=[];
 K.at(1.7,()=>{K.pose(me,{twist:0,lLz:-.35,lRz:.35,aL:-1.3,aR:-1.3,aLf:-.15,aRf:-.15,aLz:.42,aRz:-.42,crouch:.25,lean:.14},2.2);
  from=K.chest(me).addScaledVector(f,.7).add(K.V(0,-.15,0));const dir=far.clone().setY(from.y*.6).sub(from).normalize();bm=kiBeam(K,from,dir,{r:.85,col:0x2f86ff,core:0xf2faff});const L1=from.distanceTo(far);let hit=0,lastQ=0;
  K.add(bm,(e)=>{const L=Math.min(L1,e.t*26);bm.setLen(L);const fade=e.t<2.0?1:Math.max(.01,1-(e.t-2.0)/.45);bm.setR(fade*(1+Math.sin(e.t*38)*.05));
   const dFoe=from.distanceTo(foe.pos);if(!hit&&L>=dFoe-.5){hit=1;K.impact(.2,3.2);fly(K,foe,0,(L1-dFoe)/26,k=>from.clone().addScaledVector(dir,dFoe+(L1-dFoe)*k-.6).setY(1.2),{spin:-3})}
   // the trench burnt under the beam as its head passes, rock thrown off both sides
   while(lastQ<L-1){lastQ+=1;const q=from.clone().addScaledVector(dir,lastQ).setY(.025);if(lastQ>1.2){const m=K.box(1.7,.02,1.05,0x1a1a26);TRN.push(m);m.position.copy(q);m.lookAt(q.clone().add(dir).setY(q.y));m.castShadow=false;K.decal?K.decal(m):K.add(m,()=>true);
     if(lastQ%2<1)chunks(K,q.clone().add(K.V(dir.z*1.1,0,-dir.x*1.1)),1,R0,3,.22);else chunks(K,q.clone().add(K.V(-dir.z*1.1,0,dir.x*1.1)),1,R0,3,.22)}}
   if(L>=L1&&!e.boom){e.boom=1;K.impact(.25,4);[[6,0xfff6e0,2.4],[4.5,0xffd870,2.8],[3,0xff9a3a,3.2]].forEach(([r,c,l])=>bloom(K,far.clone().setY(1.5),r,c,l,.75));crater(K,far,3.2,0x2a2018,R0,1,1.8);cracks(K,far,12,7);chunks(K,far,26,R0,9,.4);
    for(let i=0;i<8;i++)K.at(i*.1,()=>K.dust(far.clone().add(K.V((Math.random()-.5)*7,0,(Math.random()-.5)*7)),4,.5,0xb0a090,1.6))}
   return e.t<2.45})});
 // the explosion is already swelling over the land as the view lifts off (it went off the moment the beam hit), so from
 // space it is there from the first frame and the trench under it is swallowed by it
 // the planet turns the stage toward the viewer, so the blast lands off the stage spot in the same screen
 // direction the Kamehameha was fired (the owner 12-13)
 K.at(3.0,()=>{const P=space(K,{planet:s.cfg.ground==='namek'?'namek':'earth',dur:2.6,R:60,face:me.pos.clone().setY(0)});TRN.forEach(m=>m.visible=false);K.at(1.0,()=>planetBoom(K,P,spotN(K,P,far),{r:P.R*.85,life:4.6,scar:.4,t0:.7}))});
 return 4.6};
// Vegeta: Final Flash (against Cell). Arms flung wide, a gold ball of ki in each palm; he brings the heels of his
// hands together and the beam erupts, aimed up over the enemy so it takes them off their feet and carries them up
// the sky. It never stops: as the camera pulls out to space the same beam keeps pouring from the stage spot, out
// through the atmosphere and on into space with the enemy at its head, a flare where it bursts off the planet.
FIN.vegeta=(K,me,foe)=>{const f=fwd(K,me),s=ST();const {kiBall}=S3.fx;const R0=rocks();me.flags.hold=K.now()+9;
 K.pose(me,{aL:-1.4,aR:-1.4,aLz:1.4,aRz:-1.4,aLf:0,aRf:0,lLz:-.4,lRz:.4,crouch:.15,lean:-.1},1.4);
 const balls=['aL','aR'].map(h=>{const b=kiBall(K,.06,0xffe24a,0xffffff);K.add(b,(e)=>{b.position.copy(K.hand(me,h));b.scale.setScalar(1+Math.min(1,e.t/1.4)*4);return e.t<1.45});return b});
 K.lamp&&K.lamp(0xffe24a,(e)=>e.t<8&&[K.chest(me),e.t<1.4?e.t*.6:1.1],5);
 K.at(.7,()=>{cracks(K,me.pos,7,1.8);K.impact(.04,1.2)});
 K.at(1.4,()=>{K.pose(me,{aL:-1.85,aR:-1.85,aLz:.35,aRz:-.35,aLf:-.1,aRf:-.1,lLz:-.4,lRz:.4,crouch:.2,lean:.05,look:-.25},6);
  const from=K.chest(me).addScaledVector(f,.6).add(K.V(0,.25,0));const dir=f.clone().add(K.V(0,.42,0)).normalize();const bm=kiBeam(K,from,dir,{r:.7,col:0xffd83a,core:0xfffbe8});let hit=0,L=0;
   // the beam lives on the scene itself (not the stage's effects), so it stays on screen when the view goes out to
   // space; its head is held just inside the top of the pulling-back view, so the push never leaves the frame
   s.scene.add(bm);let C=null,s0=1;
   K.add(K.group(),(e,dt)=>{dt=dt||.016;const H=(s.cam.top-s.cam.bottom)/2;L=Math.min(L+dt*(28+e.t*e.t*60),Math.max(10,H*(.5+.12*Math.max(0,e.t-4.2))));bm.setLen(L);const rk=Math.max(1,H*.05/.7);const fade=e.t<7.2?1:Math.max(.01,1-(e.t-7.2)/1.2);bm.setR(rk*fade*(1+Math.sin(e.t*34)*.05));
    const dFoe=from.distanceTo(K.chest(foe));if(!hit&&L>=dFoe){hit=1;K.impact(.22,3.4);foe.flags.gone=1;foe.flags.fin=1;}
    const head=from.clone().addScaledVector(dir,Math.max(dFoe,L-.6*rk));
    if(hit&&!C){foe.pos.copy(head).sub(K.V(0,(foe.h||1.8)*.6,0));foe.o.position.copy(foe.pos);foe.o.rotation.x-=dt*4;
     // as the view pulls out, a stand-in of the enemy takes over at the beam head (same pose, same spin) and keeps his
     // true size, so he shrinks on screen the further out the beam carries him (the owner 12-11)
     if(H>4){foe.flags.hidden=1;foe.o.visible=false;s0=foe.o.scale.x;C=safeClone(foe.o);s.scene.add(C)}}
    if(C){const sc=s0;C.scale.setScalar(sc);C.position.copy(head).addScaledVector(dir,1.05*rk).sub(K.V(0,(foe.h||1.8)*.5*sc,0));C.rotation.x-=dt*3;C.visible=fade>.3}
    if(e.t>=8.4){bm.parent&&bm.parent.remove(bm);if(C&&C.parent)C.parent.remove(C);return false}return true})});
 // the ground under him and in front tears up as the beam leaves
 K.at(1.45,()=>{K.impact(.18,3);// the recoil of the beam drives him into the ground: a crater opens under his feet and the ground round him splits
  crater(K,me.pos.clone().setY(0),1.5,0x2a2418,R0,1,.6);cracks(K,me.pos,9,2.6);K.at(.5,()=>{const p0=me.pos.clone();K.add(K.group(),(e)=>{for(let i=0;i<2;i++)if(Math.random()<.5){const a=Math.random()*6.28,q=p0.clone().add(K.V(Math.cos(a)*1.7,0,Math.sin(a)*1.7));if(onGround(K,q))K.dust(q,1,.2,0x9a9080,.8)}return e.t<5})});
  crater(K,me.pos.clone().addScaledVector(f,1.6),1.1,0x2a2418,R0,1,.4);chunks(K,me.pos.clone().addScaledVector(f,1.5),14,R0,6,.3,f)});
 K.at(2.4,()=>{const P=space(K,{planet:s.cfg.ground==='namek'?'namek':'earth',dur:3.2,R:60,veil:.45,lift:.8});
  // where the beam bursts out of the atmosphere: a flare on the limb, then a ring of shock round the exit point
  // the flare sits where the beam's own line leaves the atmosphere, along the way it was fired (not straight over
  // the stage), so it lines up with the beam still pouring out of the spot (the owner 12-13)
  K.at(1.6,()=>{const T=K.T,o0=K.chest(me).addScaledVector(f,.6).add(K.V(0,.25,0)),bd=f.clone().add(K.V(0,.42,0)).normalize(),oc=o0.clone().sub(P.Pc),Rr=P.R*1.06,bq=oc.dot(bd),tq=-bq+Math.sqrt(Math.max(0,bq*bq-oc.lengthSq()+Rr*Rr)),ex=o0.clone().addScaledVector(bd,tq),n=ex.clone().sub(P.Pc).normalize();
   const fl=K.glow(1,0xfff0a0,.8);fl.castShadow=false;fl.position.copy(ex);K.add(fl,(e)=>{fl.scale.setScalar(P.R*(.05+.1*easeOut(clamp01(e.t/1.2))));fl.material.opacity=.8*(1-clamp01((e.t-1.5)/2));return e.t<3.5});
   const rg=new T.Mesh(new T.TorusGeometry(1,.02,4,48),K.BM(0xfff0c0,.6));rg.castShadow=false;rg.position.copy(fl.position);rg.quaternion.setFromUnitVectors(K.V(0,0,1),n);K.add(rg,(e)=>{rg.scale.setScalar(P.R*(.05+e.t*.25));rg.material.opacity=.6*(1-e.t/2.4);return e.t<2.4})})});
 return 8.6};
// a standing structure hit by a blast wave is torn apart, not carried off whole: every big block of it breaks into a
// grid of chunks in its own colour (the face nearest the blast goes first), every small part (windows, signs, wheels)
// is ripped off on its own; all of it is thrown down the line, tumbling, falling as it goes, and only leaves the scene
// once it is far out of the frame (the owner 12-11: nothing just vanishes, no ghost of it left standing)
// a blast front running out over the stage from C at 'speed' (units/s) out to radius R: every standing world object it
// reaches is torn apart and thrown outward (instanced bits - windows, lamps, crates - inside it go too), so nothing on
// the map is left whole once the blast has passed over it (the owner 12-11: the city mustn't show intact in the zoom-out)
function blastWorld(K,C,R,speed){const s=ST(),T=K.T,box=new T.Box3(),c=K.V(),sz=K.V();C=C.clone().setY(0);
 for(const o of [...s.world.children]){if(!o.visible)continue;if(o.isInstancedMesh){const M=new T.Matrix4(),P=K.V(),Q=new T.Quaternion(),S=K.V();for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(P,Q,S);if((S.y<.05&&S.x>.3)||(S.x===0&&S.y===0))continue;const dd=Math.hypot(P.x-C.x,P.z-C.z);if(dd>R)continue;const P2=P.clone(),Q2=Q.clone();K.at(dd/speed,()=>{M.compose(P2,Q2,K.V(0,0,0));o.setMatrixAt(i,M);o.instanceMatrix.needsUpdate=true})}continue}
  box.setFromObject(o);if(box.isEmpty())continue;box.getCenter(c);box.getSize(sz);if(((sz.x>9||sz.z>9)&&sz.y<3)||sz.x>30||sz.z>30||box.max.y<.1)continue;const dd=Math.max(0,Math.hypot(c.x-C.x,c.z-C.z)-Math.max(sz.x,sz.z)*.4);if(dd>R)continue;
  const cc=c.clone(),dir=cc.clone().sub(C).setY(0).normalize();K.at(dd/speed,()=>{K.dust(cc.clone().setY(.3),4,.5,0x8a867e,1.2);tearApart(K,o,dir,C)})}}
// PERF-1214 (the owner: fights must run smoothly): a building torn apart used to become hundreds of separate block meshes,
// one draw call each - Boros's finisher peaked at ~3,700 draw calls. Box-shaped pieces now fly as instances of one
// shared debris mesh per stage (one draw call for all of them, each keeping its own colour, size and tumble).
function debris(K){const s=ST(),T=K.T;if(s.debris&&s.debris.im.parent)return s.debris;
 const N=4000,im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshToonMaterial({color:0xffffff,gradientMap:s.grad}),N);im.instanceColor=new T.InstancedBufferAttribute(new Float32Array(N*3),3);im.count=0;im.castShadow=true;im.receiveShadow=false;im.frustumCulled=false;
 const L=[],M=new T.Matrix4(),E=new T.Euler(),Q=new T.Quaternion(),col=new T.Color();
 const D={im,add(p,q,sc,c,go,big){if(L.length>=N)return null;const it={p:p.clone(),r:new T.Euler().setFromQuaternion(q),sc:sc.clone(),c,go:K.now()+go,v:null,w:null,big,age:0};L.push(it);return it}};
 K.add(im,(e,dt)=>{dt=Math.min(dt||.016,.05);const now=K.now();for(let i=L.length-1;i>=0;i--){const it=L[i];if(now>=it.go){if(!it.v){it.v=it.f.clone().multiplyScalar((it.big?12:16)+Math.random()*10).add(K.V((Math.random()-.5)*4,2+Math.random()*5,(Math.random()-.5)*4));it.w=K.V((Math.random()-.5)*6,(Math.random()-.5)*3,(Math.random()-.5)*6)}
    it.age+=dt;it.v.y-=7*dt;it.p.addScaledVector(it.v,dt);it.r.x+=it.w.x*dt;it.r.y+=it.w.y*dt;it.r.z+=it.w.z*dt;if(it.age>7||it.p.y<-40){L[i]=L[L.length-1];L.pop()}}}
  for(let i=0;i<L.length;i++){const it=L[i];Q.setFromEuler(it.r);M.compose(it.p,Q,it.sc);im.setMatrixAt(i,M);col.setHex(it.c);im.setColorAt(i,col)}im.count=L.length;im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true;return true});
 s.debris=D;return D}
function tearApart(K,o,f,A){const T=K.T;o.updateMatrixWorld(true);const ms=[];o.traverse(m=>{if(m.isMesh&&m.visible&&!m.isInstancedMesh)ms.push(m)});o.visible=false;const D=debris(K);
 const bb=new T.Box3(),c=K.V(),sz=K.V();const fling=(m,p,big)=>{const al=p.clone().sub(A).dot(f);const v=f.clone().multiplyScalar((big?12:16)+Math.random()*10).add(K.V((Math.random()-.5)*4,2+Math.random()*5,(Math.random()-.5)*4)),w=K.V((Math.random()-.5)*6,(Math.random()-.5)*3,(Math.random()-.5)*6);
  K.add(m,(e,dt)=>{dt=Math.min(dt||.016,.05);v.y-=7*dt;m.position.addScaledVector(v,dt);m.rotation.x+=w.x*dt;m.rotation.y+=w.y*dt;m.rotation.z+=w.z*dt;return e.t<7&&m.position.y>-40})};
 const Q0=new T.Quaternion(),P=K.V(),S=K.V(),Qw=new T.Quaternion();
 let n=0;for(const m of ms){bb.setFromObject(m);bb.getCenter(c);bb.getSize(sz);const col=m.material&&m.material.color?m.material.color.getHex():0x8a867e;
  if(sz.x*sz.y*sz.z>1.5&&n<260){const nx=Math.max(1,Math.min(4,Math.round(sz.x/1.3))),ny=Math.max(1,Math.min(6,Math.round(sz.y/1.3))),nz=Math.max(1,Math.min(4,Math.round(sz.z/1.3)));
   for(let ix=0;ix<nx;ix++)for(let iy=0;iy<ny;iy++)for(let iz=0;iz<nz;iz++){const px=sz.x/nx,py=sz.y/ny,pz=sz.z/nz;const bp=K.V(bb.min.x+px*(ix+.5),bb.min.y+py*(iy+.5),bb.min.z+pz*(iz+.5));
    const al=bp.clone().sub(A).dot(f)-c.clone().sub(A).dot(f);n++;const it=D.add(bp,Q0,K.V(px*.96,py*.96,pz*.96),col,Math.max(0,al)/30+iy*.012,true);if(it)it.f=f.clone()}}
  else if(m.geometry&&m.geometry.type==='BoxGeometry'&&!Array.isArray(m.material)&&!(m.material&&m.material.transparent)&&!m.children.length){const g=m.geometry.parameters;m.matrixWorld.decompose(P,Qw,S);const it=D.add(P,Qw,K.V(g.width*S.x,g.height*S.y,g.depth*S.z),col,0,false);if(it)it.f=f.clone();else{const q=m.clone();q.matrixAutoUpdate=true;q.position.copy(P);q.quaternion.copy(Qw);q.scale.copy(S);K.s.fxRoot.add(q);fling(q,q.position,false)}}
  else{const q=m.clone();q.matrixAutoUpdate=true;m.getWorldPosition(q.position);m.getWorldQuaternion(q.quaternion);m.getWorldScale(q.scale);K.s.fxRoot.add(q);fling(q,q.position,false)}}}
// Saitama: Serious Series - Serious Punch, staged like the Genos spar (ep. 6): the punch itself lands, then a beat of
// stillness, then its wind pressure goes off down the line - the road behind the enemy is scoured to the bedrock in a
// widening fan, every ruin, car and lamp in the fan is torn loose and blown away (nearest first, the wave travelling
// out), and the enemy is carried up along it and through the cloud deck. The camera pulls back and up to show the
// whole swath of destruction and the clouds above blown open in a huge hole along the punch's line, clear blue sky
// pouring in where the overcast was.
// one merged mesh (vertex-coloured, one draw call) from a list of boxes {w,h,d,col,p:[x,y,z],r:[x,y,z]} and flat
// triangles {tri:[[x,y,z]x3],col}, all in the group's local frame
function mergedRubble(K,boxes,tris){const T=K.T,s=ST(),pos=[],nor=[],col=[],c=new T.Color(),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),N3=new T.Matrix3(),v=new T.Vector3();
 const bg=mergedRubble.bg||(mergedRubble.bg=new T.BoxGeometry(1,1,1).toNonIndexed()),bp=bg.attributes.position,bn=bg.attributes.normal;
 for(const b of boxes){E.set(...(b.r||[0,0,0]));Q.setFromEuler(E);M.compose(v.set(...b.p),Q,new T.Vector3(b.w,b.h,b.d));N3.getNormalMatrix(M);c.setHex(b.col);
  for(let i=0;i<bp.count;i++){const p=new T.Vector3(bp.getX(i),bp.getY(i),bp.getZ(i)).applyMatrix4(M),n=new T.Vector3(bn.getX(i),bn.getY(i),bn.getZ(i)).applyMatrix3(N3).normalize();pos.push(p.x,p.y,p.z);nor.push(n.x,n.y,n.z);col.push(c.r,c.g,c.b)}}
 for(const t of (tris||[])){c.setHex(t.col);for(const p of t.tri){pos.push(...p);nor.push(0,1,0);col.push(c.r,c.g,c.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const m=new T.Mesh(g,mergedRubble.mat&&mergedRubble.mat.userData.grad===s.grad?mergedRubble.mat:(mergedRubble.mat=Object.assign(new T.MeshToonMaterial({vertexColors:true,gradientMap:s.grad}),{userData:{grad:s.grad}})));m.castShadow=true;m.receiveShadow=false;return m}
// PERF-1214: bake a group of plain meshes into one vertex-coloured geometry in the group's own frame
function bakeGeo(K,g){const T=K.T;g.updateMatrixWorld(true);const inv=new T.Matrix4().copy(g.matrixWorld).invert(),pos=[],nor=[],col=[],c=new T.Color(),M=new T.Matrix4(),N3=new T.Matrix3(),v=new T.Vector3();
 g.traverse(m=>{if(!m.isMesh)return;const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry,p=geo.attributes.position,n=geo.attributes.normal;M.multiplyMatrices(inv,m.matrixWorld);N3.getNormalMatrix(M);c.copy(m.material.color);
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(N3).normalize();nor.push(v.x,v.y,v.z);col.push(c.r,c.g,c.b)}});
 const out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(pos,3));out.setAttribute('normal',new T.Float32BufferAttribute(nor,3));out.setAttribute('color',new T.Float32BufferAttribute(col,3));return out}
// PERF-1214: one shadow-casting vertex-coloured mesh in place of a static group of plain meshes
function bakedMesh(K,g){const s=ST();if(!bakedMesh.mat||bakedMesh.mat.userData.grad!==s.grad)bakedMesh.mat=Object.assign(new K.T.MeshToonMaterial({vertexColors:true,gradientMap:s.grad}),{userData:{grad:s.grad}});const m=new K.T.Mesh(bakeGeo(K,g),bakedMesh.mat);m.castShadow=true;m.receiveShadow=false;return m}
// PERF-1214: many small identical props (sprouts, flowers, leaves) drawn as one instanced mesh per prototype instead of
// one mesh per part; add(key,build,pos,rotY,grow) builds the prototype group once per key, grow(age) gives its scale
function propField(K,cap=256){const T=K.T,s=ST(),P=new Map(),M=new T.Matrix4(),S=K.V(),Y=K.V(0,1,0),root=K.group();const mat=new T.MeshToonMaterial({vertexColors:true,gradientMap:s.grad});
 const F={add(key,build,p,ry,grow){let e=P.get(key);if(!e){const im=new T.InstancedMesh(bakeGeo(K,build()),mat,cap);im.count=0;im.castShadow=false;im.receiveShadow=false;im.frustumCulled=false;root.add(im);e={im,L:[]};P.set(key,e)}
  if(e.L.length<cap)e.L.push({p:p.clone(),q:new T.Quaternion().setFromAxisAngle(Y,ry),t0:K.now(),grow})}};
 K.add(root,()=>{const now=K.now();for(const e of P.values()){const L=e.L;for(let i=0;i<L.length;i++){const it=L[i];S.setScalar(Math.max(.001,it.grow(now-it.t0)));M.compose(it.p,it.q,S);e.im.setMatrixAt(i,M)}e.im.count=L.length;e.im.instanceMatrix.needsUpdate=true}return true});return F}
// the Serious Punch's swath (the owner 12-13: "the ground is only halfway destroyed when saitama wins"): the wind pressure
// rips the street down the line to bedrock as ONE continuous gouge with no gaps or pits - widening fast from the fist,
// jagged broken edges, gouge streaks scored along the line, and the torn-up paving shoved up in heaped, broken lips
// along both sides, cracks running out past them. It opens segment by segment as the wave passes (dust and flying
// chunks at the front), the lips rising out of the ground as they are shoved up. It stays as scenery for good.
function punchSwath(K,A,f,t0,o={}){const s=ST(),SP=o.speed||26,SEG=.8,L=o.len||30,N=Math.ceil(L/SEG),W=al=>(o.w0||1.3)+Math.max(0,al)*(o.wk||.55),yaw=Math.atan2(f.x,f.z),sd=K.V(f.z,0,-f.x);
 const FL=o.floor||[0x2c2824,0x35302a,0x28241f],DEEP=0x1a1714,LIP=o.lip||[0x8a867e,0x6a665e,0x9a968c,0x7a756c,0x5e5a54],gy=o.y??.11,R=Math.random;
 const jit=[...Array(N+1)].map(()=>[.82+R()*.36,.82+R()*.36]);
 for(let i=0;i<N;i++){const a0=i*SEG,a1=a0+SEG;K.at(t0+a0/SP,()=>{const l0=W(a0)*jit[i][0],r0=W(a0)*jit[i][1],l1=W(a1)*jit[i+1][0],r1=W(a1)*jit[i+1][1];
   const P=(al,x,y=gy)=>[x,y,al];const tris=[{tri:[P(a0,-l0),P(a1,-l1),P(a0,r0)],col:FL[i%3]},{tri:[P(a0,r0),P(a1,-l1),P(a1,r1)],col:FL[i%3]}],bx=[];
   // a darker scoured core and long gouge streaks scored along the line
   const cw=Math.min(l0,r0)*.4;tris.push({tri:[P(a0,-cw,gy+.004),P(a1,-cw*1.05,gy+.004),P(a0,cw,gy+.004)],col:DEEP},{tri:[P(a0,cw,gy+.004),P(a1,-cw*1.05,gy+.004),P(a1,cw*1.05,gy+.004)],col:DEEP});
   for(let j=0;j<3;j++){const x=(R()-.5)*1.6*Math.min(l0,r0);bx.push({w:.05+R()*.06,h:.012,d:SEG*(.7+R()*.6),col:j%2?0x46403a:0x141210,p:[x,gy+.008,a0+SEG/2],r:[0,(R()-.5)*.08,0]})}
   // the heaped lips: a sloped bank of torn paving along each edge, broken slabs standing up out of it at odd angles,
   // and the odd boulder rolled out past it
   for(const sg of [-1,1]){const e0=sg<0?l0:r0,e1=sg<0?l1:r1,em=(e0+e1)/2,sl=Math.atan2(e1-e0,SEG)*sg;
    bx.push({w:.7+R()*.4,h:.14,d:SEG+.12,col:LIP[(i+(sg>0))%5],p:[sg*(em+.22),gy+.05,a0+SEG/2],r:[0,sl,-sg*.4]});
    const n=2+((i*7+(sg>0?3:0))%3);for(let j=0;j<n;j++){const h=.16+R()*.3,q=.14+R()*.2;bx.push({w:q*1.6,h,d:q,col:LIP[(i+j+2)%5],p:[sg*(em+.15+R()*.5),gy+h*.35,a0+R()*SEG],r:[(R()-.5)*.8,R()*3,sg*(.3+R()*.5)]})}
    if(R()<.45){const q=.2+R()*.2;bx.push({w:q,h:q*.8,d:q,col:LIP[(i+4)%5],p:[sg*(em+.8+R()*.7),q*.35,a0+R()*SEG],r:[R(),R()*3,R()]})}}
   const m=mergedRubble(K,bx,tris);m.rotation.y=yaw;m.position.copy(A).setY(0);m.scale.y=.05;m.userData.swath=1;m.matrixAutoUpdate=false;m.updateMatrix();K.world(m);
   K.add(K.group(),(e)=>{m.scale.y=Math.max(.05,easeOut(clamp01(e.t/.22)));m.updateMatrix();return e.t<.22});
   const mid=A.clone().addScaledVector(f,a0+SEG/2);if(i%2===0)K.dust(mid.clone().setY(.2),3,W(a0)*.5,0x8a867e,1.4);
   chunks(K,mid.clone().setY(.25),i<10?3:2,LIP,6,.24,f.clone().add(K.V(0,.7,0)),false);
   // cracks run out past the lips into the untouched ground on both sides
   if(i%4===1&&a0<16)for(const sg of [-1,1])cracks(K,mid.clone().addScaledVector(sd,sg*(W(a0)+.5)),3,1.4+a0*.08)})}}
// the Serious Punch's wind going off down the line from hit time d: the overcast deck high over the city, the pressure
// cone, the swath scoured to bedrock, everything standing in the fan (buildings, cars, lamps, paving, kerbs, fires and
// their smoke) torn loose and blown away nearest first, the camera pulling back over the whole swath, and the clouds
// above blown open along the punch's line with clear blue sky pouring in. A = where the wave starts; returns {CL,E}
// o.sky=false: no overcast and no clouds blown open (Mugetsu's cut under an open sky); o.zoom=false: no camera pull-back;
// o.w0/o.wk: the fan's width at the start and its spread; o.floor/o.lip: swath colours; o.wind: colour of the pressure cone
function seriousWave(K,A,f,d,o={}){const s=ST(),T=K.T,sd=K.V(f.z,0,-f.x),SP=26,w0=o.w0||1.3,wk=o.wk||.55,W=al=>w0+Math.max(0,al)*wk,sky=o.sky!==false;
  const CY=15,inFan=(p,pad=0)=>{const q=p.clone().sub(A);const al=q.dot(f),la=Math.abs(q.dot(sd));return al>-.6&&la<W(al)+.4+pad?al:-1};
  // the overcast: a deck of flattened cloud puffs high over the city, in place before the punch
  const N=sky?420:0,cm=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({color:0xe4e2ea}),N),ob=new T.Object3D(),CL=[];
  // keep only puffs that sit off the top of the view now and fill the top of the pulled-back view (screen-space test)
  const E=A.clone().addScaledVector(f,7).setY(CY+1);const fy=v=>(v-1.536)/3.4;const En=E.clone().project(s.cam);const Ef=K.V(En.x/3.4,fy(En.y),0);
  for(let tries=0;CL.length<N&&tries<20000;tries++){const p=A.clone().add(K.V((Math.random()-.5)*110,CY+Math.random()*2.2,(Math.random()-.5)*110));const n=p.clone().project(s.cam);if(n.y<1.08)continue;const yf=fy(n.y),xf=n.x/3.4;if(yf<.18||yf>1.15||Math.abs(xf)>1.15)continue;
   CL.push({p0:p.clone(),p,s:1.8+Math.random()*2.6,k:1,d:Math.hypot((xf-Ef.x)*1.8,yf-Ef.y)})}
  const cUpd=()=>{CL.forEach((c,i)=>{ob.position.copy(c.p);ob.scale.set(c.s*1.5*c.k,c.s*.42*c.k,c.s*1.2*c.k);ob.rotation.y=i;ob.updateMatrix();cm.setMatrixAt(i,ob.matrix)});cm.instanceMatrix.needsUpdate=true};cUpd();cm.castShadow=false;cm.frustumCulled=false;if(sky)K.add(cm,()=>true);
  // the punch's wind: streaks and a pressure cone racing down the line from his fist
  K.at(d+.02,()=>{const p=A.clone().setY(1);K.impact(o.hs??.18,3.2);const wc=o.wind??0xf4f0e8;K.ring(p,wc,1.4,.3,.7);if(S3.dk&&S3.dk.streaks)S3.dk.streaks(K,p,f,18,wc,3);
   const cone=new T.Mesh(new T.CylinderGeometry(1,.25,1,20,1,true),K.BM(wc,.32));cone.material.side=T.DoubleSide;cone.material.depthWrite=false;cone.castShadow=false;cone.quaternion.setFromUnitVectors(K.V(0,-1,0),f);
   K.add(cone,(e)=>{const k=easeOut(clamp01(e.t/.9)),L=1+k*30;cone.scale.set(1.2+L*.4,L,1.2+L*.4);cone.position.copy(p).addScaledVector(f,L/2);cone.material.opacity=.32*(1-k);return e.t<.9})});
  // the street is scoured to bedrock down the whole fan as the wave passes
  punchSwath(K,A,f,d+.05,{speed:SP,w0,wk,floor:o.floor,lip:o.lip});
  // everything standing in the fan is torn loose and blown down the line, nearest first; window batches lose theirs.
  // Flat pieces lying in the fan (paving slabs, kerbs, road markings, crossings) are ripped up and go with it too -
  // only the ground sheets themselves stay, under the scoured floor
  K.at(d+.08,()=>{const box=new T.Box3(),c=K.V(),sz=K.V();for(const o of [...s.world.children]){if(!o.visible||o.userData.swath)continue;if(o.isInstancedMesh){const M=new T.Matrix4(),P=K.V(),Q=new T.Quaternion(),S=K.V();for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.decompose(P,Q,S);if(S.x===0&&S.y===0)continue;
     // a long piece (a kerb, a tactile strip, a run of lane line) that crosses the fan is cut where it crosses: the parts
     // outside stay, the part inside goes with the wave
     if(Math.max(S.x,S.z)>4){const lx=S.x>=S.z,ax=K.V(lx?1:0,0,lx?0:1).applyQuaternion(Q),Lh=(lx?S.x:S.z)/2;let a0=null,a1=null,al=-1;for(let k=0;k<=80;k++){const u=-Lh+2*Lh*k/80,a=inFan(P.clone().addScaledVector(ax,u),.1);if(a>.3){if(a0===null)a0=u;a1=u;if(al<0||a<al)al=a}}
      if(a0===null)continue;const P2=P.clone(),Q2=Q.clone(),S2=S.clone(),idx=i,col=new T.Color();if(o.instanceColor)o.getColorAt(i,col);else col.setHex(0x888888);
      K.at(al/SP,()=>{const piece=(u0,u1)=>{const c=P2.clone().addScaledVector(ax,(u0+u1)/2),sc=S2.clone();if(lx)sc.x=u1-u0;else sc.z=u1-u0;return [c,sc]};
       const A1=a0-.15>-Lh?piece(-Lh,a0-.15):null,B1=a1+.15<Lh?piece(a1+.15,Lh):null;const first=A1||B1;if(first)M.compose(first[0],Q2,first[1]);else M.compose(P2,Q2,K.V(0,0,0));o.setMatrixAt(idx,M);o.instanceMatrix.needsUpdate=true;
       if(A1&&B1){const m=new T.Mesh(o.geometry,o.material);m.matrixAutoUpdate=false;m.matrix.compose(B1[0],Q2,B1[1]);m.castShadow=false;m.receiveShadow=true;if(!Array.isArray(o.material)){m.material=o.material.clone();m.material.color=col}else{m.material=o.material.map(x=>x.visible===false?x:Object.assign(x.clone(),{color:col}))}m.userData.swath=1;K.world(m)}});continue}
     const al=inFan(P,.5);if(al>.3){const P2=P.clone(),Q2=Q.clone();K.at(al/SP,()=>{M.compose(P2,Q2,K.V(0,0,0));o.setMatrixAt(i,M);o.instanceMatrix.needsUpdate=true})}}continue}
    box.setFromObject(o);if(box.isEmpty())continue;box.getCenter(c);box.getSize(sz);const flat=sz.y<.5&&box.max.y<.6;if(flat&&(sz.x>9||sz.z>9)){if(Math.min(sz.x,sz.z)<4&&box.max.y>.02)clipStrip(o);continue}if(sz.x>30||sz.z>30)continue;if(!flat&&(sz.x>9||sz.z>9)&&sz.y<3)continue;
    // anything reaching into the fan counts (a lamp post lying across the street is hit where it crosses it)
    let al=-1;for(const [x,z] of [[c.x,c.z],[box.min.x,box.min.z],[box.min.x,box.max.z],[box.max.x,box.min.z],[box.max.x,box.max.z]]){const a=inFan(K.V(x,0,z),flat?0:.3);if(a>.3&&(al<0||a<al))al=a}if(al<.3)continue;
    const ob=box.clone().expandByScalar(.35);K.at(al/SP,()=>{if(!flat)K.dust(c.clone().setY(.3),4,.4,0x8a867e,.9);tearApart(K,o,f,A);
     // the windows of this building are batched elsewhere: every one inside its walls goes with it
     if(!flat)for(const w of s.world.children){if(!w.isInstancedMesh)continue;const M=new T.Matrix4(),P=K.V(),Q=new T.Quaternion(),S=K.V();let ch=0;for(let i=0;i<w.count;i++){w.getMatrixAt(i,M);M.decompose(P,Q,S);if(S.x===0&&S.y===0)continue;if(ob.containsPoint(P)){S.setScalar(0);M.compose(P,Q,S);w.setMatrixAt(i,M);ch=1}}if(ch)w.instanceMatrix.needsUpdate=true}})}});
  // long flat strips crossing the fan (road markings, kerbs, sidewalks running the length of the street) can't be
  // thrown whole: they are cut away inside the fan instead, the cut following the wave front down the line, so they
  // stop at the swath's edges and never lie across the scoured floor
  function clipStrip(o){if(s.R)s.R.localClippingEnabled=true;const al0=-w0/wk,ap=A.clone().addScaledVector(f,al0),dL=f.clone().addScaledVector(sd,-wk*.95).normalize(),dR=f.clone().addScaledVector(sd,wk*.95).normalize(),up=K.V(0,1,0);
   const pl=[new T.Plane().setFromNormalAndCoplanarPoint(dL.clone().cross(up),ap),new T.Plane().setFromNormalAndCoplanarPoint(dR.clone().cross(up).negate(),ap),new T.Plane().setFromNormalAndCoplanarPoint(f.clone().negate(),A.clone().addScaledVector(f,-.3)),new T.Plane(f.clone(),0)];
   const front=k=>pl[3].setFromNormalAndCoplanarPoint(f,A.clone().addScaledVector(f,k));front(-1);
   // normals point out of the wedge, so a fragment is cut only when it is inside the wedge AND behind the wave front
   o.traverse(m=>{if(m.isMesh){const cm=x=>{x=safeMat(x);x.clippingPlanes=pl;x.clipIntersection=true;return x};m.material=Array.isArray(m.material)?m.material.map(cm):cm(m.material)}});
   K.add(K.group(),(e)=>{front(-.6+(e.t+.05)*SP);return e.t<2})}
  // fires standing in the fan are blown out by the wind: the flames are stripped off downwind as sparks and the smoke
  // goes with them (a fire on a wall that is torn away goes with the wall)
  K.at(d+.08,()=>{for(const F of (s.fires||[])){const p=K.V(F.x,0,F.z);const al=inFan(p,.6);if(al<0)continue;K.at(Math.max(0,al)/SP,()=>{F.ms.forEach(m=>{m.visible=false;m.scale.setScalar(0)});if(F.gl)F.gl.visible=false;F.out=1;
   for(let i=0;i<10;i++){const e=K.box(.06,.06,.06,i%2?0xffc050:0xff7a2a);e.material=K.BM(i%2?0xffc050:0xff7a2a,.95);e.castShadow=false;e.position.set(F.x,F.y+.3+Math.random()*F.s,F.z);const v=f.clone().multiplyScalar(10+Math.random()*8).add(K.V((Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2));K.add(e,(q,dt)=>{e.position.addScaledVector(v,dt||.016);e.material.opacity=.95*Math.max(0,1-q.t/.8);return q.t<.8})}})}});
  // the standing smoke columns over the fan are torn off their fires and carried away down the line
  K.at(d+.08,()=>{for(const sp of (s.smokeCols||[])){const al=inFan(K.V(sp[0],0,sp[1]),6);if(al<0)continue;K.at(Math.max(0,al)/SP,()=>{sp.f=f.clone();sp.out=.01})}});
  // the camera pulls back and up over the whole swath
  if(o.zoom!==false)camZoom(K,d+(o.zoomAt??.45),3.4,2.2,.82);
  // the clouds blow open along the punch's line as the enemy goes through, and the hole keeps spreading; the sky clears
  if(sky)K.at(d+.6,()=>{const bg0=s.scene.background&&s.scene.background.isColor?s.scene.background.clone():null,bg1=new T.Color(0x86bdf0);
   // the opening is the swath's own fan as seen from the camera (same apex, same edges, carried on up the sky), racing
   // out along the line: every puff inside it is shoved sideways (along the street's cross axis) until it sits just
   // past the fan's edge, heaped there, so the clear sky is exactly as wide as the destruction below it (the owner 12-13)
   const VM=s.cam.matrixWorldInverse.clone(),sc2=p=>{const q=p.clone().applyMatrix4(VM);return [q.x,q.y]},a0=sc2(A),L1=sc2(A.clone().addScaledVector(f,20).addScaledVector(sd,-W(20))),L2=sc2(A.clone().addScaledVector(f,20).addScaledVector(sd,W(20)));
   const e1=[L1[0]-a0[0],L1[1]-a0[1]],e2=[L2[0]-a0[0],L2[1]-a0[1]],o0=sc2(K.V(0,0,0)),u1=sc2(sd.clone()),u=[u1[0]-o0[0],u1[1]-o0[1]],ax=[e1[0]+e2[0],e1[1]+e2[1]],axL=Math.hypot(...ax);ax[0]/=axL;ax[1]/=axL;
   const cr=(a,b)=>a[0]*b[1]-a[1]*b[0],s1=Math.sign(cr(e1,e2));
   CL.forEach(c=>{const q=sc2(c.p0),r=[q[0]-a0[0],q[1]-a0[1]],in1=Math.sign(cr(e1,r))===s1,in2=Math.sign(cr(r,e2))===s1;c.alS=r[0]*ax[0]+r[1]*ax[1];c.push=null;
    if(in1&&in2&&c.alS>0){const t1=-cr(e1,r)/cr(e1,u),t2=-cr(e2,r)/cr(e2,u),tt=Math.abs(t1)<Math.abs(t2)?t1:t2;c.push=tt+Math.sign(tt)*(1.2+Math.random()*1.5)}});
   const maxS=Math.max(1,...CL.map(c=>c.alS||0));
   K.add(K.group(),(e)=>{if(s.space)return false;const k=easeOut(clamp01(e.t/2.2)),front=k*maxS*1.1;CL.forEach(c=>{if(c.push!==null&&c.alS<front){const kk=easeOut(clamp01((front-c.alS)/(maxS*.15)));c.p=c.p0.clone().addScaledVector(sd,c.push*kk).add(K.V(0,kk*.8,0));c.k=1+.2*kk}else{c.p=c.p0;c.k=1}});cUpd();if(bg0)s.scene.background.copy(bg0).lerp(bg1,k*.85);return e.t<2.6});
   for(let i=0;i<10;i++){const m=K.box(.6,.25,.6,0xf0eef4);m.material=K.BM(0xf0eef4,.7);m.castShadow=false;const p=E.clone();m.position.copy(p);const v=K.V(Math.random()-.5,.2,Math.random()-.5).normalize().multiplyScalar(5);K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt||.016);m.material.opacity=.7*(1-e.t/1.5);return e.t<1.5})}});
  return {CL,E,cm}}
FIN.saitama=(K,me,foe)=>{const f=fwd(K,me);const d=MV.serious_punch?MV.serious_punch(K,me,foe):.9;const A=foe.pos.clone().setY(0);me.flags.hold=K.now()+d+5;
  // the enemy goes up the line and out through the clouds
  fly(K,foe,d,1.3,line(foe.pos.clone().setY(.9),A.clone().addScaledVector(f,8).setY(23)),{spin:-7,ease:k=>k*k*.35+k*.65});
  // gone through the clouds: the body never hangs in the sky afterwards (a giant stayed in view up there - 12-13 audit)
  K.at(d+1.3,()=>{foe.o.visible=false});
  seriousWave(K,me.pos.clone().setY(0).addScaledVector(f,.7),f,d);
  return d+4.6};
// Saitama vs Boros, the canon end of their fight (One-Punch Man S1 ep. 12, manga ch. 36): Boros, in his Meteoric
// Burst form, throws everything into the Collapsing Star Roaring Cannon, the beam meant to wipe out a planet's surface.
// Saitama answers with "Killer Move: Serious Series - Serious Punch": his fist meets the beam head-on and the punch's
// pressure drives the beam straight back down its own path, shredding it apart, and hits Boros with it. Boros's body
// is blown to pieces - all that is left is his head and the top of his chest, thrown back down the line, landing on
// its back on the broken street (where, in the show, he tells Saitama he really was strong). The wave goes on: the
// street is scoured to bedrock, everything in the fan is torn away, the overcast is blown open and the camera pulls
// out to space, where the punch has split the cloud cover of the whole planet along one line, out over the ocean.
FIN['saitama>boros']=(K,me,foe)=>{const s=ST(),T=K.T,f=fwd(K,me),sd=K.V(f.z,0,-f.x),{kiBall}=S3.fx;foe.flags.fin=1;foe.flags.hold=K.now()+30;me.flags.hold=K.now()+9;
 if(foe.fig!=='boros_burst'&&S3.figs.boros_burst)K.setFig(foe,'boros_burst');
 const mouth=()=>{foe.o.updateMatrixWorld(true);return foe.b.head?foe.b.head.localToWorld(K.V(0,.07,.2)):K.head(foe)},PS=.4,HIT=PS+1.08;
 // Boros gathers it: crouched, head thrown back, arms flung wide, a blue-white sun swelling in front of his mouth and
 // streams of energy pulled into it from all round him
 hold(K,foe,0,HIT,{crouch:.28,lean:-.25,look:-.5,aR:-.2,aRz:1.1,aRf:-.4,aL:-.2,aLz:-1.1,aLf:-.4,jaw:5,lL:-.2,lR:.15});
 K.lamp(0xbfe0ff,(e)=>e.t<HIT+.5&&[mouth(),Math.min(.9,e.t*.6)],.6);
 const orb=kiBall(K,.1,0x8ac8ff,0xfff4d0);K.add(orb,(e)=>{orb.position.copy(mouth()).addScaledVector(f,-.15);orb.scale.setScalar(.5+Math.min(3.2,e.t*2.6)+Math.sin(e.t*30)*.12);return e.t<HIT-.02});
 K.add(K.group(),(e)=>{if(Math.random()<.8){const a=Math.random()*6.28,r=1.5+Math.random()*1.5,p=foe.pos.clone().add(K.V(Math.cos(a)*r,.2+Math.random()*2.8,Math.sin(a)*r)),q=K.box(.06,.06,.36,Math.random()<.5?0xffe8a0:0x9ad0ff);q.material=K.BM(Math.random()<.5?0xffe8a0:0x9ad0ff,.85);q.castShadow=false;q.position.copy(p);
   K.add(q,(e2)=>{const to=mouth(),k=clamp01(e2.t/.35);q.position.lerpVectors(p,to,k*k);q.lookAt(to);q.material.opacity=.85*(1-k*.6);return k<1})}if(Math.random()<.12)K.dust(foe.pos.clone().setY(.05),2,.6,0x8a8680,.9);return e.t<HIT-.1});
 // Saitama doesn't flinch: he waits, then goes serious - the punch lands at the instant the beam reaches him
 hold(K,me,0,PS,{look:-.05});K.at(PS,()=>{MV.serious_punch(K,me,foe)});
 // the beam: it leaves Boros's mouth and meets the fist; the punch drives its front straight back to him, the beam
 // tearing apart at the front into shards that spray off sideways; it is gone the instant it reaches his mouth
 let fr=null;K.at(HIT,()=>{const m0=mouth(),fist=()=>K.hand(me,'aR',.1),bm=kiBeam(K,m0,f.clone().negate(),{r:.55,col:0x6ab8ff,core:0xfff2c8});K.impact(.12,2.8);
  K.add(bm,(e)=>{const t=e.t,m=mouth(),F=fist();let front;if(t<.1)front=m.clone().lerp(F,t/.1);else{const k=clamp01((t-.14)/.26);front=F.clone().lerp(m,k*k*.4+k*.6)}fr=front;
   bm.position.copy(m);bm.lookAt(front);bm.setLen(Math.max(.05,m.distanceTo(front)));bm.setR(1.15+Math.sin(t*37)*.08);
   if(t>.1){for(let i=0;i<3;i++){const q=K.box(.05,.05,.4,i%2?0xfff2c8:0x8ac8ff);q.material=K.BM(i%2?0xfff2c8:0x8ac8ff,.9);q.castShadow=false;q.position.copy(front);const a=Math.random()*6.28,v=sd.clone().multiplyScalar(Math.cos(a)).add(K.V(0,Math.sin(a),0)).multiplyScalar(6+Math.random()*5).addScaledVector(f,3);q.lookAt(front.clone().add(v));
     K.add(q,(e2,dt)=>{q.position.addScaledVector(v,dt||.016);q.material.opacity=.9*(1-e2.t/.35);return e2.t<.35})}}
   return t<.4});
  K.at(.1,()=>{K.impact(.04,4.6);K.ring(fist(),0xffffff,2.2,.25,.6);bloom(K,fist(),.5,0xffffff,.3,.8)})});
 // it reaches him: Boros is blown to pieces from the legs up into the wind. Only his head and the top of his chest are
 // left, thrown back down the line; they come down on their back on the scoured street and lie there
 const BLOW=HIT+.3;K.at(BLOW,()=>{const o=foe.o;o.updateMatrixWorld(true);const ch=K.chest(foe),cutY=ch.y+(foe.h||2.3)*.04,P0=foe.pos.clone();
  // the colours of his body, for the pieces
  const cols=[];o.traverse(m=>{if(m.isMesh&&m.visible&&m.material&&m.material.color&&cols.length<12)cols.push(m.material.color.getHex())});if(!cols.length)cols.push(0x3a4a8a);
  // the head and chest: a copy of him with his legs, arms and energy shell gone (the same parts of the copy as the
  // original's bones, matched by tree order), the torn ends capped dark
  const pv=K.group(),C=ch.clone();pv.userData.remains=1;pv.position.copy(C);const cl=safeClone(o);pv.add(cl);cl.position.copy(o.position).sub(C);cl.quaternion.copy(o.quaternion);cl.scale.copy(o.scale);
  {const A0=[],B0=[];o.traverse(x=>A0.push(x));cl.traverse(x=>B0.push(x));const b=foe.b||{};const drop=new Set([b.lL,b.lR,b.aL,b.aR,b.aura].filter(Boolean));
   A0.forEach((x,i)=>{const y=B0[i];if(!y)return;y.matrixAutoUpdate=true;if(drop.has(x))y.visible=false;else if(y.isMesh&&y.material&&!Array.isArray(y.material)&&y.material.transparent&&y.material.opacity<.5)y.visible=false});
   for(const k of ['aL','aR','lL','lR']){const x=b[k];if(!x)continue;const i=A0.indexOf(x),y=B0[i];if(!y||!y.parent)continue;const cap=new T.Mesh(new T.SphereGeometry(.075,8,6),K.BM(0x2a2a5a));cap.position.copy(y.position);cap.scale.y=.6;y.parent.add(cap)}}
  o.visible=false;foe.flags.hidden=1;foe.flags.gone=1;
  // thrown back down the line, tumbling, and landing on its back, propped a little on the rubble; it holds that
  const land=P0.clone().addScaledVector(f,3.6).setY(.2),yaw=Math.atan2(-f.x,-f.z);let rest=0;
  K.add(pv,(e)=>{const k=clamp01(e.t/1.05);if(k<1){const p=C.clone().lerp(land,k);p.y=C.y+(land.y-C.y)*k+Math.sin(k*Math.PI)*1.1;pv.position.copy(p);pv.rotation.order='YXZ';pv.rotation.y=yaw;pv.rotation.x=-(Math.PI*2+1.3)*easeOut(k);pv.rotation.z=Math.sin(k*9)*.2*(1-k)}
   else if(!rest){rest=1;pv.position.copy(land);pv.rotation.set(-1.3,yaw,.2);K.impact(.04,1.4);K.dust(land.clone().addScaledVector(f,.5).setY(.05),2,.25,0x6a6a72,.6)}
   return true});
  // the rest of him goes to pieces in the wind: chunks of his body and armour, blown down the line and away
  for(let i=0;i<70;i++){const q=.06+Math.random()*.16,b=K.box(q,q*.8,q*1.2,cols[i%cols.length]);b.castShadow=false;b.position.copy(P0).add(K.V((Math.random()-.5)*.6,Math.random()*(cutY-P0.y),(Math.random()-.5)*.6)).addScaledVector(sd,(Math.random()-.5)*.9);
   const v=f.clone().multiplyScalar(12+Math.random()*14).add(K.V((Math.random()-.5)*5,1+Math.random()*5,(Math.random()-.5)*5)),w=K.V(Math.random()*9,Math.random()*9,Math.random()*9);
   K.add(b,(e,dt)=>{dt=Math.min(dt||.016,.05);v.y-=6*dt;b.position.addScaledVector(v,dt);b.rotation.x+=w.x*dt;b.rotation.y+=w.y*dt;return e.t<3&&b.position.y>-20})}
  // his energy bleeds off him as he comes apart: blue-white wisps torn away with the pieces
  for(let i=0;i<16;i++){const m=K.glow(.12+Math.random()*.14,i%2?0x9ad0ff:0xeaf6ff,.7);m.castShadow=false;m.material.depthWrite=false;m.position.copy(P0).add(K.V(0,.4+Math.random()*1.8,0));const v=f.clone().multiplyScalar(9+Math.random()*8).add(K.V((Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3));
   K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt||.016);m.material.opacity=.7*(1-e.t/.9);return e.t<.9})}
  K.impact(.06,5);K.ring(ch,0xeaf6ff,1.6,.3,.7);bloom(K,ch,.6,0xffffff,.3,.8)});
 // the punch's wind goes on past him down the line: the street scoured, the city in the fan torn away, the sky opened
 const W=seriousWave(K,me.pos.clone().setY(0).addScaledVector(f,.7),f,HIT,{zoomAt:.9,hs:0});
 // out to space: the whole planet's cloud cover is split along the punch's line. First the stage-sized overcast thins
 // away and anything still flying through the air is left behind, so nothing from the street hangs over the globe
 K.at(HIT+3.0,()=>{const cm=W.cm;cm.material.transparent=true;cm.material.needsUpdate=true;K.add(K.group(),(e)=>{cm.material.opacity=1-clamp01(e.t/.4);if(e.t>=.4)cm.visible=false;return e.t<.4})});
 K.at(HIT+3.4,()=>{const M0=me.pos.clone().setY(0);s.fxRoot.children.forEach(c=>{if(c.userData.inSpace)return;if(c.position.y>.8||Math.hypot(c.position.x-M0.x,c.position.z-M0.z)>9)c.visible=false});
  // the rest of the street (the buildings outside the swath, the fires and their smoke) goes out under the veil at
  // its peak instead of wrapping round the globe, so no block of city is left hanging over the planet
  let P=null;const gone=(H)=>{if(!P||H<P.R*.27)return;s.world.visible=s.decals.visible=false;s.scene.children.forEach(c=>{if(c.userData.amb||(c.isGroup&&c!==s.fxRoot&&!c.userData.inSpace&&c.children.some(m=>m.isMesh)))c.visible=false});
   s.fxRoot.children.forEach(c=>{if(c===P.root||c===P.stars||c.userData.inSpace||c.renderOrder===999)return;c.visible=false})};
  // the camera hangs over the punch's line: as the globe comes clear it turns the stage spot toward the viewer, so the
  // split (which runs on from the spot the way the punch went) lies across the face of the planet in the same screen
  // direction the punch flew, instead of running off over the horizon
  P=space(K,{dur:2.8,R:60,veilCol:0xeaf2fa,veil:.9,lift:.45,face:me.pos.clone().setY(0),faceK:.95,tick:(u,t,H)=>gone(H)});const R=P.R;
  const nL=spotN(K,P,me.pos.clone().setY(0)),fL=f.clone().addScaledVector(nL,-f.dot(nL)).normalize();
  // the split: the great circle through the stage spot along the punch's line (f), opening outward from the spot
  const cut=nL.clone().cross(fL).normalize(),tL=fL;
  // a dense cloud deck of its own (the planet's default puffs are too sparse to show a cut through them), packed
  // thickest along the line so the channel reads as a clean, wide gash through solid overcast
  const NC=3200,cm=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),K.BM(0xf6f8fc,.97),NC),ob=new T.Object3D(),pts=[];cm.castShadow=false;cm.userData.inSpace=1;
  for(let i=0;i<NC;i++){let v=new T.Vector3().randomDirection();if(i<900){const r=Math.random()*1.6,b=(Math.random()-.5)*1.6;v=nL.clone().multiplyScalar(Math.cos(r)).addScaledVector(fL.clone().multiplyScalar(Math.cos(b)).addScaledVector(cut,Math.sin(b)),Math.sin(r))}pts.push({v,s:R*(.026+Math.random()*.03),a:Math.atan2(v.dot(tL),v.dot(nL))})}
  if(P.clouds)P.clouds.visible=false;P.clouds=null;P.root.add(cm);
  // clouds inside the channel are shoved out to its edges and heaped there (bigger, piled puffs) as the front passes
  // the opening fans out from the spot at the same spread as the swath on the ground (half-angle atan .55), racing
  // round the globe along the punch's line: every puff inside the fan is turned about the spot to the fan's edge and
  // heaped there, leaving a clean wedge of clear sky (the owner 12-13)
  const HA=Math.atan(.55)+.06,sdL=cut,upd=(prog)=>{pts.forEach((c,i)=>{let v=c.v,sc=1;const r=Math.acos(Math.max(-1,Math.min(1,v.dot(nL))));
    if(r>.004&&r<prog){const x=v.dot(tL),y=v.dot(sdL),b=Math.atan2(y,x),edge=HA*easeOut(Math.min(1,(prog-r)/.5))+Math.min(.25,.05/Math.max(r,.05));
     if(Math.abs(b)<edge){const nb=(b<0?-1:1)*(edge+.02+(edge-Math.abs(b))*.25);v=nL.clone().multiplyScalar(Math.cos(r)).addScaledVector(tL.clone().multiplyScalar(Math.cos(nb)).addScaledVector(sdL,Math.sin(nb)),Math.sin(r));sc=1.3}}
    ob.position.copy(v).multiplyScalar(R*1.022);ob.lookAt(0,0,0);ob.scale.set(c.s*1.7*sc,c.s*sc,c.s*.35);ob.updateMatrix();cm.setMatrixAt(i,ob.matrix)});cm.instanceMatrix.needsUpdate=true};upd(-1);
  // the wind's front: a bright streak racing along the line ahead of the opening
  const fr=K.glow(1,0xffffff,.85);fr.castShadow=false;fr.material.depthWrite=false;fr.userData.inSpace=1;P.root.add(fr);
  K.add(K.group(),(e)=>{const prog=Math.min(Math.PI*.95,e.t*1.05-.05);upd(prog);const a=Math.max(0,prog),v=nL.clone().multiplyScalar(Math.cos(a)).addScaledVector(tL,Math.sin(a));
   fr.position.copy(v).multiplyScalar(R*1.03);fr.lookAt(0,0,0);fr.scale.set(R*.05,R*.05,R*.015);fr.material.opacity=.85*(1-clamp01((e.t-2.6)/.8));fr.visible=fr.material.opacity>.01;return e.t<4})});
 return HIT+7.2};
// Gojo: Hollow Purple - the imaginary mass erases everything in its path: a trench gouged through the ground to the
// horizon, the enemy carried off inside it
// Gojo: Hollow Purple (the Shibuya / Sukuna-fight shot). Red and Blue merge into the purple orb, it tears straight down
// the fight line and takes the enemy with it. Nothing purple is left behind: the orb carves a deep, wide trench that
// stays for good - dark scorched floor, sheer broken inner walls, and the ground it scooped out heaped up as jagged
// lips along both sides, opening up segment by segment exactly as the orb passes.
FIN.gojo=(K,me,foe)=>{const f=fwd(K,me);const d=MV.purple?MV.purple(K,me,foe,{noTrench:1}):1.65;
 const s0=me.pos.clone().setY(0).addScaledVector(f,.9),fd=Math.abs(foe.pos.z-me.pos.z)-.9;
 fly(K,foe,d,.9,arc(foe.pos.clone().setY(.9),foe.pos.clone().addScaledVector(f,14).setY(.12),1.2),{spin:-3,lie:1});
 const yaw=Math.atan2(f.x,f.z),W=.95,SEG=.7,N=Math.ceil((fd+14.5)/SEG),FL=[0x120c10,0x1a1216],IN=[0x3a2e26,0x30261f,0x44372d],LIP=[0x6a5e52,0x5c5146,0x77695b],DEEP=0x0a0709;
 const g=K.group();g.rotation.y=yaw;g.position.copy(s0);K.add(g,()=>true);
 const put=(m,x,y,z,rx=0,ry=0,rz=0)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m);return m};
 for(let i=0;i<N;i++){const z=i*SEG+SEG/2,dist=z;const tr=dist<fd?1.25+dist/13.6:d+(dist-fd)/20;
  K.at(tr,()=>{const w=W*(1+.12*Math.sin(i*1.7)),ws=1+.18*Math.sin(i*2.3+1);
   // the scorched floor deep in the cut, a darker core line down the middle
   const fl=put(K.box(w*2,.02,SEG+.02,FL[i%2]),0,.012,z);fl.receiveShadow=false;put(K.box(w*.9,.02,SEG+.02,DEEP),0,.024,z).receiveShadow=false;
   // sheer inner walls dropping into the cut (steep slabs from the floor edge up to the lip)
   for(const sd of [-1,1]){const iw=put(K.box(.5,.08,SEG+.04,IN[(i+(sd>0))%3]),sd*(w+.18),.2,z,0,0,sd*1.05);iw.castShadow=true;
    // the scooped-out ground heaped along the lip: an outer slope and jagged slabs standing up at random angles
    put(K.box(.9*ws,.1,SEG+.05,LIP[(i*2+(sd>0))%3]),sd*(w+.78*ws),.2,z,0,0,-sd*.42).castShadow=true;
    const n=1+(i*7+(sd>0?3:0))%3;for(let j=0;j<n;j++){const h=.18+.2*((i*13+j*7)%5)/4,q=.16+.12*((i+j)%3)/2;
     const sl=put(K.box(q*1.6,h,q,LIP[(i+j)%3]),sd*(w+.45+.35*((i+j*3)%4)/3),h*.45+.12,z+(j-.5*(n-1))*.24,(j%2?.3:-.25),i*.9+j,sd*(.35+.15*(j%2)));sl.castShadow=true}
    if(i%3===0){const r=K.ball(.17+.06*(i%2),LIP[i%3],sd*(w+1.25*ws),.12,z+.2,0);r.scale.y=.7;g.add(r)}}
   const wp=s0.clone().addScaledVector(f,z);K.dust(wp.clone().setY(.1),3,.35,0x6d5a44,.9);
   if(i%2===0){chunks(K,wp.clone().add(K.V(W,.15,0)),2,LIP,3.4,.2);chunks(K,wp.clone().add(K.V(-W,.15,0)),2,LIP,3.4,.2)}
   if(i%4===0)K.impact(.05,.8)})}
 // where the orb finally burns out: the trench ends in a deep scooped bowl with cracks running out of it
 const end=s0.clone().addScaledVector(f,N*SEG);K.at(d+.75,()=>{crater(K,end,1.6);cracks(K,end,8,3.2);K.impact(.1,1.6)});
 K.at(d,()=>K.impact(.14,2.4));return d+1.6};
const TJswing=(...a)=>S3.tj.swing(...a);
// ---------- shared body helpers (the motion itself is set per finisher) ----------
// topple: the body tips over about its feet toward dir, accelerating like a falling column, a small rebound on landing
function topple(K,f,t0,dir,d=.6,o={}){K.at(t0,()=>{f.flags.fin=1;f.flags.gone=1;f.vel.set(0,0,0);const q0=f.o.quaternion.clone(),ax=K.V(0,1,0).cross(dir.clone().setY(0).normalize()).normalize(),A=o.ang??(Math.PI/2-.06);let landed=0;
 K.add(K.group(),(e)=>{const k=clamp01(e.t/d);let a=A*k*k;if(k>=1){if(!landed){landed=1;K.impact(o.shake??.08,o.amp??1.4);K.dust(f.pos.clone().addScaledVector(dir,(f.h||1.8)*.6).setY(.06),o.dust??8,.3,o.dcol||0x8a8070);if(o.land)o.land()}a=A-Math.sin(Math.min(1,(e.t-d)/.25)*Math.PI)*.06}
  f.o.quaternion.copy(q0).premultiply(new K.T.Quaternion().setFromAxisAngle(ax,a));if(o.sink)f.o.position.y=f.pos.y-o.sink*k;return e.t<d+.3})})}
// a pose held on a body that is no longer fighting (after flags.gone) - written straight into its pose each frame
// the hero reads the attack coming and braces for it: eases into a guard pose over d seconds, trembling with the effort,
// then holds it until the blow lands (the hit reaction takes over from there)
function brace(K,f,t0,d,pose,hold=.6){K.at(Math.max(0,t0),()=>{f.flags.hold=Math.max(f.flags.hold||0,K.now()+d+hold);const p0={...f.pose};K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/d)),tr=e.t>d?Math.sin(e.t*31)*.025:0;
 for(const key in pose)f.pose[key]=lerp(p0[key]||0,pose[key],k)+((key==='lean'||key==='aR'||key==='aL')?tr:0);return e.t<d+hold})})}
function hold(K,f,t0,dur,pose){K.at(t0,()=>{f.flags.hold=Math.max(f.flags.hold||0,K.now()+dur);K.add(K.group(),(e)=>{Object.assign(f.pose,pose);return e.t<dur})})}
// ---------- when the canon set piece isn't on this stage (the owner 12-13: Denji's finisher just flung Gojo away because the
// car it is built around only stands on Katana Man's street). A finisher written round a real piece of scenery (the
// car, the fort gate, the rope line, the cliff, the end building) plays its own full version on any other stage with
// the ground itself: the body is driven back on its feet with its heels ploughing furrows, or thrown down onto its back
// so hard the ground craters - nothing is spawned, and nobody is just flung off the stage ----------
// driven back along the ground on its own feet (from -> to over d s), heels gouging two dark furrows, dust kicked up
function driveBack(K,foe,t0,d,to,o={}){K.at(t0,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);const a=foe.pos.clone().setY(0),b=to.clone().setY(0),u=b.clone().sub(a).setY(0).normalize(),sd=K.V(u.z,0,-u.x),w=(foe.h||1.8)*.07;let last=a.clone();
 K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/d));foe.pos.copy(a).lerp(b,k);foe.o.position.copy(foe.pos);if(o.tick)o.tick(k,e.t);
  if(foe.pos.distanceTo(last)>.09&&k<.97){for(const sg of [-1,1]){const q=last.clone().lerp(foe.pos,.5).addScaledVector(sd,sg*w);const m=K.box(.09,.02,foe.pos.distanceTo(last)+.04,o.furrow||0x1e1812);m.castShadow=false;m.position.copy(q).setY(.013);m.rotation.y=Math.atan2(u.x,u.z);K.decal(m)}
   last.copy(foe.pos);if(Math.random()<.5)K.dust(foe.pos.clone().setY(.06),1,.16,o.dcol||0x7a6a58,.6)}return k<1})})}
// thrown down flat onto the back at `land`: the body tips over as it flies (so it never snaps flat), slams in, the
// ground craters and cracks under it, and it lies there
function slamDown(K,foe,t0,d,from,land,o={}){const R=o.rock||rocks(),f=land.clone().sub(from).setY(0).normalize();
 fly(K,foe,t0,d,k=>from.clone().lerp(land.clone().setY(.12),o.ease?o.ease(k):k).add(K.V(0,Math.sin(k*Math.PI)*(o.h??.9),0)),{tick:(k)=>{foe.o.rotation.y=Math.atan2(-f.x,-f.z);foe.o.rotation.x=-Math.PI/2*Math.pow(k,1.6);foe.o.rotation.z=0;Object.assign(foe.pose,o.pose||{aR:-.7,aL:-.7,aRz:1.25,aLz:-1.25,aRf:-.2,aLf:-.2,lean:-.25,look:-.2,lL:.15,lR:.3,crouch:0})},lie:1,
  land:(p)=>{K.impact(o.shake??.14,o.amp??2.4);crater(K,p.clone().setY(0),o.r||1.1,0x3a332c,R,.8,.2);cracks(K,p.clone().setY(0),o.cracks||7,o.len||2.2);pebbles(K,p.clone().setY(.15),12,R,K.V(0,1,0),2.2);K.dust(p.clone().setY(.08),8,.35,o.dcol||0x8a8070,1.1);if(o.land)o.land(p)}});
 hold(K,foe,t0+d,30,o.rest||{crouch:0,lean:0,look:-.2,aR:-.35,aRz:1.15,aRf:-.1,aL:-.2,aLz:-.95,aLf:-.1,lL:.1,lR:.25})}
// Deku: Detroit Smash 1,000,000% (the Muscular fight): the blow drives Muscular flat back through the air, heels
// ploughing two furrows, straight into the rock face below Kota's hideout; he punches a crater into it and stays there,
// pinned in the broken rock, the cracked slabs over him sliding down a beat later
FIN.deku=(K,me,foe)=>{const f=fwd(K,me),R=rocks();const d=MV.ofa100?MV.ofa100(K,me,foe)||.7:.7;const W=propOf(K,me,foe,'deku');
 // no cliff on this stage: the wind pressure drives the enemy flat back, heels ploughing, and smashes them down on their
 // back into a crater with cracks racing out of it
 if(!W){const A=foe.pos.clone();K.at(d,()=>{K.pose(foe,{aR:-.4,aL:-.4,aRz:1.3,aLz:-1.3,lean:-.4,look:-.3,lL:-.2,lR:-.2},30)});
  driveBack(K,foe,d,.3,A.clone().addScaledVector(f,1.2),{furrow:0x2a221c,dcol:0x6a5a48});
  slamDown(K,foe,d+.3,.42,A.clone().addScaledVector(f,1.2).setY(.9),A.clone().addScaledVector(f,2.5),{h:.5,r:1.4,cracks:9,len:2.8,shake:.18,amp:2.6,rock:R,dcol:0x6a5a48});
  return d+2.4}
 const A=foe.pos.clone(),wp=W?W.at(W.lx||0,1.35):A.clone().addScaledVector(f,3.3).setY(1.35),stop=wp.clone().addScaledVector(f,-(.3+(foe.h||1.8)*.1));let hit=0;
 K.at(d,()=>{K.pose(foe,{aR:-.4,aL:-.4,aRz:1.3,aLz:-1.3,lean:-.4,look:-.3,lL:-.2,lR:-.2},30)});
 fly(K,foe,d,.42,k=>A.clone().lerp(stop,easeOut(k)).setY(lerp(.9,stop.y-.85,easeOut(k))),{tick:(k)=>{if(k<.5&&Math.random()<.7){const p=foe.pos.clone().setY(.05);K.dust(p,1,.16,0x6a5a48,.6);const s=K.box(.12,.02,.12,0x2a221c);s.position.copy(p).setY(.012);s.castShadow=false;K.add(s,()=>true)}
   if(!hit&&k>.82&&W){hit=1;W.hit(wp,f.clone().multiplyScalar(5),.95,{shake:.2,amp:3});K.ring(wp,0xf4f0e0,1.2,.3,.6)}}});
 hold(K,foe,d+.42,.6,{aR:-.2,aL:-.2,aRz:1.5,aLz:-1.5,lean:-.15,look:.45,crouch:.1});
 const sd=K.V(f.z,0,-f.x);
 // a beat stuck in the rock, then he peels off it: slides down, knees buckling, arms dropping
 K.at(d+1.02,()=>{const a=foe.pos.clone(),b=stop.clone().addScaledVector(f,-.55).setY(0);foe.o.rotation.set(0,Math.atan2(-f.x,-f.z),0);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.5);foe.pos.copy(a).lerp(b,easeOut(k)).setY(lerp(a.y,0,k*k));foe.o.position.copy(foe.pos);
   Object.assign(foe.pose,{crouch:.1+.6*k,lean:-.15+.5*k,look:.45-.9*k,aR:-.2+.3*k,aL:-.2+.3*k,aRz:1.5-1.2*k,aLz:-1.5+1.2*k});
   if(k>=1){K.dust(foe.pos.clone().setY(.08),5,.3,0x6a5a48);pebbles(K,stop.clone().setY(.6),8,R,K.V(0,1,0).addScaledVector(f,-.5),1.4)}return k<1})});
 hold(K,foe,d+1.52,.3,{crouch:.7,lean:.35,look:-.45,aR:.1,aL:.1,aRz:.3,aLz:-.3});
 // the giant keels over sideways, the ground jumping when he lands
 K.at(d+1.82,()=>{Object.assign(foe.pose,{crouch:.2})});hold(K,foe,d+1.82,6,{crouch:.2,lean:.1,look:-.2,aR:.25,aRz:1.1,aL:-.4,aLz:-.2,lL:-.35,lR:.15});
 topple(K,foe,d+1.82,sd,.7,{ang:Math.PI/2-.1,sink:-.22,dust:6,dcol:0x6a5a48,shake:.18,amp:2.6,land:()=>cracks(K,foe.pos.clone().addScaledVector(sd,1.2).setY(0),5,1.6)});
 return d+3.2};
// the ledge's own cliff face (Kota's hideout wall), beside the cave mouth's timber frame (never through it): its face
// over the strike is rebuilt from loose slabs in the cliff's own greys
SET.deku=(K,me,foe)=>faceOf(K,'cliff',foe,2.6,3.0,(p,dir,th)=>BUILD.rock(K,p,dir,{w:2.6,h:3.0,th,cols:[0x50505a,0x484852,0x5a5a64],dcol:0x6a6a72}),{cx:1.9,th:.7})||null;
// Naruto: Rasenshuriken (the Kakuzu / war shot): it bursts into a dome of wind over Madara and grinds - he spins
// helpless inside it, lifted off his feet, the ground under it scoured away layer by layer - then the dome
// collapses into a deep bowl and he drops into the bottom of it
FIN.naruto=(K,me,foe)=>{const f=fwd(K,me),R=rocks();const d=MV.rasenshuriken?MV.rasenshuriken(K,me,foe)||1:1;const W=propOf(K,me,foe,'naruto');const P=foe.pos.clone().setY(0);
 K.at(d,()=>{const T=K.T,g=K.group();const dome=K.glow(1,0xe8f4ff,.22);dome.castShadow=false;dome.material.depthWrite=false;g.add(dome);const rings=[];for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(1,.012,4,40),K.BM(0xffffff,.55));r.rotation.set(Math.PI/2+i*.35,i*.8,0);g.add(r);rings.push(r)}
  g.position.copy(P).setY(.9);K.add(g,(e)=>{const t=e.t,s=t<.3?easeOut(t/.3)*2.2:t<1.5?2.2+Math.sin(t*30)*.04:Math.max(.01,2.2*(1-(t-1.5)/.25));g.scale.setScalar(s);rings.forEach((r,i)=>{r.rotation.z+=.5+i*.1});dome.material.opacity=.22*(t>1.5?1-(t-1.5)/.25:1);
   if(t<1.5&&Math.random()<.5){const a=Math.random()*6.28;const c=K.box(.4,.012,.012,0xffffff);c.material=K.BM(0xffffff,.8);c.position.copy(P).add(K.V(Math.cos(a)*1.4*Math.random(),.2+Math.random()*1.6,Math.sin(a)*1.4*Math.random()));c.rotation.set(0,a,Math.random()-.5);c.castShadow=false;K.add(c,(e2)=>{c.material.opacity=.8*(1-e2.t/.15);return e2.t<.15})}
   return t<1.75});K.impact(.1,2)});
 fly(K,foe,d,1.5,k=>P.clone().setY(.9*Math.sin(Math.min(1,k*3)*Math.PI/2)+Math.sin(k*30)*.04),{tick:(k,t)=>{foe.o.rotation.y+=.45;foe.o.rotation.z=Math.sin(t*13)*.35}});
 if(W)for(const [t,y] of [[.25,1.6],[.55,.9],[.85,2.3],[1.15,.5]])K.at(d+t,()=>W.hit(W.at(0,y,-.4),K.V(0,0,0).addScaledVector(W.dir,2.5).add(K.V((Math.random()-.5)*2,1,(Math.random()-.5)*2)),.42,{shake:.04,amp:.8,pebbles:8,cracks:3}));
 K.at(d+1.5,()=>{crater(K,P,2.5,0x2a2622,R);cracks(K,P,12,5);chunks(K,P.clone().add(K.V(0,.2,0)),14,R,4,.26);K.impact(.12,2.2)});
 fly(K,foe,d+1.5,.35,k=>P.clone().setY(.9*(1-k*k)+.12*k),{lie:1,land:()=>K.dust(P.clone().setY(.1),10,.4)});return d+2.6};
// Frieren vs Aura only (canon pair, 'frieren>aura'): the end of the Aura fight. Aura holds up her Scale of Obedience; Frieren lets her mana go, the soul she lays
// on the scale dwarfs Aura's and the beam crashes down on Frieren's side. "Aura, kill yourself." Aura's hands obey her
// against her will: trembling, she draws her sword out to the side, brings it in to her own neck - the head falls -
// the body drops to its knees, and head and body come apart into motes of mana
FIN['frieren>aura']=(K,me,foe)=>{const f=fwd(K,me),AU=S3.au;foe.flags.fin=1;me.flags.hold=K.now()+5.5;
 K.aura&&K.at(.1,()=>K.aura(me,1.6,1.6,0xdff0ff,0xf4f8ff));K.pose(me,{aR:-.6,aRz:.1,aRf:-.6,look:.1},4);
 K.pose(foe,{aL:-2.6,aLz:0,aLf:-.2,aR:-.4,aRz:.2,look:.2,lean:-.1},5);
 const SC=4.2;const big=AU&&AU.scale?AU.scale(K,SC):K.group();const mid=me.pos.clone().lerp(foe.pos,.5).add(K.V(0,3.6,0));big.position.copy(mid);big.rotation.y=Math.atan2(f.x,f.z)+Math.PI/2;big.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true}});
 let side=0;K.add(big,(e)=>{big.updateMatrixWorld(true);if(e.t<.05&&big.userData.pans)side=big.userData.pans[0].getWorldPosition(K.V()).distanceTo(me.pos)<big.userData.pans[1].getWorldPosition(K.V()).distanceTo(me.pos)?0:1;
  const s=e.t<.25?ease(e.t/.25):1;big.scale.setScalar(SC*s);const tp=e.t<1.0?Math.sin(e.t*8)*.1:lerp(0,.75,easeOut(clamp01((e.t-1.0)/.2)));if(AU&&AU.tilt)AU.tilt(big,side===0?tp:-tp);
  const o=e.t>2.0?Math.max(0,1-(e.t-2.0)/.4):1;big.traverse(m=>{if(m.isMesh)m.material.opacity=o});return e.t<2.4});
 // Frieren lets her mana go: a pillar of pale light bursts up round her, rippling, far taller than she is
 K.at(.3,()=>{const T=K.T,g=K.group();const cols=[[.95,0xd8ecff,.1],[.62,0xeef6ff,.14],[.34,0xffffff,.2]];const ms=cols.map(([r,c,o])=>{const m=new T.Mesh(new T.CylinderGeometry(r,r*1.15,9,24,1,true),K.BM(c,o));m.material.side=T.DoubleSide;m.material.depthWrite=false;m.castShadow=false;m.position.y=4.5;g.add(m);return [m,o]});
  g.position.copy(me.pos).setY(0);K.add(g,(e)=>{const k=e.t<.35?easeOut(e.t/.35):1,fo=e.t>1.9?Math.max(0,1-(e.t-1.9)/.5):1;ms.forEach(([m,o],i)=>{m.scale.set(1+.06*Math.sin(e.t*9+i),k,1+.06*Math.sin(e.t*9+i));m.position.y=4.5*k;m.material.opacity=o*fo*(1+.15*Math.sin(e.t*13+i*2))});
   if(e.t<1.9&&Math.random()<.7){const q=K.glow(.06+Math.random()*.06,0xf4f8ff,.9);q.castShadow=false;const a=Math.random()*6.28,r=.3+Math.random()*.7;q.position.copy(me.pos).add(K.V(Math.cos(a)*r,.2,Math.sin(a)*r));K.add(q,(e2,d2)=>{q.position.y+=(d2||.016)*(3+e2.t*4);q.material.opacity=.9*(1-e2.t/1.2);return e2.t<1.2})}return e.t<2.4});K.impact(.06,1.2)});
 // the souls laid on the scale: a thick beam of her mana pours from her into her pan, a thin violet thread from Aura's
 for(const [who,ix,r,col] of [[me,0,.3,0x8ac4ff],[foe,1,.06,0xb070ff]])K.at(.45,()=>{const T=K.T;const bm=new T.Mesh(new T.CylinderGeometry(1,1,1,16,1,true),K.BM(col,.75));bm.material.depthWrite=false;bm.castShadow=false;const core=new T.Mesh(new T.CylinderGeometry(.45,.45,1,12,1,true),K.BM(0xffffff,.9));core.material.depthWrite=false;core.castShadow=false;bm.add(core);
  K.add(bm,(e)=>{big.updateMatrixWorld(true);const a=K.chest(who),pp=big.userData.pans?big.userData.pans[ix===0?side:1-side].localToWorld(K.V(0,-.1,0)):mid;const k=easeOut(clamp01(e.t/.3)),b=a.clone().lerp(pp,k),d=b.clone().sub(a),L=d.length();
   bm.position.copy(a).lerp(b,.5);bm.quaternion.setFromUnitVectors(K.V(0,1,0),d.normalize());const rr=r*(1+.12*Math.sin(e.t*20))*(e.t>1.5?Math.max(.01,1-(e.t-1.5)/.4):1);bm.scale.set(rr,Math.max(.01,L),rr);
   if(ix===0&&e.t<1.5&&Math.random()<.6){const q=K.glow(.07,0xffffff,.9);q.castShadow=false;const t0=e.t;K.add(q,(e2)=>{const u=clamp01(e2.t/.35);q.position.copy(a).lerp(pp,u);return u<1})}
   return e.t<1.9})});
 K.at(1.05,()=>{K.impact(.1,1.6);K.pose(foe,{aL:-.3,aLz:-.1,aLf:-.3,aR:-.3,look:-.1,lean:.05},3)});
 // the sword, drawn against her will, in her right hand
 const sw=K.group();sw.add(K.box(.075,.035,.86,0xdfe4ec,0,0,.47),K.box(.22,.06,.07,0xc8a040,0,0,.04),K.box(.07,.07,.2,0x3a2448,0,0,-.08));sw.visible=false;let cut=0,cutT=0;
 const neck=()=>K.head(foe).add(K.V(0,-.2,0));
 K.add(sw,(e)=>{if(e.t<1.6)return true;sw.visible=true;if(cut&&e.t-cutT>.45){const s2=sw.clone();s2.position.copy(sw.position);s2.quaternion.copy(sw.quaternion);debris(K,s2,K.V(0,.3,0),K.V(3,1,4),{half:.04});return false}const t=e.t-1.6;foe.o.updateMatrixWorld(true);const sd=K.V(1,0,0).applyQuaternion(foe.o.quaternion).setY(0).normalize(),fw=K.V(0,0,1).applyQuaternion(foe.o.quaternion).setY(0).normalize();
  // shaking arm: out to her right side, then in to her own neck in one jerk
  const k=t<.7?0:clamp01((t-.7)/.18);if(!cut)Object.assign(foe.pose,t<.7?{aR:-.2,aRz:1.25,aRf:-.3}:{aR:lerp(-.2,-1.25,k),aRz:lerp(1.25,.45,k),aRf:lerp(-.3,-1.25,k)});if(!cut)foe.pose.aR+=Math.sin(e.t*40)*.04;
  const hp=K.hand(foe,'aR');sw.position.copy(hp);const tip=k<1?hp.clone().addScaledVector(sd,.4).add(K.V(0,.15,0)).lerp(neck().addScaledVector(sd,-.85).addScaledVector(fw,.12),k):neck().addScaledVector(sd,-.85).addScaledVector(fw,.12);sw.lookAt(tip);
  if(k>=1&&!cut){cut=1;cutT=e.t;const hd=foe.b&&foe.b.head;if(hd){const np=hd.getWorldPosition(K.V());const hp=hd.parent,hl=hd.position.clone();K.s.fxRoot.attach(hd);if(hp){const cap=K.ball(.07,0x4a2a3a,0,0,0,1);cap.scale.y=.35;cap.position.copy(hl);hp.add(cap)}const v=fw.clone().multiplyScalar(.5).addScaledVector(sd,-.4).add(K.V(0,1.2,0));const r=.13*(foe.o.scale.x||1);let rest=0;
    K.add(K.group(),(e2,dt)=>{dt=Math.min(dt||.016,.05);if(!rest){v.y-=9.8*dt;hd.position.addScaledVector(v,dt);hd.rotation.x+=2.5*dt;hd.rotation.z+=1.5*dt;if(hd.position.y<r){hd.position.y=r;if(Math.abs(v.y)>1){v.y*=-.3;v.x*=.5;v.z*=.5}else rest=1}}
     if(e2.t>1.1){const kk=clamp01((e2.t-1.1)/1.6);hd.traverse(m=>{if(m.isMesh&&m.material)fadeM(m,1-kk)});if(Math.random()<.5){const q=K.glow(.04,[0xf0e0a0,0xe8f0ff][e2.t*10%2|0],.9);q.castShadow=false;q.position.copy(hd.position).add(K.V((Math.random()-.5)*.2,Math.random()*.2,(Math.random()-.5)*.2));K.add(q,(e3,d3)=>{q.position.y+=(d3||.016)*.8;q.material.opacity=.9*(1-e3.t/1.2);return e3.t<1.2})}if(kk>=1){hd.visible=false;return false}}return true})}
   K.impact(.06,1)}
  return true});
 K.at(2.75,()=>{K.pose(foe,{crouch:.55,lean:.3,aR:-.2,aRz:.2,aRf:-.2,aL:-.2,look:0},3)});K.at(3.3,()=>{foe.flags.gone=1});
 dissolve(K,foe,2.9,[0xf0e0a0,0xe8f0ff,0xc8d8f8],1.8,70);return 5.0};
// Frieren: the stone golem (from Frieren vs her Spiegel replica, ep. 25-26, where Frieren raises a giant golem of
// stone). A magic circle spreads under her feet, the ground splits and a golem tears up out of the earth beneath her,
// lifting her on its shoulder; it strides at the enemy while she stands up there and calls Judradjim - purple
// lightning cracking down from her staff - then the golem's lightning-charged fist hammers the ground in front of the
// enemy and the blast throws them across the stage. The golem kneels, she steps down, and it falls apart into rubble.
FIN.frieren=(K,me,foe)=>{const T=K.T,TJ=S3.tj||{},FR=S3.fr||{},PURP=0xb07aff,HOT=0xd8b0ff;foe.flags.fin=1;me.flags.hold=K.now()+7.4;
 const H=me.pos.clone().setY(0),A=foe.pos.clone().setY(0),dh=A.clone().sub(H).setY(0).normalize(),lat=K.V(dh.z,0,-dh.x);
 const tip=()=>FR.tipOf?FR.tipOf(K,me):K.hand(me,'aR').add(K.V(0,.6,0));
 const bolt=(a,b,col,n,w)=>TJ.bolt?TJ.bolt(K,a,b,col,n,w):K.group();
 // ---- the golem: rough stacked stone, moss on its shoulders, two pale slits of mana for eyes ----
 const ST1=0x7c766a,ST2=0x635e54,ST3=0x8e887a,MOSS=0x5d7a3c;const g=K.group(),up=K.group(),parts=[];up.position.y=1.5;g.add(up);
 const blk=(par,w,h,d,c,x,y,z,rx=0,rz=0)=>{const m=K.box(w,h,d,c,x,y,z);m.rotation.x=rx;m.rotation.z=rz;m.castShadow=true;par.add(m);parts.push(m);return m};
 const legs=[-1,1].map(s=>{const L=K.group();L.position.set(s*.45,1.5,0);g.add(L);blk(L,.62,1.25,.62,ST2,0,-.62,0);blk(L,.7,.28,.95,ST1,0,-1.36,.1);blk(L,.5,.3,.5,ST3,0,-.15,0);return L});
 blk(g,1.3,.5,.85,ST2,0,1.62,0);
 blk(up,1.85,1.45,1.1,ST1,0,1.05,0);blk(up,1.2,.7,.2,ST2,0,1.15,.6,0,.05);blk(up,.7,.35,.12,ST3,-.35,.55,.58,0,-.1);blk(up,1.5,.6,.9,ST2,0,.2,0);
 blk(up,.72,.62,.7,ST2,0,2.05,.15);for(const s of [-1,1]){const e=K.box(.17,.06,.04,0xcfe8ff,s*.16,2.08,.51);e.castShadow=false;up.add(e);parts.push(e)}
 const arms=[-1,1].map(s=>{blk(up,.85,.8,.85,ST3,s*1.2,1.6,0,0,s*.1);blk(up,.6,.1,.6,MOSS,s*1.2,2.03,0);const P=K.group();P.position.set(s*1.25,1.55,0);up.add(P);
  blk(P,.56,1.0,.56,ST2,0,-.6,0);const F=K.group();F.position.y=-1.15;P.add(F);blk(F,.62,.9,.62,ST1,0,-.42,0);blk(F,.78,.72,.8,ST3,0,-1.0,.03);return [P,F]});
 // weathered detail: every block a little askew and its own shade, smaller stones bulging out of the body, dark cracks,
 // moss on the tops and head
 {const R=(i)=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};let n=0;for(const m of parts.slice()){if(m.geometry&&m.geometry.parameters&&m.geometry.parameters.width>.3&&m.material.color&&m.material.color.getHex()!==MOSS){m.material=m.material.clone();m.material.color.offsetHSL(0,0,(R(n)-.5)*.06);m.rotation.y+=(R(n+7)-.5)*.12;m.rotation.z+=(R(n+3)-.5)*.08}n++}
  for(const [par,x,y,z,w] of [[up,.62,1.3,.5,.34],[up,-.55,.85,.52,.3],[up,.2,.45,.48,.26],[up,-.75,1.55,.3,.3],[up,.85,.9,-.4,.3],[up,0,1.55,-.52,.36],[legs[0],.2,-.5,.3,.22],[legs[1],-.2,-.9,.3,.22]])blk(par,w,w*.8,w*.7,[ST3,ST2,0x6e695e][Math.floor(Math.abs(x*10))%3],x,y,z,.2,.3);
  for(const [x,y,l,r] of [[-.3,1.25,.5,.6],[.35,.7,.4,-.4],[.05,1.45,.35,.1],[-.6,.5,.3,-.8]]){const c=K.box(.035,l,.02,0x2a2620,x,y,.56);c.rotation.z=r;c.castShadow=false;up.add(c);parts.push(c)}
  blk(up,.5,.12,.4,MOSS,-.05,2.4,.1);blk(up,.9,.1,.5,MOSS,.3,1.79,-.25);blk(up,.25,.3,.08,0x4e6a32,.8,1.4,.56);for(const L of legs)blk(L,.3,.2,.1,MOSS,.1,-1.2,.38)}
 const riderPt=()=>{up.updateMatrixWorld(true);return up.localToWorld(K.V(1.22,2.09,0))};
 // the golem stands up beside her (her under its right shoulder) and faces the enemy itself, so it walks straight at them
 let G0=H.clone().addScaledVector(lat,-1.22),dg=dh.clone();for(let i=0;i<2;i++){dg=A.clone().sub(G0).setY(0).normalize();G0=H.clone().addScaledVector(K.V(dg.z,0,-dg.x),-1.22)}
 const gap=Math.max(0,G0.distanceTo(A)-2.7),G1=G0.clone().addScaledVector(dg,Math.min(1.8,gap)),latg=K.V(dg.z,0,-dg.x);
 g.position.copy(G0).setY(-4.3);g.rotation.y=Math.atan2(dg.x,dg.z);g.visible=false;
 // ---- the spell: Frieren raises her staff, a pale magic circle opens round her feet ----
 K.pose(me,{aR:-2.5,aRz:.15,aRf:-.2,aL:-.5,aLz:-.4,look:.1},1.4);camZoom(K,.2,1.4,.9,.64);
 {const c=K.group();const r1=new T.Mesh(new T.RingGeometry(1.1,1.2,40),K.BM(0xcfe8ff,.75)),r2=new T.Mesh(new T.RingGeometry(.7,.76,6),K.BM(0xcfe8ff,.65)),r3=new T.Mesh(new T.RingGeometry(1.5,1.54,48),K.BM(0xa8d0ff,.5));
  for(const r of [r1,r2,r3]){r.rotation.x=-Math.PI/2;r.material.depthWrite=false;r.castShadow=false;c.add(r)}c.position.copy(G0).setY(.04);c.scale.setScalar(.02);
  K.add(c,(e,dt)=>{c.scale.setScalar(Math.max(.02,easeOut(clamp01(e.t/.35))*1.3));r2.rotation.z+=(dt||.016)*1.5;r3.rotation.z-=(dt||.016)*.8;const o=e.t>1.4?Math.max(0,1-(e.t-1.4)/.4):1;r1.material.opacity=.75*o;r2.material.opacity=.65*o;r3.material.opacity=.5*o;return e.t<1.8})}
 // ---- the golem tears up out of the ground under her, lifting her on its shoulder ----
 K.at(.55,()=>{g.visible=true;cracks(K,G0,10,3.2);K.impact(.1,1.8);crater(K,G0,1.7,0x3e3830,[0x6a6058,0x5a5048,0x7a7064],1,.5);chunks(K,G0.clone().add(K.V(0,.3,0)),12,[ST1,ST2,0x5a5048],4,.24)});
 let phase=0;const rideT0=.55;
 K.add(g,(e,dt)=>{const t=e.t;dt=Math.min(dt||.016,.05);
  if(t>=.55&&t<1.75){const k=easeOut(clamp01((t-.55)/1.1));g.position.y=lerp(-4.3,0,k);up.rotation.x=lerp(.35,0,k);if(Math.random()<.5)K.dust(G0.clone().add(K.V((Math.random()-.5)*2,.05,(Math.random()-.5)*2)),1,.3,0x8a8070,.9)}
  if(t>=1.75)g.position.y=0;
  // two heavy strides toward the enemy, the arms swinging against the legs
  if(t>=1.95&&t<3.0){const k=clamp01((t-1.95)/1.05);g.position.x=lerp(G0.x,G1.x,ease(k));g.position.z=lerp(G0.z,G1.z,ease(k));const sw=Math.sin(k*Math.PI*2)*.38*(gap>.2?1:0);
   legs[0].rotation.x=sw;legs[1].rotation.x=-sw;arms[0][0].rotation.x=-sw*.6;arms[1][0].rotation.x=sw*.3;up.rotation.z=Math.sin(k*Math.PI*2)*.04;
   const ph=Math.floor(k*2);if(gap>.2&&ph!==phase&&k<.99){phase=ph;K.impact(.06,1.2);K.dust(g.position.clone().addScaledVector(latg,phase%2?.45:-.45).setY(.05),4,.35,0x8a8070,.9)}}
  if(t>=3.0&&t<3.1){legs[0].rotation.x=legs[1].rotation.x=0;arms[0][0].rotation.x=arms[1][0].rotation.x=0;up.rotation.z=0}
  // the hammer: the left arm swings up overhead (body leaning back), then the whole upper body drives it down
  if(t>=4.0&&t<4.38){const k=ease(clamp01((t-4.0)/.38));arms[0][0].rotation.x=lerp(0,-2.75,k);arms[0][1].rotation.x=lerp(0,-.4,k);up.rotation.x=lerp(0,-.18,k)}
  if(t>=4.38&&t<4.56){const k=clamp01((t-4.38)/.18);const kk=k*k;arms[0][0].rotation.x=lerp(-2.75,-.65,kk);arms[0][1].rotation.x=lerp(-.4,0,kk);up.rotation.x=lerp(-.18,.45,kk);g.position.y=-.2*kk;legs[0].rotation.x=-.35*kk;legs[1].rotation.x=.25*kk}
  if(t>=4.56&&t<5.2){arms[0][0].rotation.x=-.65;up.rotation.x=.45}
  // straightens up, then kneels to let her down
  if(t>=5.2&&t<5.7){const k=ease(clamp01((t-5.2)/.5));up.rotation.x=lerp(.45,.3,k);arms[0][0].rotation.x=lerp(-.65,-.2,k);g.position.y=lerp(-.2,-.4,k);legs[0].rotation.x=lerp(-.35,-.55,k);legs[1].rotation.x=lerp(.25,.4,k)}
  // stays solid until the crumble takes its stones
  return !g.userData.gone});
 // Frieren rides the shoulder from the moment it rises until she steps down
 K.at(rideT0,()=>{me.vel.set(0,0,0);K.add(K.group(),()=>{const p=riderPt();p.y=Math.max(0,p.y);me.pos.copy(p);me.o.position.copy(p);me.vel.set(0,0,0);return !g.userData.off})});
 K.at(1.2,()=>K.pose(me,{aR:-.9,aRz:.1,aRf:-.5,aL:-.25,aLz:-.2,crouch:.15,look:-.2},1.6));
 // ---- Judradjim from the shoulder: four great bolts of purple lightning crack down into the enemy ----
 K.at(2.9,()=>K.pose(me,{aR:-2.4,aRz:-.1,aRf:-.15,aL:-.4,aLz:-.5,look:-.15},.7));K.at(3.55,()=>K.pose(me,{aR:-1.5,aRz:-.05,aRf:-.1,aL:-.3,aLz:-.3,look:-.25},2.0));
 for(let i=0;i<6;i++)K.at(2.95+i*.08,()=>{const a=tip(),b=a.clone().add(K.V((Math.random()-.5)*2.4,Math.random()*1.4,(Math.random()-.5)*2.4));const bl=bolt(a,b,PURP,6,.08);K.add(bl,(e)=>{bl.visible=Math.sin(e.t*70)>-.3;return e.t<.12})});
 for(let i=0;i<4;i++)K.at(3.5+i*.15,()=>{const a=tip().add(K.V(0,.35,0)),c=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,0));const bl=bolt(a,c,HOT,10,.26),bc=bolt(a,c,0xffffff,10,.09);K.add(bl,(e)=>{bl.visible=Math.sin(e.t*60)>-.2;return e.t<.2});K.add(bc,(e)=>{bc.visible=bl.visible;return e.t<.2});
  K.impact(.08,1.6);K.ring(K.chest(foe),PURP,.9,.2,.6);K.scorch(A.clone().addScaledVector(lat,(Math.random()-.5)*.6).setY(.03),.45,0x1c1626,.7);
  K.pose(foe,i%2?{lean:-.35,aR:-.6,aRz:.9,aL:-.6,aLz:-.9,crouch:.2,look:.3}:{lean:-.2,aR:-1.2,aRz:.3,aL:-.3,aLz:-.6,crouch:.3,look:.35},.3);
  // the charge runs down into the golem's raised arm as well
  const f0=arms[0][1].localToWorld(K.V(0,-1,0));const b2=bolt(a,f0,PURP,6,.07);K.add(b2,(e)=>{b2.visible=Math.sin(e.t*70)>-.3;return e.t<.12})});
 K.at(3.45,()=>K.lamp(PURP,(e)=>e.t<1.6&&[K.chest(foe),e.t<.1?0:e.t<1.1?.9:Math.max(0,.9-(e.t-1.1)*2)],1.1));
 // lightning crawling over the stone fist while it is held overhead
 K.at(4.0,()=>K.add(K.group(),(e)=>{if(e.t<.55&&Math.random()<.6){arms[0][1].updateMatrixWorld(true);const c=arms[0][1].localToWorld(K.V(0,-1,0)),a=c.clone().add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2));const bl=bolt(a,c,HOT,4,.06);K.add(bl,(e2)=>e2.t<.07)}return e.t<.6}));
 // ---- the hammer lands in front of the enemy: crater, lightning bursting out along the cracks, enemy blown away ----
 K.at(4.56,()=>{arms[0][1].updateMatrixWorld(true);const P=arms[0][1].localToWorld(K.V(0,-1,0)).setY(0);K.impact(.18,2.6);crater(K,P,1.9,0x2e2a26,[0x6a6058,0x5a5048,0x7a7064],1.2,.25);cracks(K,P,14,4.2);
  chunks(K,P.clone().add(K.V(0,.2,0)),16,[0x6a6058,0x5a5048,0x7a7064],5,.26);K.dust(P.clone().setY(.1),14,.5,0x8a8070,1.4);K.ring(P.clone().setY(.15),PURP,1.6,.3,.5);
  for(let i=0;i<7;i++){const a=i/7*6.28+Math.random()*.4,b=P.clone().add(K.V(Math.cos(a)*(1.6+Math.random()*1.2),.05,Math.sin(a)*(1.6+Math.random()*1.2)));const bl=bolt(P.clone().setY(.08),b,HOT,6,.08);K.add(bl,(e)=>{bl.visible=Math.sin(e.t*60)>-.2;return e.t<.22})}
  const away=A.clone().sub(P).setY(0);if(away.lengthSq()<.01)away.copy(dg);away.normalize();const E=A.clone().addScaledVector(away,2.6).setY(.12);
  fly(K,foe,0,.7,k=>A.clone().lerp(E,k).setY(.12+Math.sin(k*Math.PI)*1.1),{spin:-1.2,lie:1,land:p=>{K.dust(p.clone().setY(.08),8,.35,0x8a8070);K.impact(.07,1.3)}})});
 // ---- she steps down from the kneeling golem ----
 K.at(5.75,()=>{g.userData.off=1;const p0=me.pos.clone(),p1=G1.clone().addScaledVector(latg,2.8).addScaledVector(dg,-.4).setY(0);K.pose(me,{crouch:.2,aR:-.6,aRz:.2,aL:-.3,aLz:-.3},.4);
  carry(K,me,0,.45,k=>{const p=p0.clone().lerp(p1,k);p.y=lerp(p0.y,0,k*k)+Math.sin(k*Math.PI)*.35;return p});K.at(.45,()=>{K.dust(p1.clone().setY(.05),3,.25,0x8a8070,.8);K.pose(me,{aR:-.3,aRz:.1,aRf:-.4,look:.1},3)})});
 // ---- the golem falls apart: every stone drops and settles as rubble ----
 K.at(6.35,()=>{g.updateMatrixWorld(true);const C=g.position.clone();for(const m of parts){if(!m.parent)continue;K.s.fxRoot.attach(m);const out=m.position.clone().sub(C).setY(0);if(out.lengthSq()<.01)out.set(Math.random()-.5,0,Math.random()-.5);out.normalize();
   // never toward Frieren standing beside it: stones on her side fall back in, away from her
   const tw=out.dot(latg);if(tw>0)out.addScaledVector(latg,-1.6*tw).normalize();
   const sz=new T.Box3().setFromObject(m).getSize(K.V());debris(K,m,out.multiplyScalar(.6+Math.random()*1.1).add(K.V(0,.6+Math.random()*1.2,0)),K.V((Math.random()-.5)*4,(Math.random()-.5)*2,(Math.random()-.5)*4),{half:Math.min(sz.x,sz.y,sz.z)/2})}
  g.userData.gone=1;K.impact(.08,1.5);K.dust(C.clone().setY(.1),12,.6,0x8a8070,1.5)});
 return 7.2};
// Ichigo: Mugetsu (vs Aizen, ep. 309-310). He becomes Final Getsuga Tensho, raises the lengthened black blade and cuts
// down once. One ragged black slice of darkness leaves the blade and runs along the ground through the enemy and off
// the edge of the screen, tendrils licking off its edges, black pillars rising in it (the owner 12-14: a slice that cuts the
// area in two, not half the screen; the picture is never warped or stretched). Under it the land is torn apart the way
// the Serious Punch tears it (the owner: "copy the same style of destruction as saitama", no zoom-out): a scoured black
// swath widening down the line, heaped torn ground along both lips, everything standing in the fan ripped loose and
// thrown away. When the darkness drains away (it fades where it is, it does not close up) the scar is left for good,
// the enemy lying in it at the far end; in Yukio's game the wireframe tower in the line is sliced through and the
// floating blocks rain down. Then the form drains away.
FIN.ichigo=(K,me,foe)=>{const f=fwd(K,me),T=K.T;me.flags.hold=K.now()+7.1;const A=foe.pos.clone(),home=me.pos.clone();
  const C=1.3;me.mugStay=1.5;me.mugFin=1;mvRun(K,me,foe,'mugetsu',1.5);camZoom(K,C-.1,1.45,.45,.6);
  const sd=K.V(f.z,0,-f.x),S0=home.clone().addScaledVector(f,.85).setY(0),rest=A.clone().addScaledVector(f,5.3).setY(.12);
  // ---- the slice: drawn in the frame pass along the ground line of the cut (no shift: nothing is warped) ----
  K.at(C+.02,()=>{const P0=S0.clone(),P1=A.clone().addScaledVector(f,4).setY(0);let fb=null;
   const W=.15,o={a:P0,b:P1,a0:-.02,front:-.02,w:0,shift:0,on:0,t:0};
   K.add(K.group(),(e)=>{const t=e.t,grow=ease(clamp01(t/.3));Object.assign(o,{on:t<2.1?ease(clamp01(t/.2)):Math.max(0,1-(t-2.1)/.7),front:-.02+3.2*grow,w:W*(.55+.45*ease(clamp01(t/.18))),t:ST().t});
    if(!fb&&!S3.cut(o))fb=cutFallback(K);if(fb){const s=ST(),a=P0.clone().project(s.cam),b=P1.clone().project(s.cam),asp=s.cv.clientWidth&&s.cv.clientHeight?s.cv.clientWidth/s.cv.clientHeight:16/9;let dx=(b.x-a.x)*asp,dy=b.y-a.y;const L=Math.hypot(dx,dy)||1;cutFallbackDraw(K,fb,{...o,p:[(a.x+1)/2,(a.y+1)/2],d:[dx/L,dy/L]},asp)}
    if(t>=2.8){if(fb)fb.visible=false;else S3.cut(null);return false}return true})});
  // the black breaks up: flakes peel off along the line of the cut and drift up
  K.at(C+1.95,()=>{for(let i=0;i<46;i++)K.at(i*.016,()=>{const p=S0.clone().addScaledVector(f,.5+Math.random()*9).addScaledVector(sd,(Math.random()-.5)*2).setY(.2+Math.random()*1.2);const m=K.box(.08+Math.random()*.1,.08+Math.random()*.1,.02,0x050507);m.material=K.BM(0x050507,.9);m.castShadow=false;const v=K.V((Math.random()-.5)*.5,.6+Math.random()*.7,(Math.random()-.5)*.5);
    K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt||.016);m.rotation.z+=(dt||.016)*3;m.rotation.y+=(dt||.016)*2;m.material.opacity=.9*Math.max(0,1-e.t/1.3);return e.t<1.3})})});
  // ---- inside the black: the enemy is carried off along the cut and thrown down at the far end ----
  fly(K,foe,C+.12,.55,k=>A.clone().lerp(rest,easeOut(k)).setY(.12+Math.sin(k*Math.PI)*.9),{spin:-5*Math.sign(f.z),lie:1});
  K.at(C+.7,()=>{K.pose(foe,{lean:-.2,look:-.5,aR:.9,aRz:.8,aL:.9,aLz:-.8,lL:-.15,lR:.1},8)});
  // ---- the land under the cut torn apart down the whole line, Serious Punch style: a wider fan, a black-scoured floor,
  // lips of the stage's own ground; no overcast, no camera pull-back ----
  seriousWave(K,S0.clone(),f,C+.05,{sky:false,zoom:false,w0:1.5,wk:.5,hs:.12,wind:0x16121c,floor:[0x0c0a10,0x120f16,0x0a090c],lip:[...rocks(),rocks()[0],rocks()[2]]});
  // in Yukio's game the real wireframe tower standing in the line of the cut is sliced through on a slant and its top
  // slides off and topples away, and the floating pixel blocks over the cut lose their footing and rain down
  K.at(C+.55,()=>sliceTower(K,S0,f));
  K.at(C+1.7,()=>{if(ST().groundId!=='xcution')return;for(let i=0;i<9;i++)K.at(i*.09,()=>{const p=S0.clone().addScaledVector(f,2+Math.random()*7).addScaledVector(sd,(Math.random()-.5)*3).setY(3.2+Math.random()*1.5);chunks(K,p,1,[0x2aff6a,0x8a5aff,0x3aa0ff,0x1e2a24][i%4],1,.42)})});
  // he holds the Final Getsuga form until the black has gone, then it drains away from him (see MV.mugetsu)
  return 5.6};
// the same black cut drawn as a camera-space strip, for stages without the frame pass (look layer off): no split, just
// the ragged blade of darkness along the line
function cutFallback(K){const T=K.T,N=48,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*6*3),3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0x030305,transparent:true,opacity:.97,depthTest:false,depthWrite:false}));m.renderOrder=995;m.frustumCulled=false;m.castShadow=false;m.userData.N=N;K.add(m,()=>m.visible);return m}
function cutFallbackDraw(K,m,o,asp){const s=ST(),cam=s.cam,N=m.userData.N,hw=(cam.right-cam.left)/cam.zoom,hh=(cam.top-cam.bottom)/cam.zoom,P=m.geometry.attributes.position.array;
 const dir=K.V(0,0,-1).applyQuaternion(cam.quaternion);m.position.copy(cam.position).addScaledVector(dir,(cam.near||.1)+.6);m.quaternion.copy(cam.quaternion);
 const toV=(a,c)=>{const ux=o.p[0]+(o.d[0]*a-o.d[1]*c)/asp,uy=o.p[1]+(o.d[1]*a+o.d[0]*c);return [cam.left/cam.zoom+ux*hw,cam.bottom/cam.zoom+uy*hh]};let j=0;
 const wid=a=>{const pr=Math.min(1,Math.max(0,(a-o.a0)/.4))*Math.min(1,Math.max(0,(o.front-a)/.3));return o.w*pr*(1+.24*Math.sin(a*23+s.t*4))};
 for(let i=0;i<N;i++){const a0=o.a0+i/N*3.2,a1=o.a0+(i+1)/N*3.2,w0=wid(a0),w1=wid(a1);const A0=toV(a0,-w0),B0=toV(a0,w0),A1=toV(a1,-w1),B1=toV(a1,w1);for(const [x,y] of [A0,B0,A1,B0,B1,A1]){P[j++]=x;P[j++]=y;P[j++]=0}}
 m.geometry.attributes.position.needsUpdate=true;m.material.opacity=.97*o.on;m.visible=true}
// Yukio's game world: the stage's own wireframe tower nearest the line of a cut (dark block + glowing edge bars) is
// sliced on a slant; the part above the cut slides down the slant and topples off, the stump stays with its edges
function sliceTower(K,S0,f){const w=ST().world,Bs=[];w.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&o.material.color&&o.material.color.getHex()===0x10161a)Bs.push(o)});
 let B=null,bd=1e9;for(const b of Bs){const q=b.position.clone().sub(S0).setY(0);const al=q.dot(f);if(al<6)continue;const off=Math.abs(q.clone().addScaledVector(f,-al).length());if(off<bd){bd=off;B=b}}if(!B)return;
 const P=B.geometry.parameters,c=B.position.clone(),bot=c.y-P.height/2,cut=bot+P.height*.45;const lines=[];w.traverse(o=>{if(o!==B&&o.isMesh&&o.material&&o.material.transparent&&Math.abs(o.position.x-c.x)<=P.width/2+.06&&Math.abs(o.position.z-c.z)<=P.depth/2+.06)lines.push(o)});
 [B,...lines].forEach(o=>o.visible=false);const sd=K.V(f.z,0,-f.x);
 const half=(y0,y1)=>{const g=K.group();const h=y1-y0;g.add(K.box(P.width,h,P.depth,0x10161a,0,h/2,0));for(const sx of [-1,1])for(const sz of [-1,1]){const e=K.box(.05,h,.05,0x3aff7a,sx*P.width/2,h/2,sz*P.depth/2);e.material=K.BM(0x3aff7a,.9);e.castShadow=false;g.add(e)}
  for(const yy of [0,h])for(const s2 of [-1,1]){const a=K.box(P.width,.05,.05,0x3aff7a,0,yy,s2*P.depth/2),b=K.box(.05,.05,P.depth,0x3aff7a,s2*P.width/2,yy,0);a.material=b.material=K.BM(0x3aff7a,.9);a.castShadow=b.castShadow=false;g.add(a,b)}g.position.set(c.x,y0,c.z);return g};
 const low=half(bot,cut);K.add(low,()=>true);const top=half(cut,bot+P.height);K.add(top,()=>true);top.position.y=cut;
 // the cut line glows green across both faces for a moment
 const gl=K.box(P.width+.1,.06,P.depth+.1,0x3aff7a);gl.material=K.BM(0x8affb0,.95);gl.position.set(c.x,cut,c.z);K.add(gl,(e)=>{gl.material.opacity=.95*Math.max(0,1-e.t/1.2);return e.t<1.2});
 const p0=top.position.clone(),ax=sd.clone();let v=0,ang=0,landed=0;
 K.add(K.group(),(e,dt)=>{dt=dt||.016;if(e.t<.35){top.position.copy(p0).addScaledVector(f,.25*e.t/.35);return true}
  // over the edge: it tips away along the cut and drops, pivoting on its far bottom edge until it lies on the ground
  v+=dt*3.2;ang=Math.min(Math.PI/2,ang+v*dt);top.quaternion.setFromAxisAngle(ax,-ang*Math.sign(1));top.position.copy(p0).addScaledVector(f,.25+Math.sin(ang)*(cut-bot)*.6);top.position.y=Math.max(0,cut-(cut-bot+.1)*Math.min(1,ang/(Math.PI/2)));
  if(ang>=Math.PI/2&&!landed){landed=1;K.impact(.08,1.6);K.dust(top.position.clone().setY(.1),10,.5,0x2a3a30,1.6);for(let i=0;i<8;i++)chunks(K,top.position.clone().setY(.4),1,[0x3aff7a,0x10161a,0x2a5a3a][i%3],2.4,.3)}return !landed})}
// Levi: the Beast Titan cut to pieces (Levi's ambush in the forest, season 3): he fires his anchors into the Titan and
// spirals up round its body in two whirling loops, blades out, every pass opening a cut that sprays steam; at the top
// he comes over the shoulders and takes the nape. The Titan's legs go and it crashes down on its side, pouring steam.
const leviBeastFinish=(K,me,foe)=>{const f=fwd(K,me),LV=S3.lev,home=me.pos.clone(),C=foe.pos.clone().setY(0),H=(foe.h||3.4);me.flags.hold=K.now()+4.4;const sd=K.V(f.z,0,-f.x);
 const R=1.7,T0=.2,TL=1.5;foe.flags.fin=1;
 K.at(T0,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/TL);const R0=Math.hypot(home.x-C.x,home.z-C.z),kb=Math.min(1,k/.2),eb=kb*kb*(3-2*kb),a=Math.atan2(home.x-C.x,home.z-C.z)+k*Math.PI*4,r=R0+(R*(1-.35*k)-R0)*eb;// the gear pulls him in from where he stood onto the orbit (no jump onto it)
   me.pos.set(C.x+Math.sin(a)*r,H*.86*easeOut(k),C.z+Math.cos(a)*r);me.o.position.copy(me.pos);me.vel.set(0,0,0);
   {let dy=a+Math.PI/2-me.face;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const kt=Math.min(1,k/.12);me.o.rotation.y=me.face+dy*kt*kt*(3-2*kt)}me.pose.lean=.5;me.pose.crouch=.3;me.pose.aR=-1.2;me.pose.aRz=1.2;me.pose.aL=-1.2;me.pose.aLz=-1.2;
   if(Math.floor(e.t*7)!==Math.floor((e.t-.016)*7)){const p=foe.pos.clone().add(K.V(Math.sin(a)*R*.4,me.pos.y,Math.cos(a)*R*.4));if(LV&&LV.steam)LV.steam(K,p,6,.22);K.impact(.02,.6);
     // every pass leaves a cut on him: a long red gash across the fur where the blades went by, steaming, all the way up
     // his body as Levi spirals higher (the owner 12-11: slices all along the Beast Titan)
     if(!foe.userData)foe.userData={};const bb=foe.userData.bbx||(foe.userData.bbx=new K.T.Box3().setFromObject(foe.o)),rw=Math.min(bb.max.x-bb.min.x,bb.max.z-bb.min.z)*.36;
     const y=Math.max(.5,Math.min(H*.9,me.pos.y)),cp=foe.pos.clone().add(K.V(Math.sin(a)*rw,y,Math.cos(a)*rw));for(let j=0;j<2;j++){const g=K.box(.75,.05,.03,j?0x6a0a12:0xc8102e);g.castShadow=false;g.position.copy(cp).add(K.V(0,j*.07,0));g.rotation.order='YXZ';g.rotation.y=a+Math.PI/2;g.rotation.z=(Math.random()-.5)*.6;foe.o.attach(g)}
     S3.tj&&S3.tj.spray&&S3.tj.spray(K,cp,0xc8102e,.5)}return k<1}));
 if(LV&&LV.smear){LV.smear(K,me,'R',T0,T0+TL,0xeef6ff,1,.25);LV.smear(K,me,'L',T0,T0+TL,0xeef6ff,1,.25)}
 // the nape: over the shoulders and one cross cut behind the head
 const nape=foe.pos.clone().addScaledVector(f,.5).setY(H*.84);
 K.at(T0+TL,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.25);me.pos.lerpVectors(a,nape.clone().add(K.V(0,.5,0)),k);me.pos.y+=Math.sin(k*Math.PI)*.6;me.o.position.copy(me.pos);me.o.rotation.x=-k*Math.PI*2*Math.sign(f.z);return k<1})});
 K.at(T0+TL+.27,()=>{me.o.rotation.x=0;Object.assign(me.pose,{aR:-2.6,aRz:.3,aL:-2.6,aLz:-.3,lean:.4});K.impact(.12,2);if(LV&&LV.steam)LV.steam(K,nape,16,.3);K.ring(nape,0xf4f2ee,.9,.25,.6)});
 K.at(T0+TL+.42,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.6);me.pos.lerpVectors(a,home,k);me.pos.y=a.y*(1-k)+Math.sin(k*Math.PI)*1.2;me.o.position.copy(me.pos);{if(e.y0==null)e.y0=me.o.rotation.y;let dy=me.face-e.y0;dy=Math.atan2(Math.sin(dy),Math.cos(dy));const kk=Math.min(1,k/.7);me.o.rotation.y=e.y0+dy*kk*kk*(3-2*kk)}if(k>=1){me.pos.y=0;me.o.rotation.y=me.face;for(const n of ['lean','crouch','aR','aRz','aL','aLz'])delete me.pose[n]}return k<1})});
 // the fall: the knees go first, then it topples sideways (across the screen) and lies there steaming
 K.at(T0+TL+.5,()=>K.pose(foe,{crouch:.35,lean:.2,look:-.3,aR:.3,aL:.3},4));
 // as it goes over the arms swing out in front (not folded under it, propping the body up off the field - the owner 12-12)
 K.at(T0+TL+1.0,()=>{const p0={...foe.pose};K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.6));Object.assign(foe.pose,{crouch:lerp(p0.crouch||0,.08,k),lean:lerp(p0.lean||0,.15,k),aR:lerp(p0.aR||0,-1.35,k),aL:lerp(p0.aL||0,-1.55,k),aRz:lerp(p0.aRz||0,.2,k),aLz:lerp(p0.aLz||0,-.2,k),aRf:lerp(p0.aRf||0,-.3,k),aLf:lerp(p0.aLf||0,-.2,k),lL:lerp(p0.lL||0,-.2,k),lR:lerp(p0.lR||0,.15,k)});return e.t<30})});
 topple(K,foe,T0+TL+.9,sd,.85,{shake:.2,amp:3,dust:16,dcol:0x6a5a48,land:()=>{const p=foe.pos.clone().addScaledVector(sd,H*.5);cracks(K,p.setY(0),8,3);steam(K,foe.pos.clone().addScaledVector(sd,H*.4),4.5,2.4)}});
 return T0+TL+2.6};
// Only the Beast Titan has the original steaming nape takedown. A regular KO
// is a short two-pass ODM spin: blades rake across both sides, then Levi lands and
// the defeated fighter drops a beat later. No wound particles on this version.
FIN.levi=(K,me,foe)=>{
 if(foe.fig==='beast')return leviBeastFinish(K,me,foe);
 const LV=S3.lev,T=K.T,start=me.pos.clone().setY(0),c=foe.pos.clone().setY(0),f=fwd(K,me),side=K.V(f.z,0,-f.x),height=Math.min(2.3,foe.h||1.7),o0=me.o;
 const flank=c.clone().addScaledVector(f,.55).addScaledVector(side,1.13).setY(.63),other=c.clone().addScaledVector(f,.83).addScaledVector(side,-1.17).setY(.34);
 const land=start.clone().lerp(c,.29).addScaledVector(side,-.38).setY(0),look=()=>Math.atan2(foe.pos.x-me.pos.x,foe.pos.z-me.pos.z);
 me.hop=null;me.vel.set(0,0,0);me.flags.hold=K.now()+2.20;foe.hop=null;foe.vel.set(0,0,0);foe.flags.fin=1;foe.flags.gone=1;
 const along=(a,b,h,t,d,dir)=>{
  K.at(t,()=>K.add(K.group(),e=>{if(me.o!==o0)return false;const k=clamp01(e.t/d),u=smooth01(k);me.pos.lerpVectors(a,b,u);me.pos.y+=Math.sin(k*Math.PI)*h;me.o.position.copy(me.pos);me.vel.set(0,0,0);
   const v=b.clone().sub(a).setY(0),yaw=dir?look():Math.atan2(v.x,v.z);
   if(!dir){
    const flyAxis=v.normalize().setY(.16*Math.cos(k*Math.PI)).normalize();
    const travel=new T.Quaternion().setFromUnitVectors(K.V(0,1,0),flyAxis);
    const turns=t<.5?2:1.5;
    const roll=new T.Quaternion().setFromAxisAngle(flyAxis,(t<.5?1:-1)*Math.PI*2*turns*k);
    travel.premultiply(roll);
    const upright=new T.Quaternion().setFromAxisAngle(K.V(0,1,0),yaw);
    me.o.quaternion.copy(upright.slerp(travel,smooth01(k/.17)*smooth01((1-k)/.21)));
   }else me.o.rotation.set(Math.sin(k*Math.PI)*.20,yaw,-Math.sin(k*Math.PI)*.16);
   return k<1;}));
 };
 const slash=(t,sign,dy=0,scale=1)=>{
  K.at(t,()=>{
   const g=K.group(),pts=[],mat=K.BM(0xb9ddfb,.82);mat.depthWrite=false;mat.side=T.DoubleSide;mat.toneMapped=false;
   const core=K.BM(0xf3fbff,.93);core.depthWrite=false;core.side=T.DoubleSide;core.toneMapped=false;
   for(let i=0;i<=18;i++){const u=i/18*2-1;pts.push(c.clone().addScaledVector(side,u*1.04*scale).addScaledVector(f,.37+sign*u*.33).setY(height*(.65+sign*u*.24*scale)+dy-u*u*.08));}
   for(const [width,m] of [[.17,mat],[.056,core]]){
    const P=[],I=[];
    for(let i=0;i<pts.length;i++){const p=pts[i],v=width*Math.sin(Math.PI*i/(pts.length-1));P.push(p.x,p.y-v,p.z,p.x,p.y+v,p.z);if(i<pts.length-1)I.push(i*2,i*2+2,i*2+1,i*2+1,i*2+2,i*2+3);}
    const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(P,3));geom.setIndex(I);
    const mesh=new T.Mesh(geom,m);mesh.castShadow=false;g.add(mesh);
   }
   g.userData.leviKO='slash';K.add(g,e=>{const k=e.t/.26;mat.opacity=.82*(1-k);core.opacity=.93*(1-k*k);return k<1;});
   if(scale===1)K.impact(.025,sign>0?.55:.80);
  });
 };
 const cable=(anchor,t,d,hip)=>LV.wire(K,()=>me.o===o0?LV.hip(K,me,hip):null,()=>anchor,t,d);
 cable(flank.clone().addScaledVector(f,.68).setY(height*1.10),.055,.50,1);
 cable(other.clone().addScaledVector(f,.51).setY(height*.93),.49,.50,-1);
 K.pose(me,{crouch:.22,lean:.18,aR:-1.6,aRf:-.46,aRz:.33,aL:-1.5,aLf:-.4,aLz:-.28},.19);
 K.at(.16,()=>K.pose(me,{crouch:.18,lean:.54,aR:-1.76,aRz:1.16,aRf:-.5,aL:-.53,aLz:-.35,aLf:-.9,lL:-.61,lR:-.24,sw:2.14,swl:2.75},.37));
 K.at(.54,()=>K.pose(me,{crouch:.12,lean:.42,aR:-.49,aRz:.42,aRf:-.8,aL:-1.82,aLz:-1.05,aLf:-.41,lL:-.22,lR:-.64,sw:2.75,swl:2.17},.37));
 K.at(.94,()=>K.pose(me,{crouch:.33,lean:.31,aR:-.65,aRz:.52,aL:-.61,aLz:-.58,lL:-.39,lR:.21,sw:2.69,swl:2.7},.37));
 K.at(1.32,()=>K.pose(me,{lean:.045,crouch:.09,aR:-.31,aRz:.38,aRf:-.35,aL:-.40,aLz:-.38,aLf:-.39,sw:2.77,swl:2.77},.60));
 along(start,flank,.29,.13,.41,false);along(flank,other,.26,.53,.40,false);
 along(other,land,.11,.95,.35,true);
 LV.smear(K,me,'R',.22,.54,0xe5f6ff,.90,.17);LV.smear(K,me,'L',.60,.92,0xe5f6ff,.90,.17);
 slash(.32,1,-.32,.72);slash(.41,1);slash(.47,-1,.24,.80);
 slash(.62,-1,-.25,.81);slash(.74,-1);slash(.82,1,.12,.85);
 K.at(.74,()=>K.pose(foe,{lean:.20,crouch:.12,aR:-.57,aL:-.52},.41));
 K.at(1.02,()=>K.pose(foe,{lean:.39,crouch:.36,aR:-1.22,aL:-1.34},.72));
 topple(K,foe,1.19,f.clone().addScaledVector(side,.28),.46,{shake:.045,amp:.83,dust:4,dcol:0x918575});
 K.at(1.32,()=>{me.o.rotation.set(0,look(),0);});
 return 1.95;
};
// Jinwoo: Igris broken at the end of the Job Change trial. A last Mutilation flurry; the Bloodred Commander drops to
// one knee, sword planted, and bows; his armour goes dark as he sinks into the black pool spreading under him - and
// at Jinwoo's word ("Arise") he rises again behind Jinwoo as a shadow soldier, kneeling to his new liege.
FIN.jinwoo=(K,me,foe)=>{const f=fwd(K,me),JW=S3.jw;const d=MV.mutilation?MV.mutilation(K,me,foe)||.55:.55;me.flags.hold=K.now()+5;
 K.at(d+.2,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0)});hold(K,foe,d+.2,1.6,{crouch:.55,lean:.35,look:-.45,aR:-.9,aRz:.1,aRf:-.4,aL:-.3,aLz:-.2});
 K.at(d+1.1,()=>{if(JW&&JW.pool)JW.pool(K,foe.pos.clone(),1.1,1.4,0x6a6aff);foe.o.traverse(m=>{if(m.isMesh&&m.material)fadeM(m,1)});
  foe.flags.sinkOK=1;const y0=foe.o.position.y;K.add(K.group(),(e)=>{const k=clamp01(e.t/1.0);foe.o.position.y=y0-(foe.h||1.9)*1.05*k*k;foe.o.traverse(m=>{if(m.isMesh&&m.material&&m.userData.finOwn)for(const x of [].concat(m.material)){if(x.color&&!x.userData.c0){x.userData.c0=x.color.clone()}if(x.userData.c0)x.color.copy(x.userData.c0).lerp(new K.T.Color(0x0a0a14),k)}});if(k>=1)foe.o.visible=false;return k<1})});
 K.at(d+1.6,()=>{K.pose(me,{aR:-1.3,aRz:.4,aRf:-.2,look:.05},4);const Y=S3.view&&S3.view.yaw!=null?S3.view.yaw:Math.PI/4;const p=me.pos.clone().addScaledVector(f,-1.1).add(K.V(Math.cos(Y)*.9,0,-Math.sin(Y)*.9));
  if(JW&&JW.shadowAt){const n=JW.shadowAt(K,'sigris',p,me.pos.clone().addScaledVector(f,.5),2.4,1,0x6a6aff);K.at(.55,()=>{if(n)n.pose={crouch:.55,lean:.35,look:-.4,aR:-.6,aRf:-.6,aL:-.2}})}});
 return d+4.2};
// Ainz: Iä Shub-Niggurath (Overlord S3 ep. 12, the Katze Plains). He lifts the staff; a vast ring of death sweeps
// out over the plain and the souls it takes (pale motes, hundreds of them) stream to four points in the air, where
// black seeds swell and burst, and the Dark Young unfold out of them - black masses the height of a building on five
// hoofed goat legs, a crown of writhing tentacles, wet pink mouths full of teeth all over the trunk. They bleat, the
// ground shakes as they walk in; the nearest rears up and brings its front hooves down on the enemy, driving them into
// the ground in a crater, the others' hooves cratering the plain where they land. Then they sink back into the dark.
function darkYoung(K,S){const T=K.T,g=K.group(),body=K.group();g.add(body);const {surfOf,shell,flush}=S3.zk,acc=new Map();const BL=0x0b090e,BL2=0x16111c,HOOF=0x2a2420;
 shell(K,acc,BL,surfOf(K,[[0,2.0],[.55,2.15],[1.05,2.9],[1.25,3.7],[1.1,4.6],[.85,5.3],[.5,5.8],[0,5.95]],1,1,(p,u,a)=>{const w=Math.sin(a*5+u*13)*.14+Math.sin(a*2-u*6)*.1;p.x*=1+w;p.z*=1+w}),12,16);flush(K,acc,body);
 // the mouths: pink-red, ringed with teeth, opening and closing on their own beat
 const M=[];for(let i=0;i<5;i++){const a=(i/5)*Math.PI*2+.4,y=2.8+(i%3)*.8;const m=K.group();m.position.set(Math.sin(a)*1.18,y,Math.cos(a)*1.18);m.rotation.y=a;
  const lip=K.ball(.34,0xa83a52,0,0,0,1);lip.scale.set(1.1,.7,.35);const inner=K.ball(.26,0x2a0610,0,0,.07,1);inner.scale.set(1,.6,.3);m.add(lip,inner);
  const tg=K.group();for(let k=0;k<8;k++){const ta=k/8*Math.PI*2;const t=K.cyl(.0,.045,.14,0xeee8d8,Math.cos(ta)*.28,Math.sin(ta)*.17,.1,4);t.rotation.z=ta+Math.PI/2;tg.add(t)}m.add(bakedMesh(K,tg))
  const dr=K.cyl(.015,.008,.5,0xd8c8d8,0,-.35,.12,4);dr.material=K.BM(0xd8c8d8,.6);m.add(dr);body.add(m);M.push([lip,inner,i*1.7])}
 // five goat legs, each two thick segments ending in a cloven hoof
 const LG=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/5;const hip=K.V(Math.sin(a)*.55,2.2,Math.cos(a)*.55),knee=K.V(Math.sin(a)*1.45,1.35,Math.cos(a)*1.45),foot=K.V(Math.sin(a)*1.65,.12,Math.cos(a)*1.65);
  const lg=K.group(),lp=K.group();const seg=(A,B,r1,r2)=>{const d=B.clone().sub(A),c=K.cyl(r2,r1,d.length(),BL,0,0,0,8);c.position.copy(A).lerp(B,.5);c.quaternion.setFromUnitVectors(K.V(0,1,0),d.normalize());c.receiveShadow=false;lp.add(c)};
  seg(hip,knee,.34,.26);seg(knee,foot,.24,.16);lp.add(K.ball(.28,BL2,knee.x,knee.y,knee.z,1));
  for(const sx of [-1,1]){const h=K.box(.16,.24,.3,HOOF);h.position.copy(foot).add(K.V(Math.cos(a)*sx*.09,-.02,-Math.sin(a)*sx*.09));h.rotation.y=a;lp.add(h)}
  lg.add(bakedMesh(K,lp));body.add(lg);LG.push([lg,a])}
 // the crown of tentacles: chains of tapering segments that writhe
 const TN=[];for(let i=0;i<11;i++){const a=i/11*Math.PI*2,root=K.group();root.position.set(Math.sin(a)*.45,5.6,Math.cos(a)*.45);root.rotation.set(Math.cos(a)*.7,0,-Math.sin(a)*.7);body.add(root);let par=root;const segs=[];
  for(let k=0;k<6;k++){const L=.55-k*.05,r=.16-k*.022;const j=K.group();j.position.y=k?(.55-(k-1)*.05):0;par.add(j);const c=K.cyl(Math.max(.02,r-.02),r,L,k%2?BL:BL2,0,L/2,0,6);c.receiveShadow=false;c.castShadow=k<3;j.add(c);segs.push(j);par=j}TN.push([segs,i*1.3])}
 g.scale.setScalar(S);g.userData.upd=(t,open)=>{TN.forEach(([sg,ph])=>sg.forEach((j,k)=>{j.rotation.x=Math.sin(t*1.6+ph+k*.6)*.32;j.rotation.z=Math.cos(t*1.3+ph*1.4+k*.5)*.3}));
  M.forEach(([l,inn,ph])=>{const o=.6+.4*Math.max(open||0,(Math.sin(t*2.2+ph)+1)/2);l.scale.y=.7*o;inn.scale.y=.6*o})};g.userData.body=body;g.userData.legs=LG;return g}
// a real tree knocked over: it pivots on its roots, speeds up as it goes (a falling pole), lands, bounces once and its
// crown crushes flat on the side it lands on; roots tear up a clod of earth and dust puffs out along the trunk
function fellTree(K,t,dir,push){if(t.userData.down)return;t.userData.down=1;const T=K.T,h=t.userData.h||10,yaw=Math.atan2(dir.x,dir.z);t.rotation.order='YXZ';t.rotation.set(0,yaw,0);
 const cones=t.children.filter(c=>c.userData.r);const base=t.position.clone(),lift=t.userData.dead?.15:.3;let th=.02,w=push||.5,b=0;const end=Math.PI/2-.04;
 if(!t.userData.noRoots){K.dust(base.clone().setY(.2),5,.4,0x4a3a2a,.8);chunks(K,base.clone().setY(.15),5,[0x3a2e24,0x4a3a2a,0x2a2a1e],1.6,.16,dir.clone().negate().setY(.8),true)}
 K.add(K.group(),(e,dt)=>{dt=Math.min(dt||.016,.05);if(b<2){w+=1.5*9.8/h*Math.sin(th)*dt;th+=w*dt;if(th>=end){th=end;if(b===0){w=-w*.18;b=1;K.impact(.04,.8);const n=h>3?6:2,ds=Math.min(.5,h*.08),dc=t.userData.noRoots?0xb8b4c0:0x6a6050;for(let i=0;i<n;i++){const q=base.clone().addScaledVector(dir,h*(.25+i*(.65/n)));K.dust(q.setY(.15+ds*.4),h>3?3:1,ds,dc,h>3?1.2:.5)}}else{b=2}}}
  const u=clamp01((th-1.0)/(end-1.0));t.rotation.x=th;t.position.copy(base).setY(lift*Math.sin(th));cones.forEach(c=>{c.scale.z=1-.5*u;c.position.z=-c.userData.r*.5*u;c.updateMatrix()});t.updateMatrix();t.updateMatrixWorld(true);return b<2||e.t<.2})}
// the stage's trees within reach of a big body (centre p, radius R): each falls away from it (and along its stride)
function shoveTrees(K,TR,p,R,mv){for(const t of TR){if(t.userData.down)continue;const v=t.position.clone().sub(p).setY(0),d=v.length();if(d>R+.35)continue;const dir=v.normalize();if(mv)dir.addScaledVector(mv,1.2);dir.setY(0).normalize();const h=t.userData.h||10,tip=t.position.clone().addScaledVector(dir,h);if(Math.abs(tip.x)>14.5&&tip.x*dir.x>0)dir.x*=-1;if(Math.abs(tip.z)>14.5&&tip.z*dir.z>0)dir.z*=-1;fellTree(K,t,dir,.6+(R-d)*.15)}}
FIN.ainz=(K,me,foe)=>{const f=fwd(K,me),T=K.T,sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0);me.flags.hold=K.now()+6.6;const O=S3.ovl;const TR=[];ST().world.children.forEach(o=>{if(o.userData.tag==='tree')TR.push(o)});
  K.pose(me,{aR:-2.5,aRz:.25,aRf:-.15,aL:-.6,aLz:-.5,aLf:-.4,look:.25,lean:-.08},2.5);camZoom(K,.3,3.7,1.8,.86);
  if(O&&O.mcircle){const c=O.mcircle(K,1.8,0x9a6aff,{op:.7});c.rotation.x=-Math.PI/2;c.position.copy(me.pos).setY(.05);O.showCircle(K,c,.1,3.2,.5)}
  // the ring of death rolls out across the plain
  K.at(.5,()=>{const r=new T.Mesh(new T.RingGeometry(.92,1,64),K.BM(0x1a0a24,.6));r.rotation.x=-Math.PI/2;r.material.depthWrite=false;r.castShadow=false;r.position.copy(me.pos).setY(.07);K.add(r,(e)=>{const k=easeOut(clamp01(e.t/1.3));r.scale.setScalar(.5+k*24);r.material.opacity=.6*(1-k*k);return e.t<1.3})});
  // where the Dark Young will stand: the stomper right behind the enemy, three more spread out behind
  const S=2.3,D=[[A.clone().addScaledVector(f,1.5*S),S],[A.clone().addScaledVector(f,9).addScaledVector(sd,7),S*.9],[A.clone().addScaledVector(f,10).addScaledVector(sd,-7.5),S*1.05],[A.clone().addScaledVector(f,15).addScaledVector(sd,1),S*1.15]];
  // the souls: pale motes rising off the whole plain, streaming into four seeds
  K.at(.7,()=>{for(let i=0;i<90;i++)K.at(i*.012,()=>{const tgt=D[i%4][0].clone().setY(3.4*D[i%4][1]);const a=Math.random()*6.28,r=5+Math.random()*12;const p0=me.pos.clone().add(K.V(Math.cos(a)*r,.1,Math.sin(a)*r));const m=K.box(.07,.07,.07,0xc8ffe0);m.material=K.BM(0xc8ffe0,.8);m.castShadow=false;const mid=p0.clone().lerp(tgt,.5).setY(2+Math.random()*2);
   K.add(m,(e)=>{const k=clamp01(e.t/.9);const q1=p0.clone().lerp(mid,k),q2=mid.clone().lerp(tgt,k);m.position.copy(q1.lerp(q2,k));m.material.opacity=.8*(k<.9?1:(1-k)/.1);return k<1})})});
  // the seeds swell, pulse and burst; the Dark Young unfold out of them
  const DY=[];D.forEach(([p,sc],i)=>{const t0=1.6+i*.07;K.at(t0,()=>{const sp=K.ball(1,0x08060a,0,0,0,2);sp.position.copy(p).setY(3.4*sc);sp.castShadow=false;sp.receiveShadow=false;K.add(sp,(e)=>{const k=clamp01(e.t/.8);sp.scale.setScalar(Math.max(.01,(.2+k*1.3)*sc*(1+Math.sin(e.t*12)*.05*k)));shoveTrees(K,TR,p,(.2+k*1.3)*sc,null);if(e.t>.9)sp.scale.multiplyScalar(Math.max(.01,1-(e.t-.9)/.15));return e.t<1.05})});
   K.at(t0+.9,()=>{const g=darkYoung(K,sc);g.position.copy(p);g.rotation.y=Math.atan2(-f.x,-f.z)+(i-1.5)*.25;g.scale.setScalar(.01);DY[i]=g;K.dust(p.clone().setY(.2),14,.8,0x2a2030,2);
    for(let k=0;k<10;k++){const s=K.box(.2,.2,.2,0x0b090e);s.position.copy(p).setY(3.4*sc);const v=K.V(Math.random()-.5,Math.random()*.6,Math.random()-.5).normalize().multiplyScalar(4);K.add(s,(e,dt)=>{v.y-=9.8*(dt||.016);s.position.addScaledVector(v,dt||.016);return s.position.y>0})}
    K.add(g,(e)=>{const k=easeOut(clamp01(e.t/.7));g.scale.setScalar(Math.max(.01,sc*k));g.userData.upd(e.t,e.t>.8&&e.t<1.6?1:0);if(e.t<3.9)shoveTrees(K,TR,g.position,1.85*g.scale.x,g.userData.mv);
     if(e.t>3.9){const q=clamp01((e.t-3.9)/.7);if(!g.userData.mats){g.userData.mats=[];g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.transparent=true;g.userData.mats.push(m.material)}})}
      g.userData.mats.forEach(x=>x.opacity=1-q);if(Math.random()<.6){const pf=K.glow(.6*sc,0x0b090e,.5);pf.castShadow=false;pf.position.copy(g.position).add(K.V((Math.random()-.5)*2*sc,Math.random()*5*sc,(Math.random()-.5)*2*sc));K.add(pf,(e2,d2)=>{pf.position.y+=(d2||.016)*1.2;pf.scale.setScalar(1+e2.t);pf.material.opacity=.5*(1-e2.t/1.4);return e2.t<1.4})}}return e.t<4.65})})});
  // they walk in: each step a hoof comes down and the ground shakes
  [[2.9,1],[3.1,2],[3.3,3],[3.15,0]].forEach(([t,i])=>K.at(t,()=>{const g=DY[i];if(!g)return;const st=g.position.clone(),to=st.clone().addScaledVector(f,-2.4*(i?1:.0));g.userData.mv=f.clone().negate();K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.6));g.position.x=lerp(st.x,to.x,k);g.position.z=lerp(st.z,to.z,k);g.userData.body.position.y=Math.abs(Math.sin(k*Math.PI))*.25;return k<1});K.at(.6,()=>{if(i){K.impact(.05,1.2);crater(K,to.clone().addScaledVector(f,-1.6*S).setY(0),1.2,0x3a3430,rocks())}})}));
  // the nearest rears and stamps the enemy into the ground
  K.at(2.6,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);K.pose(foe,{look:.7,lean:-.35,aR:-1.2,aRz:.6,aL:-1.2,aLz:-.6,crouch:.2},6)});
  K.at(3.2,()=>{const g=DY[0];if(!g)return;const b=g.userData.body,ax=sd.clone();const piv=K.V(0,0,0);K.add(K.group(),(e)=>{const t=e.t;let ang=t<.55?-.42*ease(t/.55):t<.72?-.42+.5*clamp01((t-.55)/.17):.08-.08*clamp01((t-.72)/.4);
    b.quaternion.setFromAxisAngle(K.V(1,0,0).applyAxisAngle(K.V(0,1,0),0),ang);b.rotation.set(ang,0,0);return t<1.2})});
  K.at(3.92,()=>{K.impact(.22,3.4);crater(K,A.clone(),2.4,0x2e2a26,rocks());cracks(K,A,12,5);chunks(K,A.clone().setY(.2),12,rocks(),4,.26);K.dust(A.clone().setY(.2),18,.6,0x6a6050,2);haze(K,A.clone().setY(.4),0x6a6050,8,3,2);
   fly(K,foe,0,.12,k=>A.clone().setY(lerp(.9,.02,k)),{lie:1})});
  K.at(4.1,()=>{foe.pos.y=-.04;foe.o.position.copy(foe.pos)});
  return 6.2};
// Denji: Chainsaw Man rips through Katana Man and hurls him flat across the street, spinning, into the corrugated
// iron side of the rail shed; the panels he hits tear off round him, he slides down the dented wall and slumps there
// the stage's own scenery by tag (set on the ground builders), so finishers break what is really there
const sceneTag=(tag)=>{const w=ST().world;let r=null;if(w)w.traverse(o=>{if(!r&&o.userData&&o.userData.tag===tag)r=o});return r};
// the tagged scenery piece nearest a point (several houses, trees... share a tag)
const sceneNear=(tag,p)=>{const w=ST().world;let r=null,bd=1e9;if(w)w.traverse(o=>{if(o.userData&&o.userData.tag===tag){const d=o.position.clone().setY(0).distanceTo(p.clone().setY(0));if(d<bd){bd=d;r=o}}});return r};
// Denji: the chainsaw rip sends Katana Man across the street into the front of the parked car; the car rolls back with
// him pinned in the deep dent he made in its front; he stays there, slumped, and cannot get up
// sever(K,foe,keys,f): cuts whole limbs (b.aL / b.aR ...) off at the joint. Each limb leaves the body in world space and
// flies off on its own (spinning, falling under gravity, bouncing on the road and settling flat with a pool of blood);
// the body keeps an empty stand-in bone so poses still work, and a raw red stump cap stays on the shoulder.
function sever(K,foe,keys,f){const b=foe.b;if(!b)return;foe.o.updateMatrixWorld(true);const Q=K.T.Quaternion;
 keys.forEach((key,i)=>{const a=b[key];if(!a||!a.parent)return;const pr=a.parent,lp=a.position.clone(),sd=key.endsWith('L')?-1:1;
  const sh=a.getWorldPosition(K.V());K.s.fxRoot.attach(a);a.traverse(m=>{if(m.isMesh)m.castShadow=true});
  const dm=K.group();dm.position.copy(lp);dm.visible=false;pr.add(dm);const df=K.group();df.visible=false;dm.add(df);b[key]=dm;if(b[key+'f'])b[key+'f']=df;
  const cap=K.ball(.07,0x8a0e14,0,0,0,1);cap.position.copy(lp);cap.scale.set(1,.45,1);pr.add(cap);
  if(S3.dn&&S3.dn.bloodBurst)S3.dn.bloodBurst(K,sh,12,f);
  const side=K.V(f.z,0,-f.x).multiplyScalar(sd*(1.2+Math.random()*.4)),v=side.addScaledVector(f,.5).add(K.V(0,2.6+i*.4,0)),w=K.V(5*sd,1.5,-4*sd);
  let rest=0,flat=null,bounced=0;const bx=new K.T.Box3();
  K.add(K.group(),(e,dt)=>{dt=Math.min(dt||.016,.05);
   if(!rest){v.y-=9.8*dt;a.position.addScaledVector(v,dt);a.rotation.x+=w.x*dt;a.rotation.y+=w.y*dt;a.rotation.z+=w.z*dt;
    if(Math.random()<.5)S3.dn&&S3.dn.bloodBurst&&S3.dn.bloodBurst(K,a.getWorldPosition(K.V()),1);
    a.updateMatrixWorld(true);bx.setFromObject(a);if(bx.min.y<.01&&v.y<0){a.position.y+=.01-bx.min.y;bounced++;
     if(Math.abs(v.y)>1.4){v.y=-v.y*.3;v.x*=.55;v.z*=.55;w.multiplyScalar(.5);K.dust(K.V(a.position.x,.05,a.position.z),3,.16)}
     else{rest=1;const yaw=Math.atan2(v.x||sd,v.z||1);const e2=new K.T.Euler(Math.PI/2,yaw,0,'YXZ');flat=new Q().setFromEuler(e2);a.userData.q0=a.quaternion.clone();a.userData.t0=e.t}}}
   else if(flat){const k=ease(clamp01((e.t-a.userData.t0)/.25));a.quaternion.slerpQuaternions(a.userData.q0,flat,k);a.updateMatrixWorld(true);bx.setFromObject(a);a.position.y+=.012-bx.min.y;
    if(k>=1){flat=null;const pool=new K.T.Mesh(new K.T.CircleGeometry(.24,11),K.M(0x6a0a12));pool.castShadow=false;pool.rotation.x=-Math.PI/2;pool.position.set(a.position.x,.012,a.position.z);pool.scale.setScalar(.05);
     K.add(pool,(e3)=>{pool.scale.setScalar(.05+.95*easeOut(clamp01(e3.t/1.2)));return true})}}
   return true})})}
FIN.denji=(K,me,foe)=>{const f=fwd(K,me);const d=MV.chainsaw_rip?MV.chainsaw_rip(K,me,foe)||1.22:1.22;const A=foe.pos.clone(),car=sceneTag('car');
 // he throws both arm blades up crossed in front of his face to stop the saw; the saw rips on up through his middle and
 // carries straight through both upper arms at the shoulder - his arms come off, blades and all, and fly apart (the owner 12-11)
 hold(K,foe,.5,.74,{aR:-1.45,aRz:-.55,aRf:-1.1,aL:-1.45,aLz:.55,aLf:-1.1,lean:-.12,crouch:.12,look:.1});
 K.at(d+.03,()=>sever(K,foe,['aR','aL'],f));
 if(!car){
  // no car here: the saw keeps ripping up through him and the revving blades shove him back across the ground, heels
  // ploughing, blood spraying from the stumps; the saw tears out, his knees give and he keels over sideways in his
  // blood and stays down
  const B=A.clone().addScaledVector(f,1.7).setY(0),sdv=K.V(f.z,0,-f.x),S=S3.dn;
  hold(K,foe,d+.05,.65,{crouch:.18,lean:-.4,look:-.55,aR:.2,aRz:.9,aL:.2,aLz:-.9,lL:-.3,lR:.25});
  driveBack(K,foe,d+.05,.65,B,{furrow:0x2a1416,tick:(k)=>{if(S&&S.bloodBurst&&Math.random()<.25)S.bloodBurst(K,K.chest(foe),.6)}});
  K.at(d+.15,()=>{if(S&&S.sawSparks)S.sawSparks(K,K.chest(foe),6)});
  K.at(d+.72,()=>{K.impact(.1,1.8);cracks(K,B,5,1.3,0x2a0c0e);if(S&&S.bloodBurst)S.bloodBurst(K,K.chest(foe),1)});
  kneelFall(K,foe,d+.78,sdv,{kneel:.4,wait:.35,fall:.5,dcol:0x3a3a46,keep:30,pose:{crouch:.6,lean:.5,look:-.55,aR:-.05,aRz:.12,aRf:0,aL:-.05,aLz:-.12,aLf:0,lL:-1.05,lR:.45}});
  K.at(d+2.1,()=>{const pool=new K.T.Mesh(new K.T.CircleGeometry(.5,14),K.M(0x6a0a12));pool.castShadow=false;pool.rotation.x=-Math.PI/2;pool.position.copy(foe.pos).addScaledVector(sdv,.7).setY(.011);pool.scale.setScalar(.05);K.add(pool,(e)=>{pool.scale.setScalar(.05+.95*easeOut(clamp01(e.t/1.4)));return true})});
  return d+2.6}
 const c0=car.position.clone(),ax=K.V(0,0,1).applyQuaternion(car.quaternion).setY(0).normalize();
 // the car's nose is the end that faces the fight
 const nose=A.clone().sub(c0).dot(ax)>0?ax.clone():ax.clone().negate();const bump=c0.clone().addScaledVector(nose,2.15+.45).setY(.05);
 fly(K,foe,d,.42,k=>A.clone().setY(.6).lerp(bump,easeOut(k)).add(K.V(0,Math.sin(k*Math.PI)*.45,0)),{tick:(k)=>{foe.o.rotation.y=Math.atan2(nose.x,nose.z)+(1-k)*2.4;foe.o.rotation.x=-.3*k}});
 K.at(d+.42,()=>{foe.o.rotation.set(-.6,Math.atan2(nose.x,nose.z),0);K.impact(.14,2.4);const S=S3.dn;if(S&&S.sawSparks)S.sawSparks(K,bump,8);
  // the bonnet and grille crumple where his back hits (dark creases, a sprung headlight), glass in the windscreen cracks
  const P=c0.clone().addScaledVector(nose,2.16).setY(.62);for(let i=0;i<5;i++){const cr=K.box(.5+Math.random()*.5,.03,.03,0x3a0c0e);cr.position.set(0,.86,1.6+(Math.random()-.5)*.6).applyEuler(car.rotation);cr.rotation.y=(Math.random()-.5)*1.2;cr.castShadow=false;car.add(cr);cr.position.set((Math.random()-.5)*1.1,.865,(nose.dot(ax)>0?1:-1)*(1.7+Math.random()*.4))}
  for(let i=0;i<6;i++){const cr=K.box(.02,.02,.32+Math.random()*.3,0xd8e8f0);cr.castShadow=false;cr.rotation.x=(Math.random()-.5)*2;cr.rotation.y=(Math.random()-.5);car.add(cr);cr.position.set((Math.random()-.5)*1.2,1.13+(Math.random()-.5)*.25,(nose.dot(ax)>0?1:-1)*(.91+.025))}
  chunks(K,P.clone().setY(.66),5,[0xfff0d0,0xd8e8f0,0x8a1e22],1.4,.06);
  // the car rolls back with him on it, wheels turning, rocking on its springs, and comes to rest
  const wheels=car.children.filter(m=>m.geometry&&m.geometry.type==='CylinderGeometry');const back=nose.clone().negate();
  K.add(K.group(),(e)=>{const t=Math.min(e.t,.7),x=.5*(1-Math.pow(1-t/.7,2));car.position.copy(c0).addScaledVector(back,x);car.rotation.x=(nose.z>0?1:-1)*Math.sin(Math.min(1,e.t/1.5)*Math.PI*2)*.035*Math.exp(-e.t*2);
   wheels.forEach(w=>{w.rotation.x=-x/.32*(nose.z>0?1:-1);w.updateMatrix()});car.updateMatrix();car.updateMatrixWorld(true);{foe.pos.copy(bump).addScaledVector(back,x+.16*clamp01(e.t/.15));foe.o.position.copy(foe.pos)}return e.t<1.6})});
 // he is driven into the grille so hard the front folds in round him: a deep dent with torn, buckled edges; he stays
 // pinned in it, slumped, arms flung over the bonnet, and does not get up
 K.at(d+.42,()=>{let body=null,bv=0;car.traverse(m=>{if(m.isMesh&&m.geometry.type==='BoxGeometry'){m.geometry.computeBoundingBox();const z=m.geometry.boundingBox.getSize(K.V());const v=z.x*z.y*z.z;if(v>bv){bv=v;body=m}}});const BC=body?body.material.color.getHex():0x8a1e22;
  const sz=nose.dot(ax)>0?1:-1,fz=sz*2.16,D=K.group();D.position.set(0,0,fz);car.add(D);
  D.add(K.box(.9,.55,.06,0x1a1a1e,0,.6,-sz*.05));
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=.5+(i%3)*.06;const p=K.box(.22+(i%2)*.1,.06,.08,i%3?BC:0x2a2a2e,Math.cos(a)*r*.95,.55+Math.sin(a)*r*.6,-sz*.02);p.rotation.set(sz*(.3+(i%2)*.4)*Math.sin(a),0,a+Math.PI/2+(i%2?.4:-.3));D.add(p)}
  for(let i=0;i<4;i++){const g=K.box(.05,.3,.03,0x2a2a2e,-.3+i*.2,.42,sz*.01);g.rotation.z=(i-1.5)*.35;g.rotation.x=sz*.5;D.add(g)}
  D.traverse(m=>{if(m.isMesh){m.castShadow=false}});car.updateMatrixWorld(true)});
 K.at(d+.42,()=>{const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.25));if(e.t>1.2){foe.pos.copy(bump).addScaledVector(nose.clone().negate(),.5+.16);foe.o.position.copy(foe.pos);return false}return true})});
 hold(K,foe,d+.42,.8,{crouch:.28,lean:-.35,look:-.85,aR:.35,aRz:1.25,aRf:-.3,aL:.3,aLz:-1.2,aLf:-.2,lL:-.15,lR:.3});
 // out cold: his body peels off the crumpled grille, his knees give on the wet road and he keels over onto his side
 // (the brow blade lies flat along the road instead of spearing into it) and stays there, arm blades limp (the owner 12-11: no trying to get up, no legs folded through him)
 K.at(d+1.22,()=>{const r0=foe.o.rotation.x,p0=foe.pos.clone(),p1=p0.clone().addScaledVector(nose,.6).setY(0);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.3));foe.o.rotation.x=lerp(r0,0,k);foe.pos.copy(p0).lerp(p1,k);foe.o.position.copy(foe.pos);return k<1})});
 kneelFall(K,foe,d+1.24,K.V(nose.z,0,-nose.x),{kneel:.4,wait:.3,fall:.5,dcol:0x3a3a46,pose:{crouch:.6,lean:.5,look:-.55,aR:-.05,aRz:.12,aRf:0,aL:-.05,aLz:-.12,aLf:0,lL:-1.05,lR:.45}});
 // once down he stays exactly in the pose he fell in (no straightening out on the ground afterwards)
 K.at(d+2.4,()=>K.add(K.group(),(e)=>{Object.assign(foe.pose,{crouch:.6,lean:.5,look:-.55,aR:-.05,aRz:.12,aRf:0,aL:-.05,aLz:-.12,aLf:0,lL:-1.05,lR:.45});return e.t<8}));
 return d+3.2};
// Maomao: the dust explosion (she fills the storehouse with flour dust and lights it): the pale cloud rolls out over
// Suirei and catches in one soft orange swell; the blast lifts her sideways, rolling, through the timber palisade
// of the fort - the boards snap and fly - and she comes down on her side in the yard beyond
// Maomao: the dust explosion blows Suirei back across the courtyard into the fortress's own red gate; the wooden leaves
// burst inward off their hinges into boards, and she ends up sprawled in the broken gateway (the stone wall round it is
// far too thick for a body to break, so the gate is the one thing that gives)
FIN.maomao=(K,me,foe)=>{const f=fwd(K,me);const d=MV.dust_explosion?MV.dust_explosion(K,me,foe)||1.6:1.6;const A=foe.pos.clone(),gate=sceneTag('gate');
 if(!gate){
  // no gate here: the swell of the blast lifts her off her feet and slams her down on her back in the scorched ground,
  // she skids on through the dirt and lies there, smoke curling off her
  K.at(d,()=>K.scorch(A.clone().setY(.02),1.4,0x2a1e14,.8,60));
  const L1=A.clone().addScaledVector(f,1.8),L2=A.clone().addScaledVector(f,2.5);
  slamDown(K,foe,d,.6,A.clone().setY(.9),L1,{h:1.1,r:.8,cracks:5,len:1.4,shake:.1,amp:1.8,dcol:0x9a8a74});
  K.at(d+.62,()=>{const a=foe.pos.clone(),b=L2.clone().setY(.12),u=b.clone().sub(a).setY(0).normalize();let last=a.clone();K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.45));foe.pos.copy(a).lerp(b,k);foe.o.position.copy(foe.pos);
   if(foe.pos.distanceTo(last)>.1){const m=K.box(.5,.02,foe.pos.distanceTo(last)+.05,0x2a2218);m.castShadow=false;m.position.copy(last).lerp(foe.pos,.5).setY(.013);m.rotation.y=Math.atan2(u.x,u.z);K.decal(m);last.copy(foe.pos);K.dust(foe.pos.clone().setY(.06),1,.2,0x9a8a74,.6)}return k<1})});
  for(let i=0;i<10;i++)K.at(d+1.1+i*.22,()=>K.dust(K.chest(foe).add(K.V(0,.1,0)),1,.18,0x4a4440,.5));
  return d+2.4}
 gate.updateMatrixWorld(true);const G=gate.position.clone(),gn=K.V(0,0,1).applyQuaternion(gate.quaternion).setY(0).normalize();const into=A.clone().sub(G).dot(gn)>0?gn.clone().negate():gn.clone();
 const face=G.clone().addScaledVector(into,-.06).setY(1.0),rest=G.clone().addScaledVector(into,.3).setY(.12);const u=face.clone().sub(A).setY(0).normalize();
 camZoom(K,d,1.3,.7,.9);let hit=0;fly(K,foe,d,.62,k=>{const p=A.clone().setY(.9).lerp(face,k);p.y+=Math.sin(k*Math.PI)*.9;return p},{tick:(k)=>{foe.o.rotation.y=Math.atan2(-u.x,-u.z);foe.o.rotation.x=-.5*k;Object.assign(foe.pose,{aR:.5,aL:.5,aRz:1.3,aLz:-1.3,lean:-.4,look:-.3,lL:-.5,lR:.2});
  if(!hit&&k>=.98){hit=1;K.impact(.14,2.6);
   // the door leaves give: hidden, replaced by flying boards in the same red, studs pinging off; a ragged strip of each
   // leaf stays on its hinge post
   for(const c of gate.children){const pr=c.geometry&&c.geometry.parameters;if(pr&&(pr.height>2.5||(pr.width<.06&&pr.height<.06)))c.visible=false}
   for(const sd of [-1,1]){const st=K.box(.22,2.1+Math.random()*.4,.1,0x9a2a22);st.position.set(sd*.89,1.1,0);st.rotation.z=sd*.04;gate.add(st);st.updateMatrix();st.updateMatrixWorld(true)}
   for(let i=0;i<16;i++){const w=.16+Math.random()*.12,l=.5+Math.random()*.9;const m=K.box(w,l,.07,i%5?0x9a2a22:0x5a1a14);m.position.copy(G).add(K.V((Math.random()-.5)*1.8,.4+Math.random()*2.2,0).applyQuaternion(gate.quaternion));K.s.fxRoot.add(m);
    debris(K,m,into.clone().multiplyScalar(2.5+Math.random()*3).add(K.V((Math.random()-.5)*.8,.5+Math.random()*2,(Math.random()-.5)*.6)),K.V(Math.random()*10,Math.random()*4,Math.random()*10),{half:.035,dcol:0xd8e0ea})}
   for(let i=0;i<8;i++){const m=K.box(.05,.05,.03,0xd8b04a);m.position.copy(G).add(K.V((Math.random()-.5)*1.6,.5+Math.random()*2,0));K.s.fxRoot.add(m);debris(K,m,into.clone().multiplyScalar(3).add(K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3)),K.V(9,9,9),{half:.025,dust:false})}
   K.dust(G.clone().setY(.6),8,.35,0xd8e0ea,1.2);
   // snow shaken off the gate roof drifts down
   for(let i=0;i<14;i++)K.at(i*.03,()=>{const m=K.box(.05,.05,.05,0xffffff);m.castShadow=false;m.position.copy(G).add(K.V((Math.random()-.5)*2.2,3.1,(Math.random()-.5)*.6));const vx=(Math.random()-.5)*.4;K.add(m,(e,dt)=>{m.position.y-=dt*(.9+Math.random()*.3);m.position.x+=vx*dt;if(m.position.y<.05){m.position.y=.05}return e.t<4})})}}});
 // carried on through the gateway, she skids and comes to rest on her back across the threshold
 fly(K,foe,d+.62,.32,k=>face.clone().lerp(rest,easeOut(k)).setY(lerp(1.0,.12,easeOut(k))),{lie:1,tick:(k)=>{foe.o.rotation.x=-.5-1.07*k},land:(p)=>{K.dust(p.clone().setY(.08),4,.3,0xd8e0ea);K.impact(.05,1)}});
 hold(K,foe,d+.94,6,{crouch:0,lean:0,look:-.3,aR:-.2,aRz:1.2,aL:.1,aLz:-.9,lL:-.25,lR:.3});
 return d+2.2};
// Misaka: the Railgun - the coin leaves at three times the speed of sound: a narrow glowing furrow is torn down the
// yard behind it and Accelerator is carried off his feet along it, down the open line between the tracks, and comes down
// hard in a crater of ballast at the far end (nothing stands in the way on that line, so nothing else breaks)
FIN.misaka=(K,me,foe)=>{const f=fwd(K,me);const d=MV.railgun?MV.railgun(K,me,foe,{big:1})||.95:.95;const W=null;const A=foe.pos.clone(),wp=A.clone().addScaledVector(f,4).setY(1),far=A.clone().addScaledVector(f,7).setY(.12);let hit=0;
 K.at(d,()=>{const s0=me.pos.clone().addScaledVector(f,.8).setY(0);for(let i=0;i<22;i++)K.at(i*.012,()=>{const q=s0.clone().addScaledVector(f,i*.5);const m=K.box(.34,.02,.52,0x2a1a12);m.position.copy(q).setY(.012);m.castShadow=false;m.receiveShadow=false;K.add(m,()=>true);
   const gl=K.box(.16,.02,.52,0xff8a3a);gl.material=K.BM(0xffa040,.9);gl.position.copy(q).setY(.026);gl.castShadow=false;K.add(gl,(e)=>{gl.material.opacity=.8*Math.max(0,1-e.t/.45);return e.t<.45});if(i%2)pebbles(K,q.clone().setY(.1),3,[0x5a4a3a,0x3a2e24],K.V(0,1,0),2);if(i%3==0)chunks(K,q.clone().setY(.08),2,[0x4a3424,0x3a2a1c,0x6a6a70],2.6,.16,K.V(0,1,0).addScaledVector(f,.5))})});
 fly(K,foe,d,.5,k=>A.clone().setY(1).lerp(far.clone().setY(1),Math.min(1,k*1.25)).setY(k<.8?1:lerp(1,.12,(k-.8)/.2)),{spin:-4*Math.sign(f.z),lie:1,tick:(k)=>{if(!hit&&W&&W.gate(foe,f.clone().multiplyScalar(9),.62,{cracks:5},.35)){hit=1;const ring=new K.T.Mesh(new K.T.RingGeometry(.3,.46,16),K.BM(0xffa040,.9));ring.position.copy(wp.clone().addScaledVector(f,-.13));ring.lookAt(wp.clone().addScaledVector(f,-2));ring.castShadow=false;K.add(ring,(e)=>{ring.material.opacity=.9*Math.max(0,1-e.t/3.5);return e.t<3.5})}},
  land:(p)=>{crater(K,p.clone().setY(0),1,0x3a342e,rocks());K.impact(.08,1.6)}});
 return d+1.6};
// Kill la Kill: when Ryuko wins, the loser's clothes burst off in tatters (as Goku Uniforms do when they're beaten):
// every piece of clothing goes skin-coloured and its cloth flies off as scraps that flutter down and settle; plain white
// underwear is left, with small black censor bars where needed
const FEM=new Set(['nui','aura','makima','shalltear','ftitan','suirei','satsuki','ragyo']);
function clothesBurst(K,foe,SK=0xf2d2b8){const T=K.T,b=foe.b||foe.o.userData.b;if(!b||!b.body)return;const skip=new Set();for(const k of ['head','hair'])if(b[k])b[k].traverse(m=>skip.add(m));
 const isSkin=c=>{const h={};c.getHSL(h);return h.h>.02&&h.h<.12&&h.s>.15&&h.s<.75&&h.l>.55&&h.l<.92};const sk=new T.Color(SK);foe.o.updateMatrixWorld(true);
 // the torso itself (the tallest box on the body) sets what is body and what is loose clothing (skirts, capes, coats)
 let tor=null,th=0;for(const m of b.body.children)if(m.isMesh&&m.geometry.type==='BoxGeometry'){const P=m.geometry.parameters;if(P.height>th&&P.width<.9){th=P.height;tor=m}}const TW=tor?tor.geometry.parameters.width:.4,TD=tor?tor.geometry.parameters.depth:.25;
 foe.o.traverse(m=>{if(!m.isMesh||skip.has(m)||!m.material||!m.material.color||m.material.transparent)return;if(isSkin(m.material.color))return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const sz=g.boundingBox.getSize(K.V());if(Math.max(sz.x,sz.y,sz.z)>1.2)return;
  const col=m.material.color.getHex();const loose=m.parent===b.body&&(sz.x>TW*1.3||sz.z>TD*1.6);if(loose)m.visible=false;else{m.material=m.material.clone();m.material.color.copy(sk)}
  const wp=K.V();m.getWorldPosition(wp);for(let i=0;i<2;i++){const sc=K.box(Math.max(.05,sz.x*.6),.012,Math.max(.05,Math.max(sz.y,sz.z)*.5),col);sc.position.copy(wp).add(K.V((Math.random()-.5)*.1,(Math.random()-.5)*.1,(Math.random()-.5)*.1));const v=K.V((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4);const sp=K.V(Math.random()*8,Math.random()*8,Math.random()*8);
   K.add(sc,(e,dt)=>{dt=dt||.016;if(sc.position.y>.02){v.y-=9.8*dt*.35;v.multiplyScalar(1-1.6*dt);sc.position.addScaledVector(v,dt);sc.rotation.x+=sp.x*dt;sc.rotation.y+=sp.y*dt;sc.rotation.z+=sp.z*dt*.3}else{sc.position.y=.012;sc.rotation.x=0;sc.rotation.z=0}return true})}});
 const bb=new T.Box3();if(tor){if(!tor.geometry.boundingBox)tor.geometry.computeBoundingBox();bb.copy(tor.geometry.boundingBox).applyMatrix4(tor.matrix)}
 if(bb.isEmpty())return;const w=bb.max.x-bb.min.x,d=bb.max.z-bb.min.z,y0=bb.min.y,h=bb.max.y-bb.min.y;
 b.body.add(K.box(w+.02,h*.16,d+.02,0xf4f4f0,0,y0+h*.07,0));b.body.add(K.box(w*.5,.05,.012,0x0a0a0a,0,y0+h*.08,bb.max.z+.015));
 if(FEM.has(foe.fig)){b.body.add(K.box(w+.02,h*.13,d+.02,0xf4f4f0,0,y0+h*.68,0));b.body.add(K.box(w*.8,.06,.012,0x0a0a0a,0,y0+h*.68,bb.max.z+.015))}}
// Ryuko: Senketsu's decapitation cut sweeps flat from her sword side across, and Nui goes the way the blade went: her
// clothes burst off in tatters at the cut, and she is hurled across the forecourt into the rope line in front of the
// watching students - the red rope snaps and its ends whip down, the brass posts either side are knocked flat, the
// nearest students stumble back - and she comes down sprawled on the paving under the broken rope
FIN.ryuko=(K,me,foe)=>{const fw=fwd(K,me),T=K.T;const d=MV.decapitation?MV.decapitation(K,me,foe)||.76:.76;K.at(d+.02,()=>clothesBurst(K,foe));const A=foe.pos.clone();
 // the sweep ends out on her far side: the throw follows it (forward and across), to the rope line that way
 const sd=K.V(fw.z,0,-fw.x);const w=ST().world;let rope=null,posts=[],stu=[];w.traverse(o=>{if(!o.isMesh)return;const P=o.geometry.parameters||{};if(o.geometry.type==='BoxGeometry'&&P.width>9&&P.height<.05&&o.material.color.getHex()===0xc8202a)(rope=rope&&Math.abs(rope.position.z-A.z)<Math.abs(o.position.z-A.z)?rope:o);});
 if(!rope){
  // no rope line here: the sweep spins the enemy round with it - stripped bare by the burst - staggering across the
  // ground the way the blade went, the knees go and the body pitches over in the swing's direction and stays down
  const B=A.clone().addScaledVector(sd,.6).addScaledVector(fw,1.2).setY(0),r0=foe.o.rotation.y;
  driveBack(K,foe,d+.04,.7,B,{tick:(k)=>{foe.o.rotation.y=r0+Math.sign(sd.x+sd.z||1)*2.6*easeOut(k)}});
  hold(K,foe,d+.04,.7,{crouch:.2,lean:-.2,look:-.3,aR:.6,aRz:1.1,aL:-.3,aLz:-.9,lL:-.2,lR:.3});
  kneelFall(K,foe,d+.8,sd,{kneel:.35,wait:.3,fall:.5,keep:30,pose:{crouch:.55,lean:.45,look:-.5,aR:-.1,aRz:.3,aL:-.1,aLz:-.3,lL:-1,lR:.45}});
  K.at(d+.9,()=>{if(S3.nui&&S3.nui.cheer)w.traverse(o=>{if(o.isInstancedMesh&&o.userData.crowd)S3.nui.cheer(K,o,null,0)})});
  return d+2.3}
 w.traverse(o=>{if(o.isMesh&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.position.z-rope.position.z)<.05&&o.material.color.getHex()===0xb8a060)posts.push(o);if(o.isInstancedMesh)stu.push(o)});
 const across=K.V(Math.sign(sd.x)||1,0,0);const hx=Math.max(-4.8,Math.min(3.8,A.x+across.x*2.2)),zr=rope.position.z,hit=K.V(hx,.82,zr),toward=Math.sign(zr-A.z),land=K.V(hx+across.x*.3,.12,zr-toward*.55);
 camZoom(K,d,1.25,.8,.8);
 toss(K,foe,d,.85,()=>[A.clone().setY(.9),A.clone().lerp(hit,.45).setY(2.3),hit.clone().setY(1.3),hit.clone().setY(.9),land],{spin:-6.2,lie:1,land:(p)=>{K.dust(p.clone().setY(.08),3,.25,0xe0dce8,.6);K.impact(.06,1.2)}});
 K.at(d+.68,()=>{K.impact(.1,1.6);
  // the rope snaps where she hits it: the two halves swing down from their posts
  rope.visible=false;const x0=rope.position.x-5,x1=rope.position.x+5;for(const [a,b,sg] of [[x0,hx,1],[hx,x1,-1]]){const L=Math.abs(b-a),g=K.group();g.position.set(sg>0?a:b,.82,zr);const seg=K.box(L,.04,.04,0xc8202a,sg*L/2,0,0);g.add(seg);K.world(g);
   K.add(K.group(),(e)=>{const k=e.t;const ang=Math.min(1.2,L>3?.35:1.2)*(1-Math.exp(-k*6))*(1+Math.exp(-k*3)*Math.sin(k*14)*.3);g.rotation.z=-sg*ang;g.updateMatrix();g.updateMatrixWorld(true);return e.t<2})}
  // the posts nearest the hit go over, away from her
  posts.filter(o=>Math.abs(o.position.x-hx)<2.6).forEach(o=>{const base=o.position.clone().setY(0),dir=K.V(Math.sign(o.position.x-hx)||1,0,toward*1.2).normalize();const piv=K.group();piv.position.copy(base);w.add(piv);o.position.set(0,.45,0);o.updateMatrix();piv.add(o);piv.userData.h=.9;piv.userData.dead=1;piv.userData.noRoots=1;fellTree(K,piv,dir,2.2)});
  // the students right behind stumble back a step
  for(const im of stu){const M=new T.Matrix4(),P=K.V(),Q=new T.Quaternion(),S=K.V();const ids=[];for(let i=0;i<im.count;i++){im.getMatrixAt(i,M);M.decompose(P,Q,S);if(Math.abs(P.x-hx)<1.3&&Math.abs(P.z-zr)<1)ids.push([i,P.clone(),Q.clone(),S.clone()])}
   if(ids.length)K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.4));for(const [i,P0,Q0,S0] of ids){const p=P0.clone();p.z+=toward*.45*k;M.compose(p,Q0,S0);im.setMatrixAt(i,M)}im.instanceMatrix.needsUpdate=true;return k<1})}});
 // Nui is down and stays down: the whole crowd erupts - the students along the rope first, from where she fell, then
 // the packed stands - jumping and throwing their arms up (the owner 12-11)
 K.at(d+1.05,()=>{if(!S3.nui||!S3.nui.cheer)return;w.traverse(o=>{if(o.isInstancedMesh&&o.userData.crowd){const near=o.userData.crowd.list.length<100;S3.nui.cheer(K,o,near?K.V(hx,0,zr):null,near?.07:0)}})});
 return d+2.1};
// Luffy: Gear 5, Bajrang Gun (the end of the Kaido fight). If he isn't in Gear 5 yet he awakens first. Then his right
// arm shoots up into the sky, swelling as it stretches - one continuous rubber arm from his shoulder - into a fist the
// size of a house, knuckles, curled fingers and the thumb across them; it hangs over the enemy, comes down and drives
// them into the ground, then the arm snaps back to him.
// A clenched fist built like a real hand (the owner 12-11: "doesn't look like a hand"). Local frame: the punch travels -y
// (the knuckles lead), the back of the hand faces +z, the thumb is on -x. The metacarpals run from the wrist (y .75)
// down to the knuckle row; each finger is three phalanges - the first lies flat across the punching face toward the
// palm, the second folds back up the palm side, the tip tucks into the palm - with dark creases at every joint and a
// gap between fingers; the thumb wraps across the middle phalanges of the index and middle finger.
function bigFist(K,skin,skin2,crease){const g=K.group(),T=K.T;const cr=crease||new T.Color(skin).multiplyScalar(.45).getHex();
 const seg=(a,b,r,col)=>{const A=K.V(...a),B=K.V(...b),d=B.clone().sub(A),L=d.length();const c=K.cyl(r,r*.96,L,col,0,0,0,10);c.position.copy(A).lerp(B,.5);c.quaternion.setFromUnitVectors(K.V(0,1,0),d.normalize());g.add(c);
  const j=K.ball(r*1.0,col,B.x,B.y,B.z,1);g.add(j);return c};
 // the palm/back of the hand: one rounded slab, wider at the knuckles, the wrist end narrower
 const {surfOf,shell,flush}=S3.zk;const acc=new Map();shell(K,acc,skin,surfOf(K,[[0,.78],[.3,.76],[.4,.6],[.46,.32],[.48,.08],[.44,-.02],[0,-.04]],1,.62),8,14);flush(K,acc,g);
 const F=[[-.33,1,.105],[-.11,1.04,.11],[.11,1,.105],[.32,.86,.095]];// x, length scale, radius (index..pinky)
 F.forEach(([x,ls,r],i)=>{const kz=.08;
  g.add(K.ball(r*1.18,skin2,x,-.02,kz,1));// the knuckle
  seg([x,-.06,kz],[x,-.1,kz-.34*ls],r,skin);// proximal: across the punching face toward the palm
  seg([x,-.1,kz-.34*ls],[x,.18*ls,kz-.4*ls],r*.95,skin);// middle: folds back up the palm side
  seg([x,.18*ls,kz-.4*ls],[x,.26*ls,kz-.2*ls],r*.88,skin2);// the tip, tucked into the palm
  // creases: a dark line at each fold and between the fingers
  const c1=K.box(r*1.9,.02,.02,cr);c1.position.set(x,-.115,kz-.34*ls);g.add(c1);
  if(i<3){const gp=K.box(.016,.3,.4,cr);gp.position.set(x+.11,-.02,kz-.2);g.add(gp)}});
 // the thumb: from the side of the palm, wrapping across the index and middle fingers' middle phalanges
 seg([-.46,.42,-.08],[-.4,.14,-.38],.12,skin);seg([-.4,.14,-.38],[-.02,.06,-.5],.11,skin);
 const nail=K.box(.13,.03,.1,skin2);nail.position.set(-.02,.06,-.6);nail.rotation.x=-.2;g.add(nail);
 // the wrist into the forearm
 g.add(K.cyl(.34,.38,.36,skin,0,.9,-.02,12));g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});return g}
FIN.luffy=(K,me,foe)=>{const f=fwd(K,me),s=ST();const R0=rocks();me.flags.hold=K.now()+5;let t0=0;
 if(me.fig!=='luffy_g5'){t0=.9;K.pose(me,{crouch:.1,aL:.35,aR:.35,aLz:-.7,aRz:.7,aLf:-.5,aRf:-.5},.8);K.at(.6,()=>{K.setFig(me,'luffy_g5');K.aura(me,.9,1.3,0xffffff,0xfff4c0)})}
 const SK=0xf0c8a0,SK2=0xf6d6b4;const fist=bigFist(K,SK,SK2);fist.visible=false;const P=foe.pos.clone().setY(0);const FH=(foe.h||1.8);const top=P.clone().add(K.V(0,FH+1.5,0));camZoom(K,t0,1.85,.9,.78);
 const N=22,segs=[];for(let i=0;i<N;i++){const c=K.cyl(1,1,1,SK,0,0,0,14);c.castShadow=true;c.visible=false;segs.push(c)}const arm=K.group(...segs);
 const bez=(a,c,b,u)=>a.clone().multiplyScalar((1-u)*(1-u)).addScaledVector(c,2*u*(1-u)).addScaledVector(b,u*u);
 let fp=null,sc=.15;const lay=()=>{const H=K.hand(me,'aR');const E=fp.clone().add(K.V(0,sc*.95,0)),hgt=Math.max(.6,E.y-H.y);const C1=H.clone().add(K.V(0,Math.min(3.2,hgt*.7),0)),C2=E.clone().add(K.V(0,Math.min(3.2,hgt*.55),0));const pts=[];
   // a cubic whose last control point stands straight above the wrist: the arm comes over and runs straight DOWN into the fist, no kink at the wrist
   for(let i=1;i<=N;i++){const u=i/N,v=1-u;pts.push(H.clone().multiplyScalar(v*v*v).addScaledVector(C1,3*v*v*u).addScaledVector(C2,3*v*u*u).addScaledVector(E,u*u*u))}
  segs.forEach((c,i)=>{const a=i?pts[i-1]:H,b=pts[i];const d=b.clone().sub(a),L=d.length();const r=.11+(sc*.34-.11)*Math.pow(i/N,1.15);c.position.copy(a).lerp(b,.5);c.quaternion.setFromUnitVectors(K.V(0,1,0),d.normalize());c.scale.set(r,L+.04,r);c.visible=true});
  const dn=pts[N-1].clone().sub(pts[N-2]).normalize();const yA=dn.clone().negate();const cp=ST().cam.position.clone().sub(fp).normalize();let zA=cp.clone().negate().addScaledVector(yA,-cp.clone().negate().dot(yA));if(zA.lengthSq()<1e-4)zA.set(0,0,1);zA.normalize();const xA=yA.clone().cross(zA).normalize();
  fist.quaternion.setFromRotationMatrix(new K.T.Matrix4().makeBasis(xA,yA,zA));fist.position.copy(fp).addScaledVector(yA,-.0);fist.scale.setScalar(sc);
  // the arm's last segment runs into the wrist, so arm and fist are one piece
  const wr=fp.clone().addScaledVector(yA,.9*sc);const c=segs[N-1],a0=pts[N-2],d=wr.clone().sub(a0);c.position.copy(a0).lerp(wr,.5);c.quaternion.setFromUnitVectors(K.V(0,1,0),d.clone().normalize());c.scale.y=d.length()+.04;fist.visible=true};
 K.at(t0,()=>{K.pose(me,{aR:-2.95,aRz:.15,aRf:0,aL:-.4,aLz:-.4,crouch:.18,lean:-.15,twist:.3},2.6)});
 K.at(t0+.15,()=>{K.add(arm,(e)=>{const t=e.t;const H=K.hand(me,'aR');
   if(t<.8){const u=easeOut(t/.8);fp=bez(H,H.clone().add(K.V(0,7,0)),top,u);sc=.15+u*2.45}
   else if(t<1.15){fp=top.clone().add(K.V(0,(t-.8)*2.2,0));sc=2.6}
   else if(t<1.32){const u=(t-1.15)/.17;fp=top.clone().add(K.V(0,.77,0)).lerp(P.clone().add(K.V(0,1.15,0)),u*u);if(u>.5&&!e.dn){e.dn=1;fly(K,foe,0,.12,line(foe.pos.clone(),foe.pos.clone().add(K.V(0,-FH*.08,0))),{})}sc=2.6;if(!e.hit&&u>.85){e.hit=1;slam()}}
   else if(t<1.75){fp=P.clone().add(K.V(0,1.15+Math.max(0,t-1.55)*3,0));sc=2.6}
   else{const u=easeOut(clamp01((t-1.75)/.5));fp=P.clone().add(K.V(0,1.75,0)).lerp(H,u);sc=2.6-2.45*u;if(u>=1){segs.forEach(c=>c.visible=false);fist.visible=false;return false}}
   lay();return true});K.add(fist,()=>fist.parent!=null&&(fist.visible||true))});
 const slam=()=>{K.impact(.25,4);fly(K,foe,0,.18,line(foe.pos.clone(),foe.pos.clone().add(K.V(0,-(foe.h||2)*.1,0))),{});
  // the blow drives him down into the crater on buckling knees; once the fist lifts off he pitches over sideways and lies
  // there (the owner 12-11: Kaido must not be left standing)
  foe.flags.sinkOK=1;hold(K,foe,0,30,{crouch:.5,lean:.55,look:.4,aR:-.3,aRz:-1.7,aL:-.9,aLz:-.1});
  topple(K,foe,.5,K.V(f.z,0,-f.x),.75,{ang:Math.PI/2-.08,dust:12,dcol:0x6a5a52,shake:.12,amp:2});K.at(1.35,()=>{foe.flags.sinkOK=0});
  crater(K,P,3.2,0x1a1410,R0);cracks(K,P,14,6);chunks(K,P,30,R0,8,.4);K.flatRing(P.clone().setY(.08),0xf0e8d8,6,.45,.7);
  for(let i=0;i<12;i++)K.at(.04*i,()=>K.dust(P.clone().add(K.V((Math.random()-.5)*6,0,(Math.random()-.5)*6)),3,.45,0xb0a090,1.4))};
 K.at(t0+2.5,()=>K.pose(me,{aR:-.8,aRz:.3,aL:-.8,aLz:-.3,twist:0,crouch:0,lean:-.2},.6));
 return t0+3};

// ================= the rest of the heroes =================
// rock colours of the ground the fight is on, so rubble and walls match the stage
const ROCKS={namek:[0x8a9a6a,0x7a8a5c,0x9aaa7a],onigashima:[0x5a4a44,0x4a3c36,0x6a5a52],mugen:[0x6a5a48,0x5a4a3a,0x7a6a58],war:[0x7a6e62,0x6a5e52,0x8a7e70],eastcity:[0x8a5a48,0x7a4a3a,0x9a7a68],
 granat:[0x8a7458,0x7a6448,0x9a8468],forestcamp:[0x5a5048,0x4a4038,0x6a6058],xcution:[0x4a3a6a,0x3a2a5a,0x5a4a8a],shiganshina:[0x9a9284,0x8a8274,0xaaa294],acity:[0x9a948a,0x7a746a,0xb0a898],
 jobcastle:[0x6a6a72,0x5a5a62,0x7a7a84],valkfield:[0x6a6a5a,0x5a5a4a,0x7a7a6a],rainstreet:[0x4a4a50,0x3a3a40,0x6a4a40],shifort:[0x8a8478,0x7a7468,0x9a9488],railyard:[0x7a7470,0x6a6460,0x8a8480],
 honnouji:[0xa8a094,0x989084,0xb8b0a4],cairo:[0xc8a878,0xb89868,0xd8b888],dc1865:[0x7a4a3a,0x6a3a2e,0x8a5a4a],company8:[0x8a4a3a,0x7a3a2e,0x9a6a5a],malshrine:[0x4a3a32,0x3a2a24,0x5a4a40]};
const rocks=()=>{const s=ST();return ROCKS[s&&s.cfg&&s.cfg.ground]||[0x7a7064,0x6a6058,0x8a8074]};
// the common shape of a finisher: the hero's signature move lands, the enemy is taken out of the physics and flown
// (through a wall standing in the way, into the sky, into the ground), the landing breaks the ground, and the stage is
// left wrecked. o.move: move id; o.path 'far'|'arc'|'up'|'down'|'lie'; o.dist,o.h,o.dur,o.spin; o.wall (metres
// behind the enemy); o.trench colour; o.land(p) / o.extra(K,me,foe,T,f,R); o.wreck options (false for none)
function smash(K,me,foe,o){const f=fwd(K,me),R=rocks();const d=o.move&&MV[o.move]?(MV[o.move](K,me,foe)||.8):.8;const T=o.at??d,dur=o.dur||.6,dist=o.dist??6;let W=null,A=null;
 if(o.wall!=null){const wp=foe.pos.clone().addScaledVector(f,o.wall);K.at(Math.max(0,T-.35),()=>{W=wall(K,wp,f,2.4,o.wallH||2.6,R)})}
 const kind=o.path||'far';const P=k=>{if(!A)A=foe.pos.clone().setY(kind==='down'?0:.8);
  if(kind==='up')return A.clone().addScaledVector(f,dist*.4*k).add(K.V(0,(o.h||14)*k,0));
  if(kind==='down')return A.clone().add(K.V(0,-(o.h||2.4)*k,0));
  if(kind==='lie')return A.clone().addScaledVector(f,(o.dist??1.2)*k).add(K.V(0,Math.sin(k*Math.PI)*.5-.68*k,0));
  if(kind==='arc')return A.clone().addScaledVector(f,dist*k).add(K.V(0,Math.sin(k*Math.PI)*(o.h||3)-.68*k,0));
  return A.clone().addScaledVector(f,dist*k).add(K.V(0,(o.h??.6)*Math.sin(k*Math.PI)-.68*k,0))};
 fly(K,foe,T,dur,P,{spin:o.spin??-3,lie:kind==='lie'||kind==='arc'||kind==='far'?1:0,ease:o.ease,tick:(k)=>{if(k>.35&&W&&!W.userData.gone)W.userData.smash(f)},
  land:(p)=>{if(kind==='far'||kind==='arc'){crater(K,p.clone().setY(0),o.cr||1.2,0x3a342e,R);cracks(K,p,7,3)}if(kind==='down'){crater(K,p.clone().setY(0),o.cr||1.8,0x1a1410,R);cracks(K,p,11,5);chunks(K,p.clone().setY(0),18,R,6,.3)}K.impact(.1,2.2);if(o.land)o.land(p)}});
 if(o.trench){K.at(T,()=>{const a=foe.pos.clone();for(let i=0;i<12;i++)K.at(i*.04,()=>{const q=a.clone().addScaledVector(f,i*.8-.5);const m=K.box(1.3,.04,.84,0x1a1416);m.position.copy(q).setY(.03);m.castShadow=false;K.add(m,()=>true);
   for(const sd of [-1,1]){const l=K.box(.1,.05,.84,o.trench);l.position.copy(q).add(K.V(0,.04,0)).addScaledVector(K.V(f.z,0,-f.x),sd*.68);l.lookAt(l.position.clone().add(f));K.add(l,()=>true)}chunks(K,q,2,R,3,.2)})})}
 if(o.extra)o.extra(K,me,foe,T,f,R);
 if(false)K.at(T+dur+.3,()=>wreck(K,Object.assign({craters:1,rubble:16,smoke:2,fires:0,rock:R},o.wreck||{})));
 return T+dur+(o.tail??.7)}
// dissolving: the body breaks into motes that drift up and away, then it is gone (Frieren's demons, Tanjiro's demons
// turning to ash at dawn)
function fadeM(m,op){if(!m.userData.finOwn){m.material=Array.isArray(m.material)?m.material.map(x=>x.clone()):m.material.clone();m.userData.finOwn=1}for(const x of [].concat(m.material)){x.transparent=true;x.opacity=op}}
function dissolve(K,foe,t0,col,life=1.6,n=50){K.at(t0,()=>{const o=foe.o;if(!o)return;const h=foe.h||1.8;let made=0;
 K.add(K.group(),(e)=>{const k=e.t/life;while(made<n*Math.min(1,k*1.4)){made++;const m=K.box(.06,.06,.06,Array.isArray(col)?col[made%col.length]:col);m.castShadow=false;m.position.copy(foe.pos).add(K.V((Math.random()-.5)*.6,Math.random()*h*.6,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*.5,.5+Math.random()*.8,(Math.random()-.5)*.5);
  K.add(m,(e2,dt)=>{m.position.addScaledVector(v,dt||.016);m.rotation.x+=.05;m.scale.setScalar(Math.max(.01,1-e2.t/1.8));return e2.t<1.8})}
  o.traverse(m=>{if(m.isMesh&&m.material){fadeM(m,Math.max(0,1-k))}});if(k>=1){o.visible=false;return false}return true})})}
// steam pouring off a body (a Titan's body after the nape is cut)
function steam(K,p,dur=3,w=1.2){K.add(K.group(),(e)=>{if(Math.random()<.6){const m=K.glow(.16+Math.random()*.12,0xf0ece8,.55);m.castShadow=false;m.position.copy(p).add(K.V((Math.random()-.5)*w,.1,(Math.random()-.5)*w));
 K.add(m,(e2,dt)=>{m.position.y+=(dt||.016)*(.9+e2.t*.4);m.scale.setScalar(1+e2.t*1.4);m.material.opacity=.55*(1-e2.t/2);return e2.t<2})}return e.t<dur})}
// Tanjiro: Hinokami Kagura, the way he takes Akaza's head. He gathers low with the blade burning, darts in, cocks the
// sword back over his right shoulder and draws one flat burning arc across the demon's NECK, out in front of himself.
// The head comes off and falls, bouncing and rolling to a stop; the body stands a beat, its knees go, it topples back -
// and then, like every demon, head and body crumble away into ash on the wind.
FIN.tanjiro=(K,me,foe)=>{const f=fwd(K,me),TJ=S3.tj;me.flags.hold=K.now()+3.6;const spot=foe.pos.clone().addScaledVector(f,-1.05).setY(0),home=me.pos.clone();
 if(TJ.bladeFire)TJ.bladeFire(K,me,1.4);
 TJ.swing(K,me,[[0,{crouch:.24,lean:.14}],[.3,{crouch:.26,lean:.2}],[.55,{crouch:.12,lean:.1,twist:.35}],[.8,{crouch:.16,lean:.16,twist:-.45},'in'],[1.1,{crouch:.2,lean:.12,twist:-.55}],[1.6,{crouch:.06,lean:0,twist:-.2}]],{hold:.1});
 K.at(.3,()=>K.add(K.group(),(e)=>{const k=ease(Math.min(1,e.t/.25));me.pos.lerpVectors(home,spot,k);me.vel.set(0,0,0);return e.t<.25}));
 // flat, at neck height, out in front of him: the blade sweeps from out to his right, across the front, out to his left
 S3.sword.cut(K,me,[[0,{h:[.3,-.3,.2],d:[.3,-.55,-.75]}],[.4,{h:[.3,-.3,.25],d:[.35,-.5,-.7]}],[.6,{h:[.48,.42,.12],d:[.65,.3,-.7]}],[.72,{h:[.5,.34,.42],d:[1,.05,.3],ease:'in'}],
  [.8,{h:[.05,.32,.72],d:[0,0,1],ease:'snap'}],[.9,{h:[-.42,.3,.45],d:[-1,0,.25]}],[1.15,{h:[-.42,.08,.34],d:[-.85,-.35,.1],ease:'out'}],[1.6,{h:[.2,-.3,.3],d:[.3,-.6,-.7],two:0}]],{two:1,blend:.1});
 if(TJ.trail)TJ.trail(K,me,.68,.95,{kind:'fire',r:.2,life:.5,at:.9});
 // the head comes off
 K.at(.8,()=>{foe.flags.fin=1;K.impact(.1,1.8);const hd=foe.b&&foe.b.head;if(!hd)return;foe.o.updateMatrixWorld(true);const neck=hd.getWorldPosition(K.V());if(TJ.embers)TJ.embers(K,neck,10);
  const hp=hd.parent,hl=hd.position.clone();K.s.fxRoot.attach(hd);const side=K.V(-1,0,0).applyQuaternion(me.o.quaternion).setY(0).normalize();const v=side.multiplyScalar(1.3).addScaledVector(f,.9).add(K.V(0,2.4,0));const w=K.V(4,2,-6);const r=.14*(foe.o.scale.x||1);
  // the stump: a dark burnt cap sitting right on the cut neck (on the bone the head hung from, so it moves with the body)
  const cap=K.ball(.08,0x3a1410,0,0,0,1);cap.position.copy(hl);cap.scale.y=.35;if(hp)hp.add(cap);
  let rest=0;K.add(K.group(),(e,dt)=>{dt=Math.min(dt||.016,.05);if(!rest){v.y-=9.8*dt;hd.position.addScaledVector(v,dt);hd.rotation.x+=w.x*dt;hd.rotation.y+=w.y*dt;hd.rotation.z+=w.z*dt;
    if(hd.position.y<r){hd.position.y=r;if(Math.abs(v.y)>1.2){v.y=-v.y*.38;v.x*=.6;v.z*=.6;w.multiplyScalar(.55);K.dust(hd.position.clone().setY(.05),3,.18)}else{v.y=0;v.x*=.9;v.z*=.9;w.multiplyScalar(.9);if(v.length()<.05){rest=1}}}}
   // ash: the head goes with the body
   if(e.t>2.1){const k=clamp01((e.t-2.1)/1.6);hd.traverse(m=>{if(m.isMesh&&m.material){fadeM(m,1-k)}});
    if(Math.random()<.5){const q=K.box(.05,.05,.05,[0x3a3230,0x5a4a44,0x8a7a70][e.t*10%3|0]);q.castShadow=false;q.position.copy(hd.position).add(K.V((Math.random()-.5)*.25,Math.random()*.2,(Math.random()-.5)*.25));const u=K.V((Math.random()-.5)*.4,.5+Math.random()*.6,(Math.random()-.5)*.4);K.add(q,(e2,d2)=>{q.position.addScaledVector(u,d2||.016);q.scale.setScalar(Math.max(.01,1-e2.t/1.6));return e2.t<1.6})}
    if(k>=1){hd.visible=false;return false}}return true})});
 // the body: a beat standing, the knees go, then it topples back away from him and lies there
 K.at(1.25,()=>K.pose(foe,{crouch:.32,aR:.25,aL:.25,aRz:.1,aLz:-.1,lean:.1},5));
 K.at(1.65,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);const r0=foe.o.rotation.x,sg=Math.sign(f.z)||1;K.add(K.group(),(e)=>{const k=clamp01(e.t/.55);foe.o.rotation.x=r0+(Math.PI/2-.06)*sg*k*k;if(k>=1){K.impact(.08,1.4);K.dust(foe.pos.clone().addScaledVector(f,.9),8,.3);return false}return true})});
 dissolve(K,foe,2.5,[0x3a3230,0x5a4a44,0x8a7a70],2,60);
 return 4.6};
// Naruto: Rasenshuriken - the shuriken of wind swells into a dome that grinds everything inside it, leaving a vast
// bowl in the battlefield, and the enemy flung out of it across the ground
// Edward: alchemy - he claps, slaps the ground, and a fist of stone bursts up under the enemy and launches them across
// the street into a wall
// Edward (the owner 12-11: smoother, and it must read exactly): the clap - his palms meet with a crackle - he drops and slaps
// both hands to the street; the transmutation circle flares under them and blue alchemic lightning races along the
// cobbles to Scar. The street under Scar heaves up into a stone forearm and a clenched stone FIST (knuckles, curled
// fingers, thumb) that comes up and forward in one uppercut, takes him in the chest and drives him back into the brick
// wall behind him; the bricks he hits burst, the wall caves round him, he hangs in the hole a beat, then slides down
// the wall to sit slumped at its foot under the falling bricks. The fist stays planted in the street, cracked paving
// round its wrist.
FIN.edward=(K,me,foe)=>{const f=fwd(K,me),R=rocks(),ED=S3.ed,ALC=0x6ab8ff;me.flags.hold=K.now()+4.2;const W=propOf(K,me,foe,'edward');foe.flags.fin=1;
 const A=foe.pos.clone().setY(0),wp=W?W.at(W.lx||0,1.15):A.clone().addScaledVector(f,3.2).setY(1.15),stop=wp.clone().addScaledVector(f,-.3);
 TJswing(K,me,[[0,{aR:-1.0,aRz:.45,aRf:-.7,aL:-1.0,aLz:-.45,aLf:-.7}],[.22,{aR:-1.2,aRz:-.5,aRf:-1.15,aL:-1.2,aLz:.5,aLf:-1.15,lean:.05},'in'],[.5,{aR:-1.2,aRz:-.5,aRf:-1.15,aL:-1.2,aLz:.5,aLf:-1.15,lean:.05}],
  [.7,{crouch:.5,lean:.6,aR:-.75,aRz:-.15,aRf:-.25,aL:-.75,aLz:.15,aLf:-.25,look:-.25},'in'],[1.5,{crouch:.5,lean:.6,aR:-.75,aRz:-.15,aRf:-.25,aL:-.75,aLz:.15,aLf:-.25,look:.1}],[2.0,{crouch:.05,lean:0,aR:-.2,aRz:.1,aL:-.2,aLz:-.1,look:.1}]],{hold:.05,rate:22});
 K.at(.22,()=>{const p=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);if(ED&&ED.zap)ED.zap(K,p,.3,5,ALC,.14);K.ring(p,0xd8f0ff,.35,.2,.6)});
 const palm=me.pos.clone().addScaledVector(f,.55).setY(.03);
 K.at(.7,()=>{K.impact(.05,1);if(ED&&ED.tcircle){const c=ED.tcircle(K,.75);c.position.copy(palm);K.add(c,(e)=>{c.rotation.y+=.02;c.userData.op(.95*(e.t<1.2?1:Math.max(0,1-(e.t-1.2)/.5)));return e.t<1.7})}
  // the lightning running over the cobbles from his hands to the enemy's feet
  const n=12;for(let i=0;i<n;i++)K.at(.03+i*.025,()=>{const q=palm.clone().lerp(A,(i+1)/n).add(K.V((Math.random()-.5)*.3,.05,(Math.random()-.5)*.3));if(ED&&ED.zap)ED.zap(K,q,.28,2,ALC,.12)})});
 // the stone arm: rises from the street under the enemy, tilted forward toward the wall, fist leading
 const up=K.V(0,1,0).addScaledVector(f,.62).normalize(),base=A.clone().addScaledVector(f,-.9).setY(-.2),L=2.4;
 const FS=.95;const g=K.group();const fist=bigFist(K,0x8e8a80,0x9e9a90,0x4a4640);fist.scale.setScalar(FS);g.add(fist);const arm=K.cyl(.36*FS,.46*FS,1,0x84807a,0,0,0,12);g.add(arm);
 const lay=(k)=>{const tip=base.clone().addScaledVector(up,L*k);const yA=up.clone().negate();const cp=ST().cam.position.clone().sub(tip).normalize();
  let zA=cp.clone().negate().addScaledVector(yA,-cp.clone().negate().dot(yA));if(zA.lengthSq()<1e-4)zA.copy(f);zA.normalize();const xA=yA.clone().cross(zA).normalize();
  fist.quaternion.setFromRotationMatrix(new K.T.Matrix4().makeBasis(xA,yA,zA));fist.position.copy(tip);const wrist=tip.clone().addScaledVector(yA,.95*FS);
  arm.position.copy(base).lerp(wrist,.5);arm.quaternion.setFromUnitVectors(K.V(0,1,0),wrist.clone().sub(base).normalize());arm.scale.set(1,Math.max(.01,wrist.distanceTo(base)),1)};
 g.visible=false;K.add(g,()=>true);
 K.at(1.05,()=>{g.visible=true;cracks(K,A,8,2.4);K.dust(base.clone().setY(.1),5,.3,0x8a8478);pebbles(K,A.clone().setY(.15),16,R,up,3.4);K.impact(.12,2);
  // the paving it tore through lies broken round the wrist
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=K.box(.32,.12,.28,R[i%3]);c.position.copy(base).add(K.V(Math.cos(a)*.62,.1,Math.sin(a)*.62)).setY(.06);c.rotation.set(Math.random()*.5,a,.3+Math.random()*.4);K.add(c,()=>true)}
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.24));lay(.45+.75*k);return e.t<.24})});
 // no end building on this stage: the stone fist hurls him up and back and he comes down flat on the cobbles, which
 // crater under him (the fist stays standing, the street round its wrist broken)
 if(!W){slamDown(K,foe,1.1,.75,A.clone().setY(.9),A.clone().addScaledVector(f,2.5),{h:1.5,r:1.2,cracks:8,len:2.4,shake:.16,amp:2.8,rock:R,dcol:0x9a8e7c});K.at(1.17,()=>{K.impact(.16,2.8);K.ring(K.chest(foe),0xf0e8d8,.9,.25,.6)});return 3.3}
 // the blow: up off his feet and back, flat into the bricks
 let hit=0;fly(K,foe,1.1,.4,k=>{const p0=A.clone().setY(.9);return p0.lerp(stop,easeOut(k)).add(K.V(0,Math.sin(k*Math.PI)*.45,0))},{tick:(k)=>{foe.o.rotation.x=-.45*Math.sign(f.z)*Math.sin(k*Math.PI);Object.assign(foe.pose,{aR:.4,aL:.4,aRz:1.2,aLz:-1.2,lean:-.5,look:-.4,lL:-.4,lR:-.2});
   if(!hit&&k>.8&&W){hit=1;W.hit(wp,f.clone().multiplyScalar(5),.68,{cracks:9,pebbles:24,amp:3,shake:.18})}}});
 K.at(1.17,()=>{K.impact(.16,2.8);K.ring(K.chest(foe),0xf0e8d8,.9,.25,.6);K.dust(K.chest(foe),6,.3,0x9a8e7c,1)});
 // a beat in the hole, then he drops out of it onto his knees on the cobbles and pitches forward onto his face
 K.at(1.75,()=>{const a=foe.pos.clone(),b=wp.clone().addScaledVector(f,-.8).setY(0);foe.o.rotation.set(0,Math.atan2(-f.x,-f.z),0);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.38);foe.pos.copy(a).lerp(b,k).setY(lerp(a.y,0,k*k));foe.o.position.copy(foe.pos);foe.o.rotation.x=.25*k;
   if(k>=1){K.dust(foe.pos.clone().setY(.08),6,.3,0x9a8e7c);K.impact(.06,1.2);pebbles(K,foe.pos.clone().setY(.1),5,R,K.V(0,1,0),1.2)}return k<1})});
 hold(K,foe,1.75,.38,{crouch:.2,lean:.1,look:-.3,aR:-.3,aRz:.5,aL:-.3,aLz:-.5,lL:-.3,lR:.1});
 hold(K,foe,2.13,.55,{crouch:.85,lean:.35,look:-.5,aR:.15,aRz:.2,aL:.15,aLz:-.2});
 K.at(2.68,()=>{foe.o.rotation.x=0});hold(K,foe,2.68,6,{crouch:.15,lean:.1,look:.3,aR:-2.6,aRz:.35,aL:-2.4,aLz:-.4,lL:.05,lR:-.1});
 topple(K,foe,2.68,f.clone().negate(),.5,{ang:Math.PI/2-.12,sink:-.18,dust:3,dcol:0x8a8478,shake:.1,amp:1.6});
 return 3.3};
// a breakable stretch of a REAL building's front: the stage building tagged `tag` keeps standing; its ground-floor face
// over the stretch the body will strike is rebuilt from loose pieces (the window details there are hidden), flush with
// the facade, so the blow breaks the building that is really there - nothing new stands in the street
function faceOf(K,tag,foe,w,h,make,o={}){const B=o.near?sceneNear(tag,o.near):sceneTag(tag);if(!B)return null;B.updateMatrixWorld(true);let main=B.isMesh?B:null,mv=0;if(!main)for(const c of B.children){const P=c.geometry&&c.geometry.type==='BoxGeometry'&&c.geometry.parameters;if(P){const v=P.width*P.height*P.depth;if(v>mv){mv=v;main=c}}}if(!main)return null;
 const P=main.geometry.parameters,hw=P.width/2,hd=P.depth/2,yb=B.isMesh?-P.height/2:0;const lf=B.worldToLocal(foe.pos.clone());const cx=o.cx!=null?o.cx:Math.max(-hw+w/2,Math.min(hw-w/2,lf.x));
 const n=K.V(0,0,1).applyQuaternion(B.quaternion).setY(0).normalize(),th=o.th||.32;const p=B.localToWorld(K.V(cx,yb,hd+th/2+.012));
 for(const c of B.children){if(c===main)continue;const q=c.position;if(q.z>hd-.05&&Math.abs(q.x-cx)<w/2+.3&&q.y<h+.3)c.visible=false}
 const S=make(p.setY(0),n.clone().negate(),th);S.g.updateMatrixWorld(true);const lx=S.g.worldToLocal(foe.pos.clone()).x;S.lx=Math.max(-w/2+.5,Math.min(w/2-.5,lx));return S}
SET.edward=(K,me,foe)=>faceOf(K,'endbld',foe,2.4,2.4,(p,dir,th)=>BUILD.brick(K,p,dir,{w:2.4,h:2.4,th,cols:[0x8e5640,0x84503a,0x985e46,0x8a5240],cap:0x8a7a6a,mortar:0x5a3a2a}));
// Frieren: Zoltraak - the beams take the demon full on; it does not bleed, it comes apart into motes of mana and blows
// away
// Deku: Detroit Smash 100% - the punch's wind pressure tears through two walls of rock and the enemy, and gouges the
// ground behind
// Ichigo: Mugetsu - a single black cut that swallows everything; the enemy is carried off in it and a long black
// fissure is left across the ground
// Levi: the spinning cut that takes the nape - the Titan (or whoever it is) drops and steam pours off the body
// Sung Jinwoo: Mutilation, then the shadow under the fallen enemy spreads and swallows them (ready for Arise)
// Ainz: Grasp Heart - he closes his hand and the heart stops; no blast, no wreck: the enemy simply falls
// Denji: Chainsaw Man rips through the enemy and sends them through the brick wall across the street
// Maomao: the flour-dust explosion she sets off goes up round the enemy and blows them across the courtyard
// Misaka: Railgun - the coin's shot gouges a molten trench across the railyard and carries the enemy off down it
// Ryuko: the Scissor Blade's decapitation cut, and the enemy is hurled through the wall behind
// Jotaro: the longest ORA rush of the whole game. Jotaro keeps his hands in his pockets; Star Platinum steps out and
// starts the barrage, and every blow drives the enemy a little higher - lifted off its feet, then up and up, Star
// Platinum rising under it still punching - until one last colossal ORA sends it flying in a long arc down the street,
// where it slams into the stone and lies in its own crater.
FIN.jotaro=(K,me,foe)=>{const J=S3.jj,f=fwd(K,me);J.hold(K,me,7.4);K.pose(me,{...J.POCKET},3);
 const n=J.standOut(K,me,'starplat',foe,{fwd:1.1,side:.2,d:.2});J.standGlow(K,n,0xa890ff,6.4);
 const R0=.5,RD=4.6,TOP=4.0,base=foe.pos.clone();camZoom(K,R0+1.2,1.35,2.4,.85);
 // Star Platinum takes its place under the enemy and follows it up
 K.at(.3,()=>{if(!n.o.parent)return;n.pinned=true;K.add(K.group(),(e)=>{if(!n.o.parent)return false;const p=foe.pos.clone().addScaledVector(f,-1.75);p.y=Math.max(.16,foe.pos.y-.55)+Math.sin(e.t*3)*.04;n.o.position.lerp(p,e.t<.2?.3:.18);return e.t<RD+.55})});
 J.rush(K,n,foe,R0,RD,{n:14,rate:11,hits:15,reach:2.0});
 // the climb: slow at first, each burst of blows lifting it further; it rocks and flails limply as it goes
 K.at(R0+.2,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);K.add(K.group(),(e)=>{const k=clamp01(e.t/(RD-.2));const up=TOP*Math.pow(k,1.35)+Math.abs(Math.sin(e.t*22))*.05*k;
   foe.pos.copy(base).addScaledVector(f,.9*k).setY(up);foe.o.position.copy(foe.pos);foe.o.rotation.x=-.25*k*Math.sign(f.z)+Math.sin(e.t*17)*.06;
   if(Math.floor(e.t*3)!==Math.floor((e.t-.016)*3))K.pose(foe,{lean:-.3,look:-.35,aR:.5+Math.random()*.6,aL:.5+Math.random()*.6,aRz:.6,aLz:-.6,lL:-.3*Math.random(),lR:.3*Math.random()},8);return e.t<RD-.2})});
 // the last ORA: both arms back, one huge straight punch
 K.at(R0+RD,()=>{n.pose={aR:-.4,aRz:.3,aRf:-1.5,aL:-1.57,aLz:.2,aLf:-.4,lean:-.1,twist:.5}});
 K.at(R0+RD+.22,()=>{n.pose={aR:-1.65,aRz:-.15,aRf:0,aL:-.5,aLz:-.2,aLf:-1.3,lean:.35,twist:-.45};const p=K.chest(foe);K.impact(.2,3.4);K.ring(p,0xf4eaff,1.3,.35,.8);S3.dk.streaks(K,p,f,12,0xe8dcff,2.2);K.dust(p,8,.3,0x8a8070,1);
  const a=foe.pos.clone(),b=base.clone().addScaledVector(f,6.2).setY(0);fly(K,foe,0,.9,k=>a.clone().lerp(b,k).add(K.V(0,Math.sin(k*Math.PI)*1.6+(1-k)*0,0)).setY(Math.max(.12,a.y*(1-k)+Math.sin(k*Math.PI)*1.6)),{spin:-7*Math.sign(f.z),lie:1,
   land:(p2)=>{const q=p2.clone().setY(0);crater(K,q,1.5,0x3a342e,rocks());cracks(K,q,9,3.4);chunks(K,q,12,rocks(),4.5,.24);K.impact(.12,2.4);K.dust(q.clone().setY(.1),10,.4)}})});
 J.standIn(K,n,me,R0+RD+1.4,.35);K.at(R0+RD+1.5,()=>K.pose(me,{aR:-2.0,aRz:-.4,aRf:-2.45,look:.3},3));return R0+RD+2.4};
// Andy: Unluck (Fuuko touches Andy's bare skin, Unluck triggers, and the universe drops a meteor on the one target).
// No delay anywhere: the instant the meteor touches the enemy he is crushed down into the ground in the same frame -
// squashed, driven half his height into the earth - while the rock ploughs on into a crater and stays there, embedded,
// glowing and smoking as it cools, the ground split and heaped around it.
FIN.andy=(K,me,foe)=>{const U=S3.uu,f=fwd(K,me);me.flags.hold=K.now()+4;const n=U.fuukoIn(K,me,foe,.9);
 K.at(.5,()=>{U.fface(n,K.chest(me));U.bare(n,true,true);n.pose={aR:-1.1,aRz:-.3,aRf:-.4}});K.at(.65,()=>{K.ring(K.chest(me),0xff6a7a,.5,.25,.6);U.unluckTell(K,K.chest(foe))});
 K.at(1.2,()=>{n.pose={aR:-.6,aRz:-.4,aRf:-1.2,aL:-.6,aLz:.4,aLf:-1.2,look:-.3,lean:-.1}});K.at(1.9,()=>U.bare(n,true,false));U.fexit(K,n,me,2.4,'run',{pre:'crouch',speed:7});
 const R=1.15,h=foe.h||1.8;let G=null,hitP=null;
 K.at(.7,()=>{const P=foe.pos.clone().setY(0),from=P.clone().add(K.V(-5,15,-6)),head=P.clone().add(K.V(0,h+R*.6,0)),rest=P.clone().add(K.V(0,R*.35,0));const m=U.meteor(K,R);m.position.copy(from);m.lookAt(head);
  const D=.8;let hit=0;K.lamp(0xff7a2a,(e)=>e.t<D+2.5&&[P.clone().add(K.V(0,1.4,0)),e.t<D?.35*e.t/D:Math.max(0,.7-(e.t-D)*.3)],.7);
  K.add(m,(e,dt)=>{const t=e.t;m.children[0].rotation.x+=.2;
   if(t<D){const k=t/D;m.position.lerpVectors(from,head,k*k);m.userData.tick(t);if(Math.random()<.6)K.dust(m.position.clone(),1,.4,0x4a3a32,.6);return true}
   if(!hit){hit=1;hitP=P;
    // the same frame it touches him: crushed straight down
    foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);const y0=foe.pos.y;K.pose(foe,{crouch:.4,aR:.6,aL:.6,aRz:.9,aLz:-.9,look:.4},40);
    foe.flags.sinkOK=1;K.add(K.group(),(e2)=>{if(foe.o.userData.laid)return false;const k=Math.min(1,e2.t/.14);foe.pos.y=y0-h*.5*(1-(1-k)*(1-k));foe.o.position.y=foe.pos.y;foe.o.scale.y=(foe.o.userData.sy0??=foe.o.scale.y)*(1-.22*k);return k<1});
    K.impact(.2,3.4);crater(K,P,2.6,0x1a1410,rocks());cracks(K,P,12,5.5);chunks(K,P.clone().add(K.V(0,.2,0)),22,rocks(),6.5,.32);
    K.flatRing(P.clone().setY(.08),0xff8a3a,3.4,.45,.7);for(let i=0;i<10;i++)K.at(i*.03,()=>K.dust(P.clone().add(K.V((Math.random()-.5)*3,.1,(Math.random()-.5)*3)),2,.4,0x6a5040,1.3))}
   // the rock drives him into the ground, then bursts: fire, its pieces thrown out round the crater, the rock gone
   const k=Math.min(1,(t-D)/.12);m.position.lerpVectors(head,rest,k);if(k>=1){K.impact(.22,3.2);meteorBurst(K,P,me.pos,rocks(),8,.3);
    // what's left of him lies flattened face down at the bottom of the crater (and stays like that)
    foe.o.userData.laid=1;foe.o.rotation.order='YXZ';foe.o.rotation.x=Math.PI/2-.06;foe.pos.y=.04;foe.o.position.y=.04;foe.o.scale.y=foe.o.userData.sy0||1;foe.flags.hold=K.now()+60;K.pose(foe,{crouch:0,aR:-2.6,aRz:.4,aL:-2.6,aLz:-.4,look:.2,lL:0,lR:0},40);K.flatRing(P.clone().setY(.08),0xffb060,4.2,.35,.6);return false}const c=Math.max(0,1-(t-D)/2.5);
   m.children.forEach((x,i)=>{if(i>1)x.visible=false});if(m.children[1].material){m.children[1].material.opacity=.15+.45*c}
   if(t<D+5&&Math.random()<.35){const sm=K.glow(.25+Math.random()*.2,0x3a3430,.4);sm.castShadow=false;sm.position.copy(m.position).add(K.V((Math.random()-.5)*R,R*.5,(Math.random()-.5)*R));K.add(sm,(e2,d2)=>{sm.position.y+=(d2||.016)*.9;sm.scale.setScalar(1+e2.t);sm.material.opacity=.4*(1-e2.t/2.2);return e2.t<2.2})}
   return true})});
 return 4.2};
// Shinra: a full-throttle rocket kick that launches the enemy into the sky on a trail of fire; they come down far off
// Shinra: the Shinra Banshoman stomp (the owner's idea, 12-11). Devil's Footprints flare, he leaps high; at the top of the
// jump he becomes Shinra Banshoman (as in Fire Force S3 ep 24: charcoal skin with white lines, white hair, black horns
// ringed in red, pink eyes, red rings at neck and arms, black fins and red-marked banners) - and he drops feet first. The stomp lands just short of the enemy: the ground warps round
// it, a bowl pressed into the forecourt with its paving heaved up in a ring, ripples running outward through the
// stones; then life bursts out of it - grass, vines and flowers surging outward in a wave so strong it carries the
// enemy off the screen. The flowers stay. He straightens up and the form fades back to Shinra.
// Shinra Banshoman's form parts, added to Shinra's own bones; set(w) grows them in (0..1), remove() takes them off
function banshoman(K,b){const T=K.T,BK=0x141418,RD=0xff3a3a,PK=0xff8ae0,parts=[],glows=[];const add=(par,o)=>{o.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=false}});par.add(o);parts.push([par,o]);return o};
 const ring=(r,t)=>{const m=new T.Mesh(new T.TorusGeometry(r,t,6,24),K.BM(RD,.9));glows.push(m);return m};
 // horns: three tapering segments sweeping out, up, then curling forward at the tip, each ringed in red at the base
 for(const sx of [-1,1]){const h=K.group();h.position.set(sx*.11,.34,.02);let par=h;const S=[[.065,.05,.17,sx*.55,0],[.05,.032,.17,sx*.15,-.3],[.032,.006,.16,-sx*.15,-.6]];
  for(const [r1,r2,L,rz,rx] of S){const j=K.group();j.rotation.set(rx,0,-rz);j.position.y=par===h?0:.165;par.add(j);const c=K.cyl(r2,r1,L,BK,0,L/2,0,6);j.add(c);par=j}
  const rg=ring(.075,.014);rg.rotation.x=Math.PI/2;rg.position.y=.04;h.add(rg);add(b.head,h)}
 // pink glowing eyes over his own
 for(const x of [-.065,.065])add(b.head,(()=>{const e=K.box(.07,.05,.02,PK,x,.165,.142);e.material=K.BM(PK,.95);return e})());
 // red light around the neck (two rings) and two bands on each upper arm and wrist
 for(const dy of [-.03,.0]){const r=ring(.11,.012);r.rotation.x=Math.PI/2;r.position.set(0,dy,0);add(b.head,r)}
 for(const a of [b.aL,b.aR])for(const y of [-.12,-.16]){const r=ring(.09,.01);r.rotation.x=Math.PI/2;r.position.y=y;add(a,r)}
 for(const a of [b.aLf,b.aRf])if(a){const r=ring(.08,.01);r.rotation.x=Math.PI/2;r.position.y=-.26;add(a,r)}
 // thin white lines over the chest and shoulders
 for(const [x,y,l,rz] of [[-.08,.42,.16,.5],[.08,.42,.16,-.5],[-.12,.3,.14,.2],[.12,.3,.14,-.2],[0,.2,.12,0],[-.05,.12,.08,.8],[.05,.12,.08,-.8]]){const ln=K.box(.012,l,.004,0xe8e8f0,x,y,.125);ln.rotation.z=rz;add(b.body,ln)}
 // curled black fins standing behind the shoulders, three per side, hooked at the top
 for(const sx of [-1,1])for(let i=0;i<3;i++){const f=K.group();f.position.set(sx*(.22+i*.07),.5,-.1);f.rotation.z=-sx*(.15+i*.22);f.add(K.box(.035,.28,.1,BK,0,.14,0));const hk=K.box(.035,.1,.07,BK,sx*.03,.3,0);hk.rotation.z=-sx*.9;f.add(hk);add(b.body,f)}
 // the banners: long black cloth hanging off each arm, wider at the bottom, marked in a column of red glowing patches
 for(const [a,sx] of [[b.aL,-1],[b.aR,1]]){const bn=K.group();bn.position.set(sx*.09,-.05,-.04);bn.rotation.z=sx*.12;
  bn.add(K.box(.02,.36,.24,BK,0,-.18,0),K.box(.02,.38,.32,BK,0,-.54,0),K.box(.02,.03,.28,BK,0,-.74,0));
  for(let i=0;i<5;i++){const q=K.box(.024,.05+(i%3)*.02,.06+(i%2)*.05,RD,0,-.1-i*.13,((i%3)-1)*.06);q.material=K.BM(RD,.9);glows.push(q);bn.add(q)}add(a,bn)}
 return {set(w){const s=Math.max(.01,w);parts.forEach(([,o])=>o.scale.setScalar(s));glows.forEach(m=>m.material.opacity=.9*w)},remove(){parts.forEach(([p,o])=>p.remove(o))}}}
FIN.shinra=(K,me,foe)=>{const f=fwd(K,me),T=K.T,SH=S3.shn,home=me.pos.clone(),A=foe.pos.clone().setY(0),sd=K.V(f.z,0,-f.x);me.flags.hold=K.now()+5;
  const P=A.clone().addScaledVector(f,-1.6).setY(0),top=home.clone().lerp(P,.55).setY(5.2);camZoom(K,.4,1.9,.6,.7);
  if(SH&&SH.feet)SH.feet(K,me,0,1.6,{s:1.3});
  K.pose(me,{crouch:.45,lean:.3,aR:.5,aL:.5,aRz:.3,aLz:-.3,look:.2},6);
  // the leap, the hang at the top, the dive feet first
  K.at(.38,()=>{me.flags.fin=1;K.add(K.group(),(e)=>{const t=e.t;me.vel.set(0,0,0);if(t<.55){const k=easeOut(t/.55);me.pos.copy(home.clone().lerp(top,k)).setY(top.y*k)}else if(t<.95){me.pos.copy(top).setY(top.y+Math.sin((t-.55)/.4*Math.PI)*.15)}else{const k=clamp01((t-.95)/.18);me.pos.copy(top.clone().lerp(P,k*k)).setY(lerp(top.y,0,k*k))}me.o.position.copy(me.pos);return t<1.13})});
  K.at(.4,()=>K.pose(me,{crouch:0,lean:-.1,aR:-2.2,aL:-2.2,aRz:.4,aLz:-.4,lL:-.5,lR:.2,look:.3},5));
  K.at(1.05,()=>K.pose(me,{crouch:.1,lean:.05,aR:-.9,aL:-.9,aRz:1.0,aLz:-1.0,lL:.6,lR:-.2,look:-.3},7));
  // the transformation at the top of the jump (Fire Force S3 ep 24): his skin goes dark charcoal with thin white lines,
  // his hair turns white, two black horns ringed with red light rise from his head, eyes glow pink, red light rings his
  // neck and arms, curled black fins stand behind his shoulders and long black banners hang off his arms, marked in red
  const base=new Map();let BS=null;
  K.at(.95,()=>{const b=me.o.userData.b;if(!b)return;const hair=new Set();if(b.hair)b.hair.traverse(m=>{if(m.isMesh)hair.add(m.material)});
   me.o.traverse(m=>{if(m.isMesh&&m.material)for(const x of [].concat(m.material))if(x.color&&!base.has(x)){base.set(x,[x.color.clone(),hair.has(x)])}});
   BS=banshoman(K,b);const DK=new T.Color(0x464a54),WH=new T.Color(0xe8e8ee);
   K.add(K.group(),(e)=>{const k=clamp01(e.t/.35),out=e.t>2.6?clamp01((e.t-2.6)/.4):0,w=k*(1-out);
    for(const [x,[c0,isH]] of base){x.color.copy(c0).lerp(isH?WH:(Math.min(c0.r,c0.g,c0.b)>.9?c0:DK),w)}BS.set(w);
    if(e.t>=3.0){base.forEach(([c0],x)=>x.color.copy(c0));BS.remove();return false}return true})});
  // the stomp: the ground warps into a bowl with a heaved rim, ripples running out through the paving
  K.at(1.52,()=>{me.flags.fin=0;K.impact(.24,3.6);K.ring(P.clone().setY(.2),0xfff4dc,2.4,.35,.6);K.dust(P.clone().addScaledVector(f,1.2).setY(.15),6,.5,0x9a8a7a,1.6);
   const G=[0x9a968e,0x8a867e,0xa8a49a],R=4.2,N=40,geo=new T.RingGeometry(.02,R,N,14);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,r0=[];for(let i=0;i<pos.count;i++)r0.push(Math.hypot(pos.getX(i),pos.getZ(i)));
   const cols=new Float32Array(pos.count*3),c=new T.Color();for(let i=0;i<pos.count;i++){c.setHex(G[i%3]).multiplyScalar(.85+((i*7)%5)*.05);cols.set([c.r,c.g,c.b],i*3)}geo.setAttribute('color',new T.BufferAttribute(cols,3));
   const m=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.copy(P).setY(.075);m.receiveShadow=false;m.castShadow=false;K.add(m,(e)=>{if(e.t>1.75)return true;const k=clamp01(e.t/.35);for(let i=0;i<pos.count;i++){const r=r0[i];
    const bowl=-.0*(1-r/R),rim=.32*Math.exp(-Math.pow((r-1.6)/.45,2)),wave=e.t<1.6?.12*Math.sin(r*4-e.t*14)*Math.exp(-Math.pow(r-e.t*4,2))*(1-e.t/1.6):0;pos.setY(i,(rim*k+wave)*Math.min(1,(R-r)*2)+(r<1.2?-.06*k*(1-r/1.2):0))}pos.needsUpdate=true;geo.computeVertexNormals();return true});
   cracks(K,P,10,3.6);for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const sl=K.box(.5,.1,.36,G[i%3]);sl.position.copy(P).add(K.V(Math.cos(a)*1.6,.32,Math.sin(a)*1.6));sl.rotation.set(Math.sin(a)*.5,-a,Math.cos(a)*.5);K.add(sl,()=>true)}});
  // life bursts out: a wave of grass, vines and flowers racing outward, strongest toward the enemy
  K.at(1.6,()=>{const FL=[0xff7ab8,0xffe066,0xffffff,0xff9a4a,0xc88aff];const GR=[0x3aa84a,0x4ac05a,0x2a8a3a];
   const SPR=propField(K,80);
   for(let i=0;i<240;i++){const a=Math.random()*Math.PI*2,fw=Math.cos(a)*f.x+Math.sin(a)*f.z,r=1.2+Math.random()*(fw>.3?7.5:3.6);const q=P.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));const del=r/9;
    K.at(del,()=>{const kind=i%3,key=kind===0?'g'+(i%4):kind===1?'f'+(i%5):'l'+(i%3);
     SPR.add(key,()=>{const g=K.group();if(kind===0){for(let j=0;j<4;j++){const b=K.cyl(.0,.03,.22+Math.random()*.18,GR[j%3],(j-1.5)*.04,.12,0,4);b.rotation.z=(j-1.5)*.25;g.add(b)}}
      else if(kind===1){const st=K.cyl(.012,.012,.26,0x3a8a3a,0,.13,0,4);g.add(st);const col=FL[i%5];for(let j=0;j<5;j++){const pt=K.box(.07,.02,.04,col);const pa=j/5*Math.PI*2;pt.position.set(Math.cos(pa)*.05,.27,Math.sin(pa)*.05);pt.rotation.y=-pa;g.add(pt)}g.add(K.box(.04,.03,.04,0xffd040,0,.28,0))}
      else{const lf=K.box(.16,.02,.08,GR[i%3],0,.05,0);lf.rotation.z=.4;g.add(lf);const lf2=K.box(.14,.02,.07,GR[(i+1)%3],0,.07,0);lf2.rotation.set(0,1.6,-.4);g.add(lf2)}return g},
      q.clone().setY(.07),Math.random()*6,(t)=>2.4*Math.max(.01,easeOut(clamp01(t/.25))*(1+(t<.35?.25*Math.sin(t/.35*Math.PI):0))))})}
   // the surge itself: a rolling wall of leaves and petals driving down the line
   for(let i=0;i<70;i++)K.at(i*.008,()=>{const m=K.box(.26,.05,.16,i%4?GR[i%3]:FL[i%5]);m.castShadow=false;m.position.copy(P).addScaledVector(sd,(Math.random()-.5)*2.4).setY(.2+Math.random()*1.4);const v=f.clone().multiplyScalar(7+Math.random()*5).add(K.V((Math.random()-.5)*2,1+Math.random()*2,(Math.random()-.5)*2));
    K.add(m,(e,dt)=>{dt=dt||.016;v.y-=3*dt;m.position.addScaledVector(v,dt);m.rotation.x+=dt*6;m.rotation.y+=dt*4;return e.t<1.6})})});
  // the enemy is carried off by the surge, off the screen
  fly(K,foe,1.66,1.25,k=>A.clone().addScaledVector(f,k*13).setY(Math.max(.08,.9*(1-k)+Math.sin(k*Math.PI)*2.8)),{spin:-9*Math.sign(f.z),lie:1});
  K.at(2.91,()=>{const q=A.clone().addScaledVector(f,13).setY(.1);K.dust(q,6,.4,0x8a7a6a,1);K.impact(.04,.6)});
  K.at(1.6,()=>K.pose(me,{crouch:.5,lean:.2,aR:.4,aL:.4,aRz:1.1,aLz:-1.1,lL:-.5,lR:.4,look:.2},6));
  K.at(2.4,()=>K.pose(me,{crouch:.0,lean:-.05,aR:-.2,aL:-.2,aRz:.3,aLz:-.3,look:.1},3));
  return 4.2};

// ---------- boss finishers: each story boss's own killing blow when the boss wins ----------
// Frieza: the Death Ball and the lost power clash (as when a beam struggle is lost in Dragon Ball: the winner's attack
// overpowers the loser's beam, drives it back into them and swallows them). He floats up, raises one finger and a
// spark on its tip swells into a huge red-orange ball over his head. He flicks it down at the hero, who answers with
// everything: a beam from both hands meets it halfway and for a moment holds it, the contact point churning. Then the
// beam gives: the ball rolls it back down its own length, swallows the hero - a dark figure, arms crossed, coming
// apart inside the glow - and touches down: the blast swells over the plain as the camera pulls back, and the ground
// is left a smoking crater. The view goes on out to space, where the planet takes the rest of it.
FIN.frieza1=(K,me,foe)=>{const s=ST(),T=K.T,f=fwd(K,me),R0=rocks();const {kiBall}=S3.fx;me.flags.hold=K.now()+7;foe.flags.hold=K.now()+7;
 const A=foe.pos.clone().setY(0),H=me.pos.clone();me.hover=1.4;me.vel.y+=4;
 K.pose(me,{aR:-2.9,aRz:-.1,aRf:-.1,aL:.2,aLz:.2,lean:-.08,look:.35,lL:-.2,lR:.15},2.2);
 // the ball: grows from a spark on his fingertip; RB is its radius
 let RB=.04;const BR=1.25,ball=kiBall(K,1,0xff5a2a,0xffe0a8),C=K.V();let phase=0,clashP=null;
 const up=()=>{const h=K.hand(me,'aR');return h.add(K.V(0,RB+.12,0))};
 K.add(ball,(e)=>{const t=e.t;if(phase===0){RB=.04+(BR-.04)*easeOut(clamp01((t-.15)/1.5));C.copy(up())}ball.position.copy(C);ball.scale.setScalar(RB*(1+Math.sin(t*9)*.025));return !ball.userData.done});
 K.lamp&&K.lamp(0xff7a3a,(e)=>e.t<6&&[C.clone(),Math.min(1.1,RB*.7)],6);
 // the throw: his arm brings it forward and down at the hero
 K.at(1.75,()=>K.pose(me,{aR:-1.2,aRz:-.1,aRf:-.1,lean:.15,look:-.2},.25));
 const P0=K.V(),mid=K.V();
 K.at(1.9,()=>{phase=1;P0.copy(C);mid.copy(A).lerp(P0,.68).setY(Math.max(BR+.3,P0.y*.6));K.add(K.group(),(e)=>{const k=clamp01(e.t/.55);if(phase===1)C.copy(P0).lerp(mid,easeOut(k));return k<1})});
 // the hero answers: a beam from both hands
 K.at(1.95,()=>K.pose(foe,{aR:-1.45,aL:-1.45,aRz:-.35,aLz:.35,aRf:-.1,aLf:-.1,crouch:.3,lean:.2,lL:-.4,lR:.35,look:.15},2));
 let bm=null,from=null;
 K.at(2.25,()=>{from=K.chest(foe).add(K.V(0,-.05,0)).addScaledVector(K.V(-f.x,0,-f.z),.5);const dir=C.clone().sub(from).normalize();bm=kiBeam(K,from,dir,{r:.38,col:0x3a8aff,core:0xeef6ff});
  K.add(bm,(e)=>{const d=C.clone().sub(from);bm.lookAt(C);const L=Math.max(.1,d.length()-RB*.92);bm.setLen(Math.min(L,e.t*24));bm.setR((1+Math.sin(e.t*40)*.06)*(phase===3?Math.max(.01,1-(e.t-bm.userData.t3)/.25):1));if(phase===3&&!bm.userData.t3)bm.userData.t3=e.t;return phase<3||e.t-bm.userData.t3<.3})});
 // the clash: where beam meets ball it churns (sparks, a ring turning), the ball shivers; then the beam gives way
 K.at(2.5,()=>{phase=2;K.impact(.08,1.6);K.add(K.group(),(e)=>{if(phase!==2)return false;const n=from.clone().sub(C).normalize(),q=C.clone().addScaledVector(n,RB*.95);if(Math.random()<.7){const sp=K.box(.05,.05,.05,0xfff0c8);sp.material=K.BM(0xfff0c8,.9);sp.castShadow=false;sp.position.copy(q);const v=n.clone().multiplyScalar(-1).add(K.V((Math.random()-.5)*3,(Math.random()-.5)*3,(Math.random()-.5)*3)).multiplyScalar(2.2);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt||.016);sp.material.opacity=.9*(1-e2.t/.35);return e2.t<.35})}
   C.copy(mid).add(K.V((Math.random()-.5)*.04,(Math.random()-.5)*.04,(Math.random()-.5)*.04));return true})});
 // the beam gives: the ball rolls down its length onto the hero
 const hitP=A.clone().setY(1.0);
 K.at(3.15,()=>{phase=1;const p0=C.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.7);C.copy(p0).lerp(hitP,k*k);return k<1})});
 // swallowed: he crosses his arms, dark inside the glow, and comes apart into flakes of light
 K.at(3.62,()=>{phase=3;foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);K.pose(foe,{aR:-1.6,aL:-1.6,aRz:-1.2,aLz:1.2,aRf:-1.4,aLf:-1.4,crouch:.2,lean:-.2,look:.2,lL:0,lR:0},4);K.impact(.12,2);
  const mats=[];foe.o.traverse(m=>{if(m.isMesh&&m.material){m.material=m.material.clone();m.material.transparent=true;mats.push(m.material);m.material.userData.c0=m.material.color.clone()}});const dark=new T.Color(0x1a0a08);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.1);mats.forEach(x=>{x.color.copy(x.userData.c0).lerp(dark,Math.min(1,k*2));x.opacity=1-clamp01((k-.45)/.55)});
   if(k<1&&Math.random()<.8){const fl=K.box(.05,.05,.02,0xffd8a0);fl.material=K.BM(0xffd8a0,.85);fl.castShadow=false;fl.position.copy(foe.pos).add(K.V((Math.random()-.5)*.6,.2+Math.random()*1.5,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*.8,1+Math.random(),(Math.random()-.5)*.8);K.add(fl,(e2,dt)=>{fl.position.addScaledVector(v,dt||.016);fl.material.opacity=.85*(1-e2.t/.8);return e2.t<.8})}
   if(k>=1)foe.o.visible=false;return k<1})});
 // it touches down: the blast swells over the plain (no flash: a slow bloom), the camera pulls back while it grows
 K.at(4.05,()=>{const G=A.clone().setY(.4);ball.userData.done=1;K.impact(.2,3.6);[[3.2,0xfff0d0,2.2,.6],[4.6,0xffb860,2.8,.45],[6,0xff6a2a,3.4,.3]].forEach(([r,c,l,o])=>bloom(K,G,r,c,l,o));
  crater(K,A,2.8,0x2a1a10,R0);cracks(K,A,12,5.5);chunks(K,A.clone().setY(.2),20,R0,6,.32);for(let i=0;i<6;i++)K.at(.2+i*.12,()=>K.dust(A.clone().add(K.V((Math.random()-.5)*6,0,(Math.random()-.5)*6)),4,.6,0x9a7a5a,2));haze(K,A.clone().setY(.4),0x6a5040,10,3.5,3)});
 camZoom(K,4.05,2.4,1.6,.75);
 K.at(4.4,()=>{me.hover=0;K.pose(me,{aR:-.2,aL:-.2,aRz:.25,aLz:-.25,lean:-.1,look:.2},3)});
 // and on out to space: Namek takes the rest of the blow
 K.at(5.6,()=>{const P=space(K,{planet:s.cfg.ground==='namek'?'namek':'earth',dur:2.6,R:60});K.at(.9,()=>{planetBoom(K,P,spotN(K,P,A.clone()),{r:P.R*.6,life:4.4,cols:[0xfff6dc,0xffd27a,0xff9a3a,0xd8501a],scar:.4,t0:.8})})});
 return 6.2};
// ---------- boss finishers, each its own scene ----------
// a pine standing where a finisher will need it (trunk in short lengths, three tiers of needles); snapTree breaks it
function pineAt(K,p,o={}){const g=K.group();g.position.copy(p).setY(0);K.add(g,()=>true);const parts=[],h=o.h||4,r=o.r||.2,wood=o.wood||0x5a4030,nd=o.nd||[0x2a4a32,0x223e2a,0x335a3a];
 if(o.cedar){for(let y=0;y<h*.62;y+=.4){const c=K.cyl(r,r*.92,.4,wood,0,y+.2,0,6);g.add(c);parts.push(c)}for(let i=0;i<4;i++){const c=K.cone(.9-i*.18,h*.32,nd[i%2],0,h*.36+i*h*.17,0,6);g.add(c);parts.push(c)}}
 else{for(let y=0;y<h*.62;y+=.5){const c=K.cyl(r*(1-y/h*.4),r*(1-(y+.5)/h*.4),.5,wood,0,y+.25,0,7);g.add(c);parts.push(c)}
 for(let i=0;i<3;i++){const c=K.cone(1.25-i*.3,1.5,nd[i],0,h*.42+i*.75,0,8);g.add(c);parts.push(c)}}g.traverse(m=>{if(m.isMesh)m.castShadow=true});return {g,h,r,parts,wood}}
// Kaido: Thunder Bagua, the full overhead blow that floored Luffy on the Onigashima roof: the club comes down two-handed on
// top of him; he is slammed flat on his face into the deck, the planks under him splintering up all round, and
// stays pressed into the dent
FIN.kaido=(K,me,foe)=>{const f=fwd(K,me);foe.flags.fin=1;const d=MV.kd_bagua?MV.kd_bagua(K,me,foe)||1.42:1.42;const P=foe.pos.clone().setY(0);
 brace(K,foe,d-.5,.3,{aR:-2.7,aRz:-.35,aRf:-.5,aL:-2.7,aLz:.35,aLf:-.5,look:.55,lean:-.1,lL:-.35,lR:.3},.25);
 K.at(d,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);K.impact(.22,3.4);K.pose(foe,{crouch:.5,lean:.6,look:-.5,aR:-2.6,aL:-2.6,aRz:.3,aLz:-.3},40);
  const q0=foe.o.quaternion.clone(),ax=K.V(0,1,0).cross(f.clone().negate()).normalize();K.add(K.group(),(e)=>{const k=clamp01(e.t/.14);foe.o.quaternion.copy(q0).premultiply(new K.T.Quaternion().setFromAxisAngle(ax,(Math.PI/2-.04)*k));foe.o.position.y=-.1*k;return k<1});
  // the deck boards round him snap and kick up, then clatter back down, broken; the dent stays
  const sc=K.box(2.6,.02,2.6,0x2a2018);sc.position.copy(P).setY(.012);sc.castShadow=false;sc.receiveShadow=false;K.add(sc,()=>true);
  for(let i=0;i<14;i++){const a=i/14*6.28+Math.random()*.3,L=.5+Math.random()*.6;const b=K.box(.18,.06,L,[0x6a4a32,0x5a3e2a,0x7a5a3c][i%3]);b.position.copy(P).add(K.V(Math.cos(a)*.9,.05,Math.sin(a)*.9));b.rotation.y=-a+Math.PI/2;
   debris(K,b,K.V(Math.cos(a)*1.6,2.6+Math.random()*2,Math.sin(a)*1.6),K.V((Math.random()-.5)*10,0,(Math.random()-.5)*10),{half:.03,dcol:0x6a5440})}
  cracks(K,P,10,3.4,0x1a120c);K.dust(P.clone().setY(.1),16,.45,0x7a6650,1.4);haze(K,P,0x8a7660,8,2.6,2.2)});
 return d+1.6};
// Sukuna vs Gojo (manga ch. 223-236): a domain clash, then the World-Cutting Slash. Both make their seals at once -
// Sukuna's hands pressed together, Gojo's crossed fingers - and both domains open: the shrine's blood-red light floods
// the ground on Sukuna's side while Gojo's Unlimited Void swells round him, a dark star-filled sphere. They grind against
// each other along a seam of sparks, the cuts of the shrine raining on the sphere's skin, and the sphere cracks and
// shatters. Then Sukuna raises one hand and draws it across: a single cut through space itself runs the width of the
// world, through everything standing at that height - the scenery behind is sliced and its upper half slides off - and
// through the hero, whose body comes apart at the waist (the owner 12-11)
FIN.sukuna=(K,me,foe)=>{const T=K.T,s=ST(),f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M=me.pos.clone().setY(0);foe.flags.fin=1;me.flags.hold=K.now()+8;
 const gojo=foe.fig==='gojo',mid=M.clone().lerp(A,.5);
 // the seals
 TJswing(K,me,[[0,{}],[.35,{aR:-1.2,aRz:-.75,aRf:-1.9,aL:-1.2,aLz:.75,aLf:-1.9,look:.05}],[3.2,{aR:-1.2,aRz:-.75,aRf:-1.9,aL:-1.2,aLz:.75,aLf:-1.9,look:-.05}],
  [3.7,{aR:-2.3,aRz:.9,aRf:-.3,aL:-.3,aLz:-.2,look:.1,twist:.4,lean:-.05}],[4.0,{aR:-2.3,aRz:.9,aRf:-.3,aL:-.3,aLz:-.2,twist:.45}],[4.12,{aR:-1.5,aRz:-.9,aRf:-.1,aL:-.3,aLz:-.2,twist:-.45,lean:.1},'out'],[5.4,{aR:-1.4,aRz:-.9,aRf:-.1,twist:-.4}],[6.2,{}]],{hold:6.2,rate:22});
 K.at(.05,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.add(K.group(),(e)=>{const k=clamp01(e.t/.3),sh=e.t>1.4?Math.sin(e.t*40)*.03:0;Object.assign(foe.pose,{aR:-1.45*k,aRz:.1,aRf:-1.6*k,aL:.1,look:.05,twist:.5*k+sh,lean:sh});return e.t<3.4})});
 camZoom(K,.2,1.25,.8,.55);
 // Malevolent Shrine manifests behind him (a domain is built by its owner's cursed energy, it isn't stage scenery),
 // rising out of the ground; it sinks away again when the domains collapse
 if(S3.skn){const sh=S3.skn.shrineBuild(K,.7),base=M.clone().addScaledVector(A.clone().sub(M).setY(0).normalize(),-3.6);sh.position.copy(base).setY(-7);sh.rotation.y=Math.atan2(A.x-M.x,A.z-M.z);
  K.at(.35,()=>K.add(sh,(e)=>{const up=ease(clamp01(e.t/.8)),dn=clamp01((e.t-3.0)/.7);sh.position.y=-7+7*up-7*ease(dn);if(e.t<.8&&Math.random()<.5)K.dust(base.clone().add(K.V((Math.random()-.5)*3,0,(Math.random()-.5)*2)),2,.4,0x3a2a2a,1.2);return e.t<3.75}))}
 // the red domain: blood-red light, a dark red flood running over the ground from the shrine side up to the seam
 K.lamp&&K.lamp(0xd81e2a,(e)=>e.t<4&&[M.clone().add(K.V(0,4,0)),Math.min(.6,e.t*1.2)*(e.t<3.4?1:Math.max(0,1-(e.t-3.4)/.6))],.6);
 const red=new T.Mesh(new T.CircleGeometry(1,40),K.BM(0x5a0a10,.0));red.rotation.x=-Math.PI/2;red.position.copy(M).setY(.03);red.castShadow=false;red.material.depthWrite=false;red.scale.setScalar(.01);
 K.at(.4,()=>K.add(red,(e)=>{const k=easeOut(clamp01(e.t/.8));red.scale.setScalar(Math.max(.01,M.distanceTo(A)*.55*k+.01));red.material.opacity=.7*k*(e.t<2.9?1:Math.max(0,1-(e.t-2.9)/.8));return e.t<3.8}));
 // Gojo's Unlimited Void: a dark sphere round him, stars and streams of light inside its skin, a bright galaxy ring
 const R0=Math.min(2.6,M.distanceTo(A)*.45),VG=K.group();VG.position.copy(A).setY(.9);const sph=new T.Mesh(new T.SphereGeometry(1,28,18),new T.MeshBasicMaterial({color:0x0a0c1e,transparent:true,opacity:.78,side:T.DoubleSide,depthWrite:false}));VG.add(sph);
 const rim=new T.Mesh(new T.SphereGeometry(1.02,28,18),new T.MeshBasicMaterial({color:0x8ab0ff,transparent:true,opacity:.18,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending}));VG.add(rim);
 const stars=[];for(let i=0;i<70;i++){const st=new T.Mesh(new T.BoxGeometry(.035,.035,.035),K.BM([0xffffff,0xbfd4ff,0x9a8aff][i%3],.95));const u=Math.random()*2-1,a=Math.random()*6.28,r=.3+Math.random()*.65;st.position.set(Math.sqrt(1-u*u)*Math.cos(a)*r,u*r,Math.sqrt(1-u*u)*Math.sin(a)*r);st.castShadow=false;VG.add(st);stars.push(st)}
 const ring=new T.Mesh(new T.TorusGeometry(.55,.03,4,48),K.BM(0xe8ecff,.7));ring.rotation.x=1.2;ring.castShadow=false;VG.add(ring);VG.scale.setScalar(.01);VG.traverse(m=>{if(m.isMesh)m.castShadow=false});
 let crack=0;K.at(.45,()=>K.add(VG,(e)=>{const t=e.t,grow=easeOut(clamp01(t/.7)),push=t>1.0&&t<2.6?Math.sin(t*7)*.06:0;VG.scale.setScalar(Math.max(.01,R0*grow*(1+push-(t>1.6?(t-1.6)*.08:0))));VG.rotation.y+=.02;ring.rotation.z+=.04;
  sph.material.opacity=.78*(crack?Math.max(0,1-(t-crack)/.35):1);rim.material.opacity=.18+(t>1&&t<2.6?Math.abs(Math.sin(t*23))*.25:0);stars.forEach(st=>st.visible=!crack||t-crack<.25);return !crack||t-crack<.4}));
 // the seam where they meet: sparks and the shrine's cuts raining on the sphere's skin
 for(let i=0;i<34;i++)K.at(1.45+i*.04,()=>{const a=(Math.random()-.5)*2.2,h=.3+Math.random()*1.8;const dir=M.clone().sub(A).setY(0).normalize();const p=A.clone().setY(h).addScaledVector(dir,Math.sqrt(Math.max(0,R0*R0-(h-.9)*(h-.9)))*.98).addScaledVector(sd,a);
  const sl=K.box(.6+Math.random()*.5,.02,.02,0xfff0f0);sl.castShadow=false;sl.position.copy(p);sl.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);K.add(sl,(e)=>{sl.material.opacity=1-e.t/.15;sl.material.transparent=true;return e.t<.15});
  if(i%3===0){const sp=K.glow(.06,i%2?0xff6a6a:0xbfd4ff,.9);sp.castShadow=false;sp.position.copy(p);const v=dir.clone().multiplyScalar(-1).add(K.V((Math.random()-.5)*2,Math.random()*2,(Math.random()-.5)*2));K.add(sp,(e,dt)=>{sp.position.addScaledVector(v,dt||.016);sp.material.opacity=.9*(1-e.t/.3);return e.t<.3})}if(i%6===0)K.impact(.04,1)});
 // the void cracks and shatters; both domains collapse
 K.at(2.85,()=>{crack=2.4;K.impact(.16,2.6);const C=A.clone().setY(.9);for(let i=0;i<26;i++){const sh=K.box(.18+Math.random()*.25,.02,.12+Math.random()*.2,i%3?0x1a1c3a:0x8ab0ff);sh.castShadow=false;const u=Math.random()*2-1,a=Math.random()*6.28,n=K.V(Math.sqrt(1-u*u)*Math.cos(a),u,Math.sqrt(1-u*u)*Math.sin(a));sh.position.copy(C).addScaledVector(n,R0);sh.lookAt(C);
  const v=n.multiplyScalar(1.5+Math.random()),w=Math.random()*6;sh.material=sh.material.clone();sh.material.transparent=true;K.add(sh,(e,dt)=>{dt=dt||.016;v.y-=4*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=w*dt;sh.material.opacity=1-e.t/.7;return e.t<.7})}});
 K.at(2.9,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/.3);Object.assign(foe.pose,{aR:-1.45*(1-k)-.2*k,aRz:.1+.3*k,aRf:-1.6*(1-k),aL:.1,look:-.1*k,twist:.5*(1-k),lean:.12*k});return e.t<3}));
 // the World-Cutting Slash: one line through space the width of the world, at the hero's waist
 const cutY=(foe.h||1.8)*.5;
 K.at(4.12,()=>{K.impact(.3,4.4);const L=90,ln=K.box(L,.035,.035,0xffffff);ln.castShadow=false;ln.position.copy(A).setY(cutY);ln.rotation.y=Math.atan2(-sd.z,sd.x);ln.material=ln.material.clone();ln.material.transparent=true;
  K.add(ln,(e)=>{const k=clamp01(e.t/.08);ln.scale.set(Math.max(.01,k),1+Math.max(0,.6-e.t)*3,1);ln.material.color.setHex(e.t<.25?0xffffff:0x9a1020);ln.material.opacity=e.t<.3?1:Math.max(0,1-(e.t-.3)/1.2);return e.t<1.5});
  const gl=K.box(L,.25,.25,0xffd8d8);gl.castShadow=false;gl.position.copy(ln.position);gl.rotation.y=ln.rotation.y;gl.material=gl.material.clone();gl.material.transparent=true;gl.material.depthWrite=false;K.add(gl,(e)=>{gl.material.opacity=.5*(1-e.t/.35);return e.t<.35});
  sliceWorld(K,A,cutY,sd,30);
  splitBody(K,foe,sd,[{n:K.V(0,1,0),at:A.clone().setY(cutY+.02)}])});
 return 6.4};
// everything in the world that stands across height y (within rad of C) is cut there: the part below stays, the part
// above slides a little along dir off the cut and settles a hair lower (the World-Cutting Slash)
function sliceWorld(K,C,y,dir,rad){const s=ST(),T=K.T;if(s&&s.R)s.R.localClippingEnabled=true;const box=new T.Box3(),c=K.V();const below=new T.Plane(K.V(0,-1,0),y),above=new T.Plane(K.V(0,1,0),-y);let n=0;
 s.world.updateMatrixWorld(true);const list=[];s.world.traverse(m=>{if(!m.isMesh||m.isInstancedMesh||!m.visible)return;box.setFromObject(m);if(box.isEmpty()||box.min.y>y-.02||box.max.y<y+.02)return;box.getCenter(c);if(Math.hypot(c.x-C.x,c.z-C.z)>rad)return;const sz=box.getSize(K.V());if(sz.x>25||sz.z>25)return;list.push(m)});
 list.forEach(m=>{if(n++>260)return;const cm=x=>{x=safeMat(x);x.clippingPlanes=[below];x.clipShadows=true;return x};const top=new T.Mesh(m.geometry,Array.isArray(m.material)?m.material.map(x=>{x=safeMat(x);x.clippingPlanes=[];return x}):safeMat(m.material));
  m.material=Array.isArray(m.material)?m.material.map(cm):cm(m.material);
  // the top half: same mesh, clipped to above the cut by a plane that rides with it
  const pl=new T.Plane(K.V(0,1,0),-y);(Array.isArray(top.material)?top.material:[top.material]).forEach(x=>{x.clippingPlanes=[pl];x.clipShadows=true});m.matrixWorld.decompose(top.position,top.quaternion,top.scale);top.castShadow=m.castShadow;
  const sl=.35+Math.random()*.35,drop=.04+Math.random()*.06,tilt=(Math.random()-.5)*.05,q0=top.quaternion.clone(),p0=top.position.clone();K.add(top,(e)=>{const k=easeOut(clamp01((e.t-.15)/.6));top.position.copy(p0).addScaledVector(dir,sl*k);top.position.y-=drop*k;
   top.quaternion.copy(q0).premultiply(new T.Quaternion().setFromAxisAngle(dir.clone().cross(K.V(0,1,0)).normalize(),tilt*k));top.updateMatrixWorld(true);pl.constant=-(y-drop*k);return true})})}
// Akaza: Destructive Death: Annihilation Type (the Mugen Train dawn fight): a storm of blows lifts the target off its
// feet and fires it back into the edge of the forest; it hits a pine full on, the trunk snaps where it struck and the
// whole crown comes down across the clearing, the body dropping at the foot of the stump
FIN.akaza=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x);foe.flags.fin=1;const A=foe.pos.clone().setY(0),M0=me.pos.clone(),M1=A.clone().addScaledVector(f,-.55);me.flags.hold=K.now()+6;
 // the Mugen Train dawn: the Compass Needle spreads under Akaza's feet, he drops low, and in one step he is inside
 // the enemy's guard with his fist driven clean through its chest. The enemy grips his arm with both hands and does
 // not let go; he wrenches it free, flicks the blood from his knuckles, and the enemy pitches forward onto its face
 K.at(0,()=>{if(S3.akz&&S3.akz.compass)S3.akz.compass(K,me,1.6,2.0)});
 TJswing(K,me,[[0,{crouch:.1,aR:-.3,aRz:.2,aRf:-1.4,aL:-.6,aLz:-.3,aLf:-1.2}],[.4,{crouch:.38,lean:.35,twist:.45,aR:-.2,aRz:.45,aRf:-1.6,aL:-1.1,aLz:-.3,aLf:-1.1,lL:-.5,lR:.4,look:.1}],
  [.62,{crouch:.22,lean:.45,twist:-.5,aR:-1.55,aRz:-.05,aRf:0,aL:-.3,aLz:.4,aLf:-1.4,lL:-.75,lR:.6,look:0},'in'],[2.1,{crouch:.22,lean:.45,twist:-.5,aR:-1.55,aRz:-.05,aRf:0,aL:-.3,aLz:.4,aLf:-1.4,lL:-.75,lR:.6}],
  [2.4,{crouch:.1,lean:-.1,twist:.2,aR:-.6,aRz:.5,aRf:-1.2,aL:-.4,aLz:-.2,lL:-.2,lR:.2}],[2.7,{aR:-.2,aRz:.9,aRf:-.2,aL:-.4,aLz:-.2,lean:0,twist:0,crouch:0,lL:0,lR:0}],[3.4,{aR:-.3,aRz:.2,aRf:-.3,aL:-.3,aLz:-.2}]],{hold:2.5,rate:30});
 K.add(K.group(),(e)=>{const t=e.t;let p=null;if(t>.5&&t<.64)p=M0.clone().lerp(M1,easeOut((t-.5)/.14));else if(t>2.1&&t<2.4)p=M1.clone().addScaledVector(f,-1.1*ease((t-2.1)/.3));if(p){me.pos.copy(p);me.o.position.copy(p);me.vel.set(0,0,0)}return t<2.45});
 K.at(2.42,()=>{const p=M1.clone().addScaledVector(f,-1.1);me.pos.copy(p);me.o.position.copy(p)});
 for(let i=0;i<6;i++)K.at(.5+i*.025,()=>{const m=K.glow(.18,0xd8f0ff,.35);m.castShadow=false;m.material.depthWrite=false;m.position.copy(M0.clone().lerp(M1,i/6)).setY(.9);K.add(m,(e)=>{m.material.opacity=.35*(1-e.t/.3);return e.t<.3})});
 K.at(.64,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.18,2.8);const back=K.chest(foe).addScaledVector(f,.35);K.ring(K.chest(foe).addScaledVector(f,-.2),0xd8f0ff,1.0,.25,.5);
  for(let i=0;i<10;i++){const m=K.box(.05,.05,.05,i%2?0x9a1a22:0x7a1018);m.castShadow=false;m.position.copy(back);const v=f.clone().multiplyScalar(2+Math.random()*2).addScaledVector(sd,(Math.random()-.5)*2).add(K.V(0,.5+Math.random()*1.5,0));K.add(m,(e,dt)=>{if(m.position.y>.03){v.y-=9.8*dt;m.position.addScaledVector(v,dt)}else{m.position.y=.03;m.scale.set(1.8,.2,1.8)}return e.t<5})}
  K.add(K.group(),(e)=>{const t=e.t;foe.vel.set(0,0,0);const tr=Math.sin(t*28)*.04*Math.max(0,1-t/1.4);
   if(t<.18){const q=easeOut(t/.18);foe.pos.copy(A).addScaledVector(f,.08*q);foe.o.position.copy(foe.pos);Object.assign(foe.pose,{lean:-.25*q,look:.35*q,aR:.3*q,aRz:.8*q,aL:.3*q,aLz:-.8*q,lL:0,lR:0})}
   else if(t<1.46){const q=ease(clamp01((t-.18)/.3));Object.assign(foe.pose,{lean:-.25+.55*q+tr,look:.35-.75*q,aR:-1.1*q,aRz:-.5*q,aRf:-1.0*q,aL:-1.1*q,aLz:.5*q,aLf:-1.0*q})}
   else if(t<1.9){const q=easeOut((t-1.46)/.3);Object.assign(foe.pose,{lean:.3+.15*q,look:-.4-.2*q,aR:-1.1+1.1*q,aRz:-.5+.6*q,aRf:-1+.8*q,aL:-1.1+1.1*q,aLz:.5-.6*q,aLf:-1+.8*q})}
   return t<1.9})});
 topple(K,foe,2.55,sd.clone().addScaledVector(f,.3).normalize(),.6,{dust:5,sink:-.14,ang:Math.PI/2-.12});
 camZoom(K,.45,1.25,.5,.5);
 return 4.2};
// hurled up-left on screen (into the pines by the train) so the whole flight stays in frame
const akDir=(K,me)=>{const f=fwd(K,me);return f.clone().multiplyScalar(.35).add(K.V(-f.z,0,f.x)).normalize()};
// the clearing's own cedar nearest the line of the blow: the real tree is swapped for a breakable one of the very same
// shape and colours at the same spot (trunk + four tiers), so it is that tree that snaps
SET.akaza=(K,me,foe)=>{const f=akDir(K,me),aim=foe.pos.clone().addScaledVector(f,4.5);const w=ST().world;let best=null,bd=1e9;
 w.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&o.material.color&&o.material.color.getHex()===0x3a2a22&&o.geometry.parameters.width<.3){const dd=o.position.clone().setY(0).distanceTo(aim.clone().setY(0));if(dd<bd){bd=dd;best=o}}});
 if(!best||bd>3)return pineAt(K,foe.pos.clone().addScaledVector(f,2.9),{h:4.4,r:.22});
 const x=best.position.x,z=best.position.z,h=best.geometry.parameters.height/.4;w.traverse(o=>{if(o.isMesh&&Math.abs(o.position.x-x)<.01&&Math.abs(o.position.z-z)<.01)o.visible=false});
 return pineAt(K,K.V(x,0,z),{h,r:.11,cedar:1,wood:0x3a2a22,nd:[0x234434,0x1e3a2c]})};
// Madara: Tengai Shinsei, as at the war: two meteors, the second falling behind the first all along. The first comes
// down right on top of the hero: he sees its shadow spread over him, throws his arms up to brace, and it lands on him,
// driving him into the earth. Then the second breaks out of the cloud and lands squarely on top of the first, which
// splits under it into great cracked pieces round the bigger rock now sitting on the heap (the owner 12-11: both must hit).
// a landed meteor bursts (the owner 12-11: a meteor never just sits there): a white-hot flash of fire at the point of impact, then
// its broken pieces are thrown out in a ring - never toward the one who called it (avoid) - bounce and lie round the crater
function meteorBurst(K,A,avoid,R,n=9,sz0=.35){const aw=avoid?Math.atan2(avoid.z-A.z,avoid.x-A.x):null;fireBlast(K,A.clone().setY(.5),1.8,{n:16,puffs:12,smoke:10});
 for(let i=0;i<n;i++){let a=i/n*6.28+Math.random()*.4;if(aw!=null){const da=Math.atan2(Math.sin(a-aw),Math.cos(a-aw));if(Math.abs(da)<.7)a=aw+Math.sign(da||1)*.7}
  const sz=sz0+Math.random()*.45,c=K.ball(sz,R[i%R.length],0,0,0,1);c.scale.set(1,.8,1.1);c.position.copy(A).add(K.V(Math.cos(a)*.8,1.2+Math.random(),Math.sin(a)*.8));
  const v=K.V(Math.cos(a)*(5+Math.random()*3),4+Math.random()*3,Math.sin(a)*(5+Math.random()*3)),sp=K.V(Math.random()*6-3,Math.random()*6-3,0);let rest=false;
  K.add(c,(e,dt)=>{if(rest)return true;dt=Math.min(dt||.016,.05);v.y-=14*dt;c.position.addScaledVector(v,dt);c.rotation.x+=sp.x*dt;c.rotation.y+=sp.y*dt;
   if(c.position.y<sz*.45){c.position.y=sz*.45;if(Math.abs(v.y)>2.5){v.y*=-.3;v.x*=.5;v.z*=.5;sp.multiplyScalar(.5)}else{rest=true;K.dust(c.position.clone().setY(.1),2,.2,0x8a7058,.6)}}return true})}}
FIN.madara=(K,me,foe)=>{const f=fwd(K,me),T=K.T,R=rocks(),rock=S3.mdRock;me.flags.hold=K.now()+6;const A=foe.pos.clone().setY(0);
 K.pose(me,{aR:-2.9,aRz:-.1,aRf:-.1,look:.35,lean:-.1},3);K.at(3.6,()=>K.pose(me,{aR:-.3,look:0,lean:0},3));
 // one meteor: falls slowly at first, faster and faster (q=k*k), embers trailing, a red glow under it; its shadow grows
 const drop=(t0,dur,from,to,r,land)=>{K.at(t0,()=>{const m=rock?rock(K,r):K.ball(r,0x5a4a44);m.position.copy(from);const sh=new T.Mesh(new T.CircleGeometry(1,24),K.BM(0x000000,0));sh.rotation.x=-Math.PI/2;sh.position.copy(to).setY(.021);sh.castShadow=false;K.add(sh,(e)=>{const k=clamp01(e.t/dur);sh.scale.setScalar(r*(.4+1.4*k));sh.material.opacity=.4*k;return e.t<dur+.05});
  K.add(m,(e)=>{const k=Math.min(1,e.t/dur),q=k*k;m.position.lerpVectors(from,to,q);m.rotation.x+=.008;m.rotation.z+=.005;if(k>.15&&Math.random()<.5){const sm=K.glow(.3,0x6a5a50,.5);sm.castShadow=false;sm.position.copy(m.position).add(K.V((Math.random()-.5)*r,r*.8,(Math.random()-.5)*r));K.add(sm,(e2)=>{sm.material.opacity=.5*(1-e2.t/.6);sm.scale.setScalar(1+e2.t*2);return e2.t<.6})}
   if(k>=1&&!m.userData.landed){m.userData.landed=1;land(m)}return !m.userData.gone})})};
 const sky=v=>v.clone().add(K.V(-3,13,-K.toward(me)*4));
 K.lamp&&K.lamp(0xff6a2a,(e)=>e.t<5.2&&[A.clone().add(K.V(0,3,0)),e.t<1.6?e.t*.35:e.t<2.2?.55:e.t<3.6?.4:e.t<4.6?.7:Math.max(0,.7-(e.t-4.6))],2);
 // the hero looks up as the shadow spreads over him and braces, arms over his head, knees bent
 brace(K,foe,.7,.6,{crouch:.45,lean:-.15,look:.6,aR:-2.7,aRz:.35,aRf:-.6,aL:-2.7,aLz:-.35,aLf:-.6,lL:-.4,lR:.3},.4);
 const r1=1.6;let first=null;const T1=A.clone().setY(r1*.55);
 drop(.1,1.6,sky(A),T1,r1,(m)=>{first=m;K.impact(.26,3.6);foe.flags.sinkOK=1;foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+30;const y0=foe.pos.y;
  K.add(K.group(),(e)=>{const k=Math.min(1,e.t/.08);foe.pos.y=y0-(foe.h||1.8)*.6*k;foe.o.position.y=foe.pos.y;if(k>=1){foe.flags.hidden=1;foe.o.visible=false}return k<1});
  K.add(K.group(),(e)=>{T1.y=r1*.55-.25*easeOut(clamp01(e.t/.15));return e.t<.15});
  crater(K,A,2.6,0x2a2018,R,1,.3);cracks(K,A,10,3.4);chunks(K,A.clone().setY(.4),16,R,6,.3);K.dust(A.clone().setY(.2),14,.5,0x8a7058,1.6);haze(K,A.clone().setY(.5),0x8a7a68,8,3,2.6)});
 // the second lands on top of the first
 const r2=1.9,top=A.clone().setY(r1*.55-.25+r1*.85+r2*.8);
 drop(2.4,1.8,sky(A).add(K.V(-2,4,0)),top,r2,(m)=>{K.impact(.3,4.2);
  // it doesn't stay: both rocks burst apart in the blast (the meteor is gone, a ring of its broken pieces is thrown out
  // and lands round the crater, and only the crater is left where it struck)
  m.userData.gone=1;if(first){first.userData.gone=1}
  meteorBurst(K,A,me.pos,R,9);
  crater(K,A,3.6,0x2a2018,R,1,.4);cracks(K,A,14,4.6);chunks(K,A.clone().add(K.V(0,1.2,0)),24,R,7,.34);haze(K,A.clone().add(K.V(0,.8,0)),0x8a7a68,12,4,3.4)});
 // he doesn't stay to watch: a crouch, then a long back-flip leap away from the impact point before the second one hits
 const M0=me.pos.clone().setY(0),away=M0.clone().sub(A).setY(0);if(away.lengthSq()<.01)away.set(0,0,-K.toward(me));away.normalize();const MJ=M0.clone().addScaledVector(away,3.2);
 K.at(3.25,()=>K.pose(me,{crouch:.45,lean:.25,aR:-.6,aRz:.4,aL:-.6,aLz:-.4,look:.2},.2));
 K.at(3.45,()=>{K.pose(me,{crouch:0,lean:-.35,aR:-2.4,aRz:.5,aL:-2.4,aLz:-.5,lL:-.9,lR:-.6,look:.3},.55);K.hop(me,MJ,0,.7,2.4);K.dust(M0.clone().setY(.1),6,.25,0x8a7058,.8)});
 K.at(4.15,()=>K.pose(me,{crouch:.35,lean:.15,aR:-.5,aRz:.6,aL:-.4,aLz:-.6,look:-.1},.4));
 // the second impact: a huge blast that blows the whole area away - a white-hot core, an orange fireball rolling up and
 // out, a ground shockwave ring and everything standing in its radius torn up and thrown outward
 K.at(4.2,()=>{const G=A.clone().setY(1.2);K.impact(.34,5);[[5,0xfff2d8,1.6,.75],[8,0xffc070,2.2,.55],[11,0xff7a30,2.8,.4],[14,0x8a5a3a,3.4,.3]].forEach(([r,c,l,o])=>bloom(K,G,r,c,l,o));
  fireBlast(K,A.clone().setY(.6),2.4,{n:22,puffs:18,smoke:14});for(let i=0;i<3;i++)K.at(i*.14,()=>K.flatRing(A.clone().setY(.05),i?0xc8a078:0xfff0d0,6+i*5,.25,.9));
  blastWorld(K,A,26,13);haze(K,A.clone().setY(1),0x7a6a58,18,6,4.5);
  // the wind of it reaches Madara: his cloak and hair whip back, he braces low
  K.at(.25,()=>{K.pose(me,{crouch:.45,lean:.4,aR:-1.6,aRz:.2,aRf:-1.4,aL:-.6,aLz:-.5,look:-.2},1.4);K.dust(me.pos.clone().setY(.1),5,.25,0x8a7058,.8)})});
 camZoom(K,3.9,1.75,1.1,.85);
 return 6.6};
// Scar: Destruction (his right arm's deconstruction alchemy): he slaps his palm to the street and the destruction
// runs along the ground toward the target - each paving stone bursting upward in turn, a line of red alchemy light
// racing ahead - and erupts under its feet, hurling it up and over; it lands on its back among the broken stones, the
// torn-up line left in the street behind it
FIN.scar=(K,me,foe)=>{const f=fwd(K,me),R=rocks();me.flags.hold=K.now()+2.6;K.pose(me,{crouch:.5,lean:.6,aR:-.9,aRz:-.1,aRf:-.2,look:-.3},6);
 const s0=me.pos.clone().addScaledVector(f,.7).setY(0),L=foe.pos.distanceTo(me.pos)-.7;
 for(let i=0;i<=Math.ceil(L/.42);i++)K.at(.35+i*.05,()=>{const q=s0.clone().addScaledVector(f,Math.min(L,i*.42)).add(K.V((Math.random()-.5)*.3,0,0));const ring=K.flatRing(q.clone().setY(.06),0xff4a3a,.5,.22,.4);
  const hole=K.box(.42,.02,.4,0x1a120c);hole.position.copy(q).setY(.012);hole.castShadow=false;hole.receiveShadow=false;K.add(hole,()=>true);
  for(let j=0;j<3;j++){const s=.14+Math.random()*.1;const b=K.box(s*1.4,s,s*1.2,R[j%3]);b.position.copy(q).add(K.V((Math.random()-.5)*.3,.1,(Math.random()-.5)*.3));debris(K,b,K.V((Math.random()-.5)*1.4,2+Math.random()*2.4,(Math.random()-.5)*1.4),K.V(Math.random()*10,Math.random()*10,0),{half:s/2})}
  K.dust(q.clone().setY(.08),2,.25,0x8a7a6a,.9);if(i%3===0)K.impact(.04,.8)});
 const T0=.35+Math.ceil(L/.42)*.05+.05,A=foe.pos.clone();
 brace(K,foe,.35,.3,{look:-.5,lean:-.3,aR:-.6,aRz:.9,aL:-.6,aLz:-.9,lL:-.5,lR:.45},Math.max(.1,T0-.65));
 K.at(T0,()=>{K.impact(.16,2.6);chunks(K,A.clone().setY(.1),12,R,6,.26);cracks(K,A,8,2.6)});
 const g=akDir(K,me);toss(K,foe,T0,1.0,()=>[A.clone().setY(.9),A.clone().addScaledVector(g,.6).setY(3.0),A.clone().addScaledVector(g,1.7).setY(1.9),A.clone().addScaledVector(g,2.3).setY(.12)],{spin:-6.6*Math.sign(f.z),lie:1,land:(p)=>{K.dust(p.clone().setY(.08),8,.3);K.impact(.08,1.4)}});
 K.at(T0+.3,()=>K.pose(me,{},6));return T0+1.9};
// Aura: the Scale of Obedience. The souls are weighed and the target's is the lighter; its will is hers now. It walks
// stiffly forward like a puppet, stops before her, kneels and bows its head - and stays there, the light going out
// of it, one more of her headless army
FIN.aura=(K,me,foe)=>{const f=fwd(K,me);const d=MV.aura_weigh?MV.aura_weigh(K,me,foe)||1:1;const A=foe.pos.clone();me.flags.hold=K.now()+d+7;
 // Auserlese: the scale tips toward Aura, so the weighed one's body is hers. The enemy clutches at her chest as the
 // mana is pulled out of her, fights it for a moment, then her limbs go slack and she marches like a marionette
 // past Aura to the edge of the field, turns about and takes her place at the front of the headless army
 const side=K.V(f.z,0,-f.x),me0=me.pos.clone();
 const T=K.V(Math.max(-1.4,Math.min(1.6,A.x)),0,-6.05),via=me0.clone().addScaledVector(side,1.15);
 const path=new K.T.CatmullRomCurve3([A.clone(),A.clone().lerp(me0,.45).addScaledVector(side,.35),via,via.clone().lerp(T,.55).addScaledVector(side,-.3),T]);
 const W0=d,W1=d+1.55,W2=W1+3.4,W3=W2+.45;
 K.at(W0,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.vel.set(0,0,0);foe.flags.hold=K.now()+30;
  K.flatRing(foe.pos.clone().setY(.06),0xb070ff,.9,.25,.9);
  K.add(K.group(),(e)=>{const t=e.t+W0;
   if(t<W0+.55){// the pull: hands fly to the chest, the shoulders curl, a half step back as the knees give
    const k=clamp01((t-W0)/.55),q=easeOut(k);foe.pos.copy(A).addScaledVector(f,.28*q);foe.o.position.copy(foe.pos);
    Object.assign(foe.pose,{aR:-1.25*q,aRz:-.75*q,aRf:-.9*q,aL:-1.1*q,aLz:.7*q,aLf:-.9*q,lean:.32*q,look:-.35*q,lL:-.18*q,lR:.22*q,twist:0})}
   else if(t<W1){// resisting: shaking, one hand claws at her own head, the other arm drops; then the strings take her
    const k=clamp01((t-W0-.55)/1.0),sh=Math.sin(t*41)*.06*(1-k*.7);const B=A.clone().addScaledVector(f,.28);foe.pos.copy(B);foe.pos.x+=sh*.4;foe.o.position.copy(foe.pos);
    if(k<.7){const r=k/.7;Object.assign(foe.pose,{aR:-1.25-1.1*r+sh,aRz:-.75+.3*r,aRf:-.9-.5*r,aL:-1.1+.7*r,aLz:.7-.4*r,aLf:-.9+.6*r,lean:.32-.5*r+sh,look:-.35+.55*r,twist:sh*2})}
    else{const r=(k-.7)/.3,j=r<.35?Math.sin(r*30)*.08:0;Object.assign(foe.pose,{aR:-.45+j,aRz:.05,aRf:-.25,aL:-.45-j,aLz:-.05,aLf:-.25,lean:.18,look:-.5+j,twist:0,lL:0,lR:0})}}
   else if(t<W2){// the puppet march: stiff knees, steps snapped down on a beat, head lolling, arms swinging dead
    const k=clamp01((t-W1)/(W2-W1)),u=k<.08?k*k/.16:k>.92?1-(1-k)*(1-k)/.16:k-.04;const p=path.getPointAt(Math.max(0,Math.min(1,u)));const tg=path.getTangentAt(Math.max(0,Math.min(1,u)));
    foe.pos.copy(p);const ph=(t-W1)*3.4*Math.PI,st=Math.sign(Math.sin(ph))*Math.pow(Math.abs(Math.sin(ph)),.35);foe.o.position.copy(foe.pos);foe.o.position.y=Math.abs(Math.cos(ph))*.035;
    foe.o.rotation.y=Math.atan2(tg.x,tg.z);Object.assign(foe.pose,{lL:st*.42,lR:-st*.42,aR:-.4-st*.12,aL:-.4+st*.12,aRz:.05,aLz:-.05,aRf:-.2,aLf:-.2,lean:.12,look:-.45+Math.sin(ph*.5)*.08,twist:st*.06})}
   else{// about-face into the rank, heels together, the fist brought to the breastplate like the knights behind her
    const k=clamp01((t-W2)/.45),q=ease(k);const tg=path.getTangentAt(1);const y0=Math.atan2(tg.x,tg.z);let y1=0;foe.pos.copy(T);foe.o.position.copy(T);
    foe.o.rotation.y=y0+((((y1-y0)%(Math.PI*2))+Math.PI*3)%(Math.PI*2)-Math.PI)*q;
    const s2=clamp01((t-W3)/.4);Object.assign(foe.pose,{lL:0,lR:0,aR:-.4-.75*s2,aRz:.05-.75*s2,aRf:-.2-1.1*s2,aL:-.15,aLz:-.08,aLf:-.1,lean:0,look:-.15-.35*clamp01((t-W3-.6)/.5),twist:0})}
   return t<W3+4});
  // the light leaving her: colours sink toward the grey of the army's plate
  K.at(W3+.4,()=>{K.flatRing(T.clone().setY(.06),0xb070ff,.8,.25,.9);K.add(K.group(),(e)=>{const k=clamp01(e.t/1.6);foe.o.traverse(m=>{if(m.isMesh&&m.material)for(const x of [].concat(m.material)){if(x.color){if(!x.userData.c0){x.userData.c0=x.color.clone();}const g=x.userData.c0;const l=(g.r+g.g+g.b)/3;x.color.setRGB(lerp(g.r,l*.42,k),lerp(g.g,l*.42,k),lerp(g.b,l*.48,k))}}});return k<1})});
  // Aura's gaze follows her new soldier
  K.add(K.group(),(e)=>{const t=e.t+W0;if(t>W1&&t<W3+3){const v=foe.pos.clone().sub(me.pos);const dy=((Math.atan2(v.x,v.z)-me.o.rotation.y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;me.o.rotation.y+=dy*.06}return t<W3+3})});
 // camera eases out and back so the march to the army stays in frame
 camZoom(K,W1+.2,1.3,1.4,.4);
 return W3+2.6};
// Kaido: Thunder Bagua - the club comes down and drives the enemy into the island floor
// Sukuna: Divine Flame (Fuga) - the fire arrow lands and the shrine grounds go up in a firestorm
// Akaza: Destructive Death: Annihilation Type - the barrage ends on a fist through the guard, the enemy hurled into the trees
// Madara: Tengai Shinsei - the meteor falls on the enemy and leaves a vast smoking crater
// Scar: Destruction - his right arm breaks the ground apart under the enemy
// Aura: Auserlese - the scale tips, and the enemy kneels and falls under her command
// ---- the second batch of boss finishers: each its own scene, its own body motion, its own terrain or prop break ----
const mvRun=(K,me,foe,name,def)=>{const r=MV[name]?MV[name](K,me,foe):null;const m=S3.meta&&S3.meta[name];return (typeof r==='number'&&r>0)?r:(m&&m.d)||def};
const sideOf=(K,me)=>{const f=fwd(K,me);return K.V(f.z,0,-f.x)};
const glowStrip=(K,w,L,c,op)=>{const m=K.box(w,.02,L,c);m.material=K.BM(c,op).clone();m.castShadow=false;m.receiveShadow=false;return m};
// Muscular: the fibre-swollen haymaker. The enemy doesn't fly clean - it hits the ground and skips like a stone,
// three bounces each lower and shorter, a spray of dirt at each, rolling to a stop against a boulder on the ledge that
// cracks and sheds pieces where the body slams in
FIN.muscular=(K,me,foe)=>{const f=fwd(K,me),R=rocks();foe.flags.fin=1;const d=mvRun(K,me,foe,'musc_punch',.5);const A=foe.pos.clone().setY(0);
 // Deku sees the haymaker coming and crosses his arms; the blow lands on the guard and shoves him back along the
 // ground on his heels. The guard breaks, his arms are flung wide - and Muscular, fibres swelling over both arms,
 // steps in, raises both fists together and hammers him straight down into the forest floor
 const B=A.clone().addScaledVector(f,2.0);
 K.at(d-.28,()=>{foe.flags.hold=K.now()+30;K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.2));Object.assign(foe.pose,{aR:-1.45*k,aRz:-.85*k,aRf:-.9*k,aL:-1.45*k,aLz:.85*k,aLf:-.9*k,lean:.18*k,look:-.2*k,lL:-.3*k,lR:.25*k,twist:0});return e.t<.2})});
 K.at(d,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);let lastQ=0;K.add(K.group(),(e)=>{foe.vel.set(0,0,0);const t=e.t;
   if(t<.45){const q=easeOut(t/.45);foe.pos.copy(A).lerp(B,q);foe.o.position.copy(foe.pos);const sh=Math.sin(t*50)*.04*(1-q);
    Object.assign(foe.pose,{aR:-1.45+sh,aRz:-.85,aRf:-.9,aL:-1.45-sh,aLz:.85,aLf:-.9,lean:.3,look:-.25,lL:-.45,lR:.35});
    const L=A.distanceTo(foe.pos);while(lastQ<L-.1){lastQ+=.1;for(const s2 of [-1,1]){const g=K.box(.08,.012,.12,0x3a2e22);g.position.copy(A).addScaledVector(f,lastQ).addScaledVector(K.V(f.z,0,-f.x),s2*.12).setY(.02);g.lookAt(g.position.clone().add(f));g.castShadow=false;K.add(g,()=>true)}}
    if(Math.random()<.4)K.dust(foe.pos.clone().setY(.05),2,.15,0x7a6a58,.7)}
   else if(t<.75){// the guard is broken open: arms thrown out, chest exposed, staggering upright
    const q=easeOut((t-.45)/.3);Object.assign(foe.pose,{aR:-1.45+1.0*q,aRz:-.85+1.85*q,aRf:-.9+.7*q,aL:-1.45+1.0*q,aLz:.85-1.85*q,aLf:-.9+.7*q,lean:.3-.55*q,look:-.25+.5*q,lL:-.2,lR:.2})}
   return t<.75})});
 // Muscular closes the gap and brings both fists down together
 K.at(d+.45,()=>{const m0=me.pos.clone(),m1=B.clone().addScaledVector(f,-1.8);me.flags.hold=K.now()+8;
  if(me.b.fib)K.add(K.group(),(e)=>{me.b.fib.forEach(q=>q.userData.grow(Math.min(1,.5+e.t*1.6)));return e.t<3});
  K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.25));me.pos.lerpVectors(m0,m1,k);me.o.position.copy(me.pos);me.vel.set(0,0,0);return e.t<.25});
  TJswing(K,me,[[0,{aR:-1.2,aRz:.2,aL:-1.2,aLz:-.2,lean:.1,crouch:.1}],[.3,{aR:-3.0,aRz:-.35,aRf:-.4,aL:-3.0,aLz:.35,aLf:-.4,lean:-.3,crouch:0,look:.15,lL:-.35,lR:.3}],
   [.5,{aR:-.9,aRz:-.5,aRf:0,aL:-.9,aLz:.5,aLf:0,lean:.6,crouch:.3,look:-.4},'in'],[1.6,{aR:-.8,aRz:-.45,aL:-.8,aLz:.45,lean:.5,crouch:.3,look:-.45}],[2.6,{aR:-.5,aRz:.9,aRf:-1.6,aL:-.5,aLz:-.9,aLf:-1.6,lean:-.15,crouch:0,look:.2}]],{hold:2,rate:24});});
 // the hammer lands: he is driven down on his back into a crater, the ground buckling round him
 K.at(d+.95,()=>{foe.flags.sinkOK=1;K.impact(.2,3.4);const C=B.clone(),C2=B.clone().addScaledVector(f,.75);crater(K,C2,1.45,0x2a2018,R);cracks(K,C2,10,3.4);chunks(K,C.clone().setY(.15),8,R,4.5,.16);K.flatRing(C.clone().setY(.06),0xd8c8a8,3.2,.4,.7);
  for(let i=0;i<8;i++)K.at(i*.03,()=>K.dust(C.clone().add(K.V((Math.random()-.5)*2.4,0,(Math.random()-.5)*2.4)),3,.4,0x7a6a58,1.4));haze(K,C.clone().setY(.3),0x6a5a48,6,2.4,1.6);
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.18));foe.pos.copy(C);foe.o.position.copy(C).setY(.02*k+(e.t>.18&&e.t<.5?Math.sin((e.t-.18)/.32*Math.PI)*.08:0));foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-f.x,-f.z);foe.o.rotation.x=-1.48*k;
   Object.assign(foe.pose,e.t<.5?{aR:-2.9,aRz:.6,aL:-2.9,aLz:-.6,lL:-.25,lR:.1,lean:0,look:.3}:{aR:-2.6,aRz:.9,aRf:-.2,aL:-.4,aLz:-.5,lL:-.35,lR:.05,lean:0,look:.45});return e.t<8})});
 camZoom(K,d-.1,1.45,.7,.45);
 return d+3.0};
// the ledge's own boulder nearest where the bounces end: struck low, it splits in two along the blow, the halves
// rocking apart and settling, a crack line and chips round it
SET.muscular=(K,me,foe)=>{const g=akDir(K,me),aim=foe.pos.clone().addScaledVector(g,4.2);let B=null,bd=1e9;ST().world.traverse(o=>{if(o.isMesh&&o.geometry.type==='IcosahedronGeometry'&&o.geometry.parameters.radius>.4&&o.position.y<1){const dd=o.position.distanceTo(aim.clone().setY(o.position.y));if(dd<bd){bd=dd;B=o}}});
 if(!B||bd>2.5)return null;const c=B.position.clone(),u=c.clone().setY(0).sub(foe.pos.clone().setY(0)).normalize(),rad=B.geometry.parameters.radius*B.scale.x;
 return {wp:c.clone().addScaledVector(u,-rad*.95).setY(.55),split(v){if(this.done)return;this.done=1;const n=v.clone().setY(0).normalize(),sd=K.V(n.z,0,-n.x);B.visible=false;K.impact(.12,2.2);
  for(const s of [-1,1]){const h=B.clone();h.visible=true;h.scale.set(B.scale.x*.55,B.scale.y,B.scale.z*.95);const p0=c.clone().addScaledVector(sd,s*rad*.48);h.position.copy(p0);h.matrixAutoUpdate=true;K.s.fxRoot.add(h);
   K.add(h,(e)=>{const k=easeOut(clamp01(e.t/.45));h.position.copy(p0).addScaledVector(sd,s*.28*k).addScaledVector(n,.12*k);h.rotation.set(B.rotation.x,B.rotation.y,B.rotation.z);h.rotateOnWorldAxis(n,s*.32*k);return true})}
  chunks(K,c.clone().setY(.6),7,[0x6a6a72,0x5a5a62,0x7a7a82],2.4,.16,n);pebbles(K,c.clone().setY(.4),14,[0x6a6a72,0x5a5a62],n,2.2);K.dust(c.clone().setY(.3),6,.3,0x7a7a72,1);cracks(K,c.clone().setY(0),4,1.4)}}};
// Ginjo: Cross of Scaffold. Two cuts, one from each side, cross on the body; the X burns green into the floor of
// Yukio's game world and pixel blocks break loose from the gash and float up. The enemy stays standing a heartbeat,
// staggers back two steps, drops to its knees and falls forward onto its face across the X
FIN.ginjo=(K,me,foe)=>{const f=fwd(K,me);foe.flags.fin=1;const A=foe.pos.clone().setY(0),M0=me.pos.clone(),M1=A.clone().addScaledVector(f,-1.55);me.flags.hold=K.now()+6;
 // Cross of Scaffold: what Ginjo's Fullbring really does - it takes another's power. He closes in and runs the enemy
 // through with the cross-guarded sword; the enemy's own power pours out of the wound and up the blade into the
 // cross as green light, until it is empty. He draws the blade out, the enemy falls forward at his feet, and the
 // stolen power completes him: the white Final Fullbring armour closes over his body
 K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.3));me.pos.lerpVectors(M0,M1,k);me.o.position.copy(me.pos);me.vel.set(0,0,0);return e.t<.3});
 const thr={h:[.1,.08,.85],d:[0,-.05,1],twist:-.25,lean:.25,crouch:.15,lL:-.45,lR:.35,aL:-.5,aLz:.35,look:0};
 S3.sword.cut(K,me,[[0,{h:[.15,-.1,.45],d:[0,.2,1]}],[.25,{h:[.3,.05,-.05],d:[.05,0,1],twist:.5,crouch:.2,lean:-.05,lL:-.3,lR:.25,aL:-.6,aLz:.4,ease:'io'}],[.42,{...thr,ease:'snap'}],[2.15,thr],[2.45,{h:[.25,.1,.2],d:[.05,.1,1],twist:.2,lean:-.1,crouch:.05,lL:0,lR:0,ease:'out'}],[2.9,{h:[.12,-.05,.55],d:[0,.25,1],twist:0,lean:0,crouch:0,aL:-.05,aLz:-.1}]],{blend:.1});
 K.at(.42,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);foe.flags.hold=K.now()+30;K.impact(.1,2);K.ring(K.chest(foe),0x9affc0,.7,.2,.5);
  K.add(K.group(),(e)=>{const t=e.t;foe.vel.set(0,0,0);
   if(t<.25){const q=easeOut(t/.25);Object.assign(foe.pose,{aR:-.6*q,aRz:.9*q,aL:-.6*q,aLz:-.9*q,lean:-.3*q,look:.45*q,lL:0,lR:0})}
   else if(t<1.75){// both hands go to the blade in the chest; the body sags on it as the power drains away
    const q=clamp01((t-.25)/.4),sg=clamp01((t-.65)/1.1);Object.assign(foe.pose,{aR:-.95-.1*Math.sin(t*20)*(1-sg),aRz:-.55*q,aRf:-1.2*q,aL:-.95,aLz:.55*q,aLf:-1.2*q,lean:-.3+.65*sg,look:.45-.95*sg,lL:0,lR:0})}
   return t<1.75})});
 // the drain: green light streaming out of the wound and up into the cross guard; the enemy's colours fade out
 K.at(.55,()=>{K.add(K.group(),(e)=>{for(let j=0;j<2;j++){const m=K.glow(.04+Math.random()*.04,Math.random()<.6?0x3aff8a:0xd8ffe8,.9);m.castShadow=false;m.material.depthWrite=false;const p0=K.chest(foe).add(K.V((Math.random()-.5)*.35,(Math.random()-.3)*.4,(Math.random()-.5)*.35));m.position.copy(p0);
    K.add(m,(e2)=>{const k=clamp01(e2.t/.45),to=K.hand(me,'aR');m.position.lerpVectors(p0,to,k*k);m.position.y+=Math.sin(k*Math.PI)*.15;m.material.opacity=.9*(1-k*.5);return k<1})}return e.t<1.6});
  K.lamp(0x3aff8a,(e)=>e.t<1.8&&[K.hand(me,'aR'),Math.min(.55,e.t*.8)*(e.t>1.4?Math.max(0,1-(e.t-1.4)/.4):1)],.5);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.6);foe.o.traverse(m=>{if(m.isMesh&&m.material)for(const x of [].concat(m.material)){if(x.color){if(!x.userData.c0)x.userData.c0=x.color.clone();const g=x.userData.c0,l=(g.r+g.g+g.b)/3;x.color.setRGB(lerp(g.r,l*.7,k),lerp(g.g,l*.7,k),lerp(g.b,l*.72,k))}}});return k<1})});
 // the blade comes out; with nothing holding it up the body falls forward onto its face at his feet
 K.at(2.2,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.35));me.pos.copy(a).addScaledVector(f,-.55*k);me.o.position.copy(me.pos);return e.t<.35})});
 hold(K,foe,2.2,.3,{aR:.1,aRz:.2,aL:.1,aLz:-.2,lean:.45,look:-.6,lL:-.15,lR:.1});
 topple(K,foe,2.45,K.V(f.z,0,-f.x).addScaledVector(f,-.35).normalize(),.55,{dust:6,dcol:0x1a8a4a,sink:-.14,ang:Math.PI/2-.12});
 // and the power he took finishes his Fullbring
 K.at(3.2,()=>{if(MV.ginjo_armor&&me.fig==='ginjo')MV.ginjo_armor(K,me);else K.aura&&K.aura(me,1.2,1.2,0x3aff8a,0xe8fff0)});
 return 4.9};
// Beast Titan: the crushed-boulder shotgun. A cloud of rock fragments hits the enemy at once, the impacts walk across
// its body, and it is blown backwards off its feet straight through the plastered stone wall of a Shiganshina house,
// the wall holed where it went through, and lands in the rubble on the far side
FIN.beast=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),R=rocks();foe.flags.fin=1;const d=mvRun(K,me,foe,'zeke_volley',1.38);const A=foe.pos.clone().setY(0);
 // the Beast Titan crushes a boulder to gravel and pitches it like buckshot. Levi reads the wind-up and drops into
 // his stance, blades crossed in front of his face - the hail arrives all at once, the hits walk across his body,
 // both blades shatter at the hilt, and he is knocked off his feet and sent tumbling back across the field in the
 // gravel, coming to rest face down with the hilts still in his hands
 K.at(d-1.0,()=>{foe.flags.hold=K.now()+30;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.3));Object.assign(foe.pose,{aR:-1.35*k,aRz:-.65*k,aRf:-.5*k,aL:-1.35*k,aLz:.65*k,aLf:-.5*k,lean:.22*k,look:-.15*k,lL:-.4*k,lR:.3*k,sw:.4,swl:.4});return e.t<1.0})});
 K.at(d,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);K.impact(.12,2.2);
  for(let i=0;i<9;i++)K.at(i*.03,()=>{const p=K.chest(foe).add(K.V(0,(Math.random()-.55)*.9,0)).addScaledVector(sd,(Math.random()-.5)*.5).addScaledVector(f,-.15);K.dust(p,2,.16,0x9a9080,.6);chunks(K,p,1,R,2.6,.09,f);
   const q=foe.pos.clone().addScaledVector(f,-.4);foe.pos.copy(A).addScaledVector(f,.04*i);foe.o.position.copy(foe.pos);Object.assign(foe.pose,{lean:.22-.05*i,look:-.15+.04*i})});
  // the blades break off at the hilts, pieces of steel spinning away
  K.at(.12,()=>{for(const bl of [foe.b.blade,foe.b.bladeL])if(bl){const w=bl.getWorldPosition(K.V(0,0,0));bl.visible=false;
   for(let j=0;j<3;j++){const m=K.box(.05,.012,.22+Math.random()*.12,0xd8dce4);m.position.copy(w);const v=f.clone().multiplyScalar(1.5+Math.random()*1.5).addScaledVector(sd,(Math.random()-.5)*3).add(K.V(0,1.6+Math.random()*1.4,0)),rv=K.V(Math.random()*12,Math.random()*12,0);
    K.add(m,(e,dt)=>{if(m.position.y>.03){v.y-=9.8*dt;m.position.addScaledVector(v,dt);m.rotation.x+=rv.x*dt;m.rotation.y+=rv.y*dt;if(m.position.y<=.03){m.position.y=.03;m.rotation.set(0,m.rotation.y,0)}}return true})}}});
 });
 const P=t=>A.clone().addScaledVector(f,t);
 toss(K,foe,d+.3,1.0,()=>[P(.3).setY(.85),P(1.0).setY(.9),P(1.8).setY(.4),P(2.3).setY(.22),P(2.65).setY(.12)],{roll:3.4*Math.sign(sd.x||1),spin:-.3,lie:1,
  tick:(k)=>{if(k>.55&&Math.random()<.35){K.dust(foe.pos.clone().setY(.05),2,.2,0x8a7a5a,.8)}},land:(p)=>{K.dust(p.clone().setY(.06),8,.3,0x9a8a6a,1);chunks(K,p,4,R,1.2,.1)}});
 // the rake of the gravel left on the ground where it fell
 K.at(d,()=>{for(let i=0;i<22;i++){const q=A.clone().addScaledVector(sd,(Math.random()-.5)*2.6).addScaledVector(f,(Math.random()-.3)*2).setY(.025);const m=K.box(.12+Math.random()*.1,.012,.06,0x3a3226);m.position.copy(q);m.rotation.y=Math.random()*3;m.castShadow=false;K.add(m,()=>true)}});
 camZoom(K,d+.2,1.3,.8,.4);
 return d+2.6};
// the nearest standing house of Shiganshina along the throw: its plastered front over the strike is rebuilt from
// loose blocks in the plaster colours, so the boulder-blast drives the body into that house's real wall
// (SET.beast removed: nothing used it, and its fallback put a free-standing stone wall on the field - the owner 12-11)
// Boros: Collapsing Star Roaring Cannon. The column of energy goes straight up off his chest and takes the target
// with it; from space a blue-white jet climbs out of the atmosphere off the planet's face, the cloud deck around it
// boiled away in a ring and the land under it glowing (the planet stays whole)
FIN.boros=(K,me,foe)=>{const s=ST(),f=fwd(K,me);foe.flags.fin=1;const d=mvRun(K,me,foe,'boros_cannon',1.45);const A=foe.pos.clone().setY(0);
 // the beam reaches him and he takes it on one open palm, the other arm braced, and is driven back across the street
 // on his heels; Boros bears down and roars harder, the beam bends down through him into the road, and the ground
 // under him goes up in a blue-white dome that keeps swelling as the camera pulls away, until the planet shows it
 const B=A.clone().addScaledVector(f,2.3),mouth=()=>{me.o.updateMatrixWorld(true);return me.b.head.localToWorld(K.V(0,.07,.2))};
 me.flags.hold=K.now()+d+6;hold(K,me,d+.5,1.4,{crouch:.24,lean:.34,look:-.05,aR:-.5,aRz:.8,aL:-.5,aLz:-.8,jaw:6,lL:-.35,lR:.3});
 let bm=null;K.at(d+.02,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;const T=K.T,tr=[];let lastQ=0;
  bm=kiBeam(K,mouth(),K.V(0,0,1),{r:.55,col:0x6ab8ff,core:0xfff2c8});
  K.add(bm,(e)=>{const t=e.t;const m=mouth();
   // where the beam is aimed: his palm while he holds, then down through him into the road
   const palm=foe.pos.clone().addScaledVector(f,-.45).setY(1.25),gnd=foe.pos.clone().setY(-.4),aim=t<.95?palm:palm.clone().lerp(gnd,easeOut(clamp01((t-.95)/.18)));
   bm.position.copy(m);bm.lookAt(aim);bm.setLen(m.distanceTo(aim)+.2);bm.setR(t<1.2?1+Math.sin(t*37)*.07:Math.max(.01,1.35-(t-1.2)*1.6));
   return t<2.0});
  K.add(K.group(),(e)=>{const t=e.t;foe.vel.set(0,0,0);
   if(t<.95){const k=t/.95,q=1-Math.pow(1-k,1.6);foe.pos.copy(A).lerp(B,q);foe.o.position.copy(foe.pos);foe.o.rotation.y=Math.atan2(-f.x,-f.z);
    const sh=Math.sin(t*48)*.05;Object.assign(foe.pose,{aR:-1.55+sh,aRz:-.1,aRf:-.15,aL:-.9,aLz:.55,aLf:-1.3,lean:.28+sh,look:-.15,lL:-.55,lR:.45,crouch:.18,twist:-.25});
    // the heels plough two grooves behind him in the asphalt, with grit kicked up
    const L=A.distanceTo(foe.pos);while(lastQ<L-.12){lastQ+=.12;for(const sd of [-1,1]){const g=K.box(.09,.012,.14,0x1c1c20);g.position.copy(A).addScaledVector(f,lastQ).addScaledVector(K.V(f.z,0,-f.x),sd*.13).setY(.022);g.lookAt(g.position.clone().add(f));g.castShadow=false;K.add(g,()=>true)}if(Math.random()<.6)K.dust(foe.pos.clone().setY(.05),2,.18,0x8a8680,.8)}}
   else if(t<1.25){// overpowered: the palm is smashed back, the beam takes him in the chest and slams him down on his back
    const k=clamp01((t-.95)/.3),q=easeOut(k);foe.pos.copy(B);foe.o.position.copy(B).setY(.0);foe.o.rotation.order='YXZ';foe.o.rotation.x=-1.45*q;
    Object.assign(foe.pose,{aR:-2.6*q,aRz:.4,aL:-2.5*q,aLz:-.4,lean:-.2,look:.3,lL:-.3,lR:.1,crouch:0,twist:0})}
   return t<1.3});
  K.at(1.12,()=>{const G=B.clone().setY(.3);K.impact(.24,4.2);
   // the dome: layered shells swelling slowly, hottest at the core, cooling outward
   [[3.4,0xffffff,2.6,.65],[6,0xd8ecff,3.4,.5],[9,0x9ad0ff,4.2,.36],[12.5,0x5a8ad8,5,.22]].forEach(([r,c,l,o],i)=>K.at(i*.12,()=>bloom(K,G,r,c,l,o)));
   // the shock ring racing out along the ground, and the street torn up behind it
   // the dome keeps swelling past the street and over the city, tearing every building apart as its edge reaches it,
   // still growing when the view lifts off into space, where the planet-scale blast takes over at the same size
   [[20,0xbfe0ff,5.2,.3],[30,0x7ab0ff,5.6,.22]].forEach(([r,c,l,o],i)=>K.at(.5+i*.25,()=>bloom(K,G,r,c,l,o)));blastWorld(K,B,40,16);
   K.flatRing(B.clone().setY(.08),0xd8ecff,14,.8,1.6);crater(K,B,3.2,0x1a1a2a,rocks(),1,.5);cracks(K,B,14,6.5);chunks(K,B.clone().setY(.3),26,rocks(),7,.34);
   for(let i=0;i<8;i++)K.at(.15+i*.1,()=>{const a=i/8*Math.PI*2;K.dust(B.clone().add(K.V(Math.cos(a)*(2.5+i*.4),0,Math.sin(a)*(2.5+i*.4))),5,.7,0x8a8680,2.4)});haze(K,B.clone().setY(.5),0x5a6070,12,4,3.6)})});
 // the camera eases back the whole time the dome grows
 camZoom(K,d-.35,1.5,.6,.6);camZoom(K,d+1.15,2.6,1.1,.7);camZoom(K,d+2.3,3.8,1.2,.78);
 // the blast light bridges the climb: one glowing dome over the stage spot that keeps a steady share of the view while
 // the camera pulls out, so the explosion never leaves the frame, and fades into the planet-scale blast when it shows
 K.at(d+3.0,()=>{const T=K.T,G=B.clone().setY(.3),gl=[[.55,0xffffff,.9],[.8,0xd6ecff,.55],[1.1,0x7ab0ff,.3]].map(([k,c,o])=>{const m=K.glow(1,c,o);m.castShadow=false;m.material.depthWrite=false;m.userData.inSpace=1;m.position.copy(G);m.userData.k=k;m.userData.o=o;m.scale.setScalar(.01);return m});
  gl.forEach(m=>K.add(m,(e)=>{const H=(s.cam.top-s.cam.bottom)/2,k=clamp01(e.t/.4);m.scale.setScalar(Math.max(12*m.userData.k*2.5,H*.42*m.userData.k)*k);m.material.opacity=m.userData.o*k*(e.t<3.4?1:Math.max(0,1-(e.t-3.4)/1.2));return e.t<4.6}))});
 K.at(d+3.4,()=>{const P=space(K,{dur:2.6,R:60,veilCol:0xd6ecff,veil:.95});K.at(.05,()=>{planetBoom(K,P,spotN(K,P,B.clone()),{r:P.R*.42,life:4.6,cols:[0xf4faff,0xbfe0ff,0x7ab0ff,0x4a78d8],scar:.35,t0:1.2})})});
 return d+4.0};
// Igris: the Crimson Knight drives his sword into the floor and throws the punch. The enemy is fired down the throne
// hall into a stone pillar: the drums crack and burst out where the body strikes, the blocks above lose their
// support and come down; the enemy drops at the pillar's foot and falls forward onto its face
FIN.igris=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x);foe.flags.fin=1;const A=foe.pos.clone().setY(0),M0=me.pos.clone();me.flags.hold=K.now()+7;
 // the Bloodred Commander fights like a knight: a full overhead cut that smashes the enemy's guard open, the
 // armoured shoulder driven into its chest that puts it on its back sliding across the polished hall floor - and
 // then no killing stroke: he walks up, sets his sword's point at its throat and holds it there, the duel decided,
 // then raises the blade before his visor in a knight's salute to a beaten opponent
 const M1=A.clone().addScaledVector(f,-1.45),M2=A.clone().addScaledVector(f,-.55),S=A.clone().addScaledVector(f,2.0),M3=S.clone().addScaledVector(f,-1.35);
 K.add(K.group(),(e)=>{const t=e.t;let p=null;if(t<.3)p=M0.clone().lerp(M1,ease(t/.3));else if(t>.62&&t<.8)p=M1.clone().lerp(M2,easeOut((t-.62)/.18));else if(t>1.55&&t<2.35){const k=(t-1.55)/.8;p=M2.clone().lerp(M3,ease(k))}
  if(p){me.pos.copy(p);me.o.position.copy(p);me.vel.set(0,0,0)}return t<2.4});
 TJswing(K,me,[[0,{aR:-.32,aRf:-.6,sw:-.1}],[.25,{aR:-1.9,aRz:.1,aRf:-.55,sw:2.3,aL:-.3,aLz:-.1,look:.15}],[.42,{aR:-.7,aRz:.2,aRf:-.35,sw:1.1,crouch:.25,lean:.3,look:.25,lL:-.35,lR:.3},'in'],
  [.62,{aR:-.5,aRz:.4,aRf:-.4,sw:.6,twist:-.8,lean:.1,crouch:.1}],[.76,{aR:-.4,aRz:.5,aRf:-.3,sw:.4,twist:.55,lean:.45,crouch:.15,lL:-.5,lR:.35},'in'],[1.2,{aR:-.4,aRz:.2,aRf:-.5,sw:.2,twist:0,lean:0,crouch:0,lL:0,lR:0}],
  [1.6,{aR:-.4,aRf:-.5,sw:.2,lL:-.3,lR:.3}],[1.9,{aR:-.4,aRf:-.5,sw:.2,lL:.3,lR:-.3}],[2.25,{aR:-.4,aRf:-.5,sw:.2,lL:0,lR:0}],
  [2.6,{aR:-.95,aRz:.1,aRf:-.15,sw:-.35,lean:.2,look:-.35}],[3.6,{aR:-.95,aRz:.1,aRf:-.15,sw:-.35,lean:.2,look:-.35}],[4.0,{aR:-1.25,aRz:-.65,aRf:-1.75,sw:1.6,lean:-.05,look:0}],[5,{aR:-1.25,aRz:-.65,aRf:-1.75,sw:1.6}]],{hold:3,rate:26});
 // the enemy: guard up against the cut; it lands on the guard and smashes it open
 K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.25));Object.assign(foe.pose,{aR:-1.5*k,aRz:-.7*k,aRf:-1.1*k,aL:-1.5*k,aLz:.7*k,aLf:-1.1*k,lean:.15*k,look:.15*k,lL:-.35*k,lR:.25*k});return e.t<.42});
 K.at(.02,()=>{foe.flags.hold=K.now()+30});
 K.at(.42,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);const c=K.chest(foe).add(K.V(0,.35,0)).addScaledVector(f,-.25);K.impact(.12,2.2);K.ring(c,0xffd0a0,.5,.15,.5);for(let i=0;i<8;i++){const sp=K.box(.03,.03,.12,0xffe0a0);sp.material=K.BM(0xffe0a0,1);sp.castShadow=false;sp.position.copy(c);const v=K.V((Math.random()-.5)*4,1+Math.random()*2,(Math.random()-.5)*4);K.add(sp,(e,dt)=>{v.y-=9.8*dt;sp.position.addScaledVector(v,dt);sp.lookAt(sp.position.clone().add(v));sp.material.opacity=Math.max(0,1-e.t/.4);return e.t<.4})}
  K.add(K.group(),(e)=>{const q=easeOut(clamp01(e.t/.2));foe.pos.copy(A).addScaledVector(f,.3*q);foe.o.position.copy(foe.pos);Object.assign(foe.pose,{aR:-1.5+1.3*q,aRz:-.7+1.6*q,aRf:-1.1+.9*q,aL:-1.5+1.3*q,aLz:.7-1.6*q,aLf:-1.1+.9*q,lean:-.3*q,look:.3*q,lL:-.2,lR:.2});return e.t<.34})});
 // the shoulder: off its feet onto its back, sliding on the polished stone
 K.at(.78,()=>{K.impact(.14,2.4);const a=A.clone().addScaledVector(f,.3);K.add(K.group(),(e)=>{const t=e.t;const q=clamp01(t/.22),sl=easeOut(clamp01((t-.12)/.75));
   foe.pos.copy(a).lerp(S,sl);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-f.x,-f.z);foe.o.position.copy(foe.pos).setY(t<.22?Math.sin(q*Math.PI)*.35:0);foe.o.rotation.x=-1.48*easeOut(q);
   Object.assign(foe.pose,t<.3?{aR:-2.6,aRz:.6,aL:-2.6,aLz:-.6,lL:-.4,lR:.1,look:.4,lean:0}:t<2.2?{aR:-2.9,aRz:.9,aL:-2.5,aLz:-.9,lL:-.3,lR:.05,look:.5,lean:0}:
    {aR:-2.9+Math.sin(Math.min(1,(t-2.2)/.6)*Math.PI)*1.0,aRz:.9,aL:-2.5,aLz:-.9,lL:-.3,lR:.05,look:.6,lean:0});
   if(t>.15&&t<.85&&Math.random()<.5)K.dust(foe.pos.clone().setY(.04),1,.15,0x8a8478,.6);return t<8})});
 camZoom(K,.5,1.35,.8,.45);
 return 5.2};
// the hall's own pillar nearest the line of the punch: a body does not break nine metres of stone, so the face it hits
// cracks and spits chips, the fluting strip there splits, dust sifts down from above
SET.igris=(K,me,foe)=>{const g=akDir(K,me),aim=foe.pos.clone().addScaledVector(g,4);let B=null,bd=1e9;ST().world.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters.height>8.9&&o.geometry.parameters.width>1){const dd=o.position.clone().setY(0).distanceTo(aim.clone().setY(0));if(dd<bd){bd=dd;B=o}}});
 if(!B)return null;const c=B.position.clone().setY(0),q=foe.pos.clone().setY(0).sub(c);const n=Math.abs(q.x)>Math.abs(q.z)?K.V(Math.sign(q.x),0,0):K.V(0,0,Math.sign(q.z));const hw=B.geometry.parameters.width/2;
 return {wp:c.clone().addScaledVector(n,hw+.62).setY(1.25),hit(v){const P=c.clone().addScaledVector(n,hw+.015).setY(1.3);const sd=K.V(n.z,0,-n.x);
  for(let i=0;i<9;i++){let a=i/9*Math.PI*2,u=0,y=0;for(let j=0;j<3;j++){const L=.12+Math.random()*.22;const a2=a+(Math.random()-.5)*.8;const m=K.box(L,.025,.012,0x1a1a22);m.position.copy(P).addScaledVector(sd,u+Math.cos(a2)*L/2).add(K.V(0,y+Math.sin(a2)*L/2,0));m.lookAt(m.position.clone().add(n));m.rotateZ(a2);m.castShadow=false;K.add(m,()=>true);u+=Math.cos(a2)*L;y+=Math.sin(a2)*L;a=a2}}
  const dent=K.box(.5,.6,.03,0x3a3a46);dent.position.copy(P).addScaledVector(n,-.005);dent.lookAt(dent.position.clone().add(n));dent.castShadow=false;K.add(dent,()=>true);
  chunks(K,P,7,[0x4a4a56,0x5a5a66,0x40404a],2.2,.12,n);pebbles(K,P,12,[0x4a4a56,0x5a5a66],n,2);K.dust(P,6,.3,0x8a8a96,1);
  for(let i=0;i<10;i++)K.at(.2+i*.05,()=>{const m=K.box(.04,.04,.04,0x8a8a96);m.castShadow=false;m.position.copy(c).addScaledVector(n,hw+.1).addScaledVector(sd,(Math.random()-.5)*.9).setY(4+Math.random()*3);debris(K,m,K.V(0,-1,0),K.V(3,3,3),{half:.02,dust:false})})}}};
// Shalltear: the Spuit Lance. She runs the enemy through and lifts it high over her head on the lance, crimson
// draining out of it down the shaft into her; then she brings it down overhead and slams it into the earth, the
// ground caving under it; it lies broken on its back in the crater
FIN.shalltear=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),R=rocks(),T=K.T;foe.flags.fin=1;const A=foe.pos.clone().setY(0),M0=me.pos.clone();me.flags.hold=K.now()+7;
 // Purification Javelin: Shalltear springs high into the air and calls up spears of holy light, one after another,
 // and hurls them down. The first two spear into the ground either side of the enemy as it throws its arms up; the
 // third takes it in the chest and drives it onto its back, pinning it to the ground. The javelins burn white,
 // the light pours down the pinned one into the earth, and she drops lightly to the ground beside it
 const top=M0.clone().addScaledVector(f,.9).setY(3.0);
 TJswing(K,me,[[0,{crouch:.35,lean:.3,aR:.3,aL:.3}],[.3,{crouch:0,lean:-.1,aR:-2.4,aRz:-.2,aL:-.4,aLz:.4}],[.75,{aR:-2.8,aRz:.1,aRf:-.4,aL:-.6,aLz:.6,lean:-.2,look:-.4,lL:-.7,lR:.2}]],{hold:2.6,rate:20});
 K.add(K.group(),(e)=>{const t=e.t;let p;if(t<.3)p=M0;else if(t<.75){const k=easeOut((t-.3)/.45);p=M0.clone().lerp(top,k)}else if(t<2.75){p=top.clone().add(K.V(0,Math.sin(t*2.2)*.06,0))}else{const k=ease(clamp01((t-2.75)/.55));p=top.clone().lerp(M0.clone().addScaledVector(sd,.9),k);p.y=top.y*(1-k)+Math.sin(k*Math.PI)*.3}
  me.pos.copy(p);me.o.position.copy(p);me.vel.set(0,0,0);return t<3.3});
 const jav=()=>{const g=K.group();const sh=K.cyl(.06,.06,1.8,0xfff4d0,0,0,0,6);sh.material=K.BM(0xfff4d0,.95);const hd=K.cone(.17,.55,0xffffff,0,1.15,0,6);hd.material=K.BM(0xffffff,.95);const gl=K.glow(.4,0xfff0b0,.4);gl.position.y=.5;
  for(const m of [sh,hd,gl]){m.castShadow=false;g.add(m)}return g};
 const targets=[A.clone().addScaledVector(sd,.85).addScaledVector(f,.2),A.clone().addScaledVector(sd,-.8).addScaledVector(f,-.15),A.clone().addScaledVector(f,1.05).setY(.28)];
 targets.forEach((tg,i)=>{const t0=.95+i*.48;
  K.at(t0,()=>{const j=jav();K.add(j,(e)=>{const h=K.hand(me,'aR').add(K.V(0,.5,0));const k=clamp01((e.t-.3)/.16);
    if(e.t<.3){j.position.copy(h);j.scale.setScalar(Math.max(.05,e.t/.3));const v=tg.clone().sub(h).normalize();j.quaternion.setFromUnitVectors(K.V(0,1,0),v);return true}
    if(!j.userData.a){j.userData.a=h.clone();}const a=j.userData.a,end=i<2?tg.clone().setY(.45):tg.clone().add(K.V(0,.55,0));j.position.lerpVectors(a,end,k);const v=end.clone().sub(a).normalize();j.quaternion.setFromUnitVectors(K.V(0,1,0),v.negate().negate());
    if(k>=1&&!j.userData.hit){j.userData.hit=1;K.impact(.08,1.8);K.dust(tg.clone().setY(.05),5,.22,0xe8e0d0,.9);chunks(K,tg.clone().setY(.1),3,R,2,.1);cracks(K,tg.clone().setY(0),4,1)}
    if(j.userData.hit){const fl=e.t-.46;j.children[2].material.opacity=.35+Math.sin(e.t*9)*.1;if(fl>2.2)j.children.forEach(m=>{m.material.opacity=Math.max(0,m.material.opacity-.02)})}return e.t<4.6})});
 });
 // the enemy: braces, throws an arm up against the light, then the third javelin takes it and it is pinned
 K.at(.9,()=>{foe.flags.hold=K.now()+30;foe.flags.gone=1;foe.vel.set(0,0,0);K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.3));Object.assign(foe.pose,{aR:-2.1*k,aRz:-.4*k,aRf:-.9*k,aL:-.5*k,aLz:.5*k,lean:-.2*k,look:.5*k,lL:-.25*k,lR:.2*k});return e.t<1.3})});
 K.at(1.39+.06,()=>{Object.assign(foe.pose,{lean:.15,aL:-1.2,aLz:.9});foe.pos.addScaledVector(sd,-.12);foe.o.position.copy(foe.pos)});
 K.at(1.9+.46,()=>{foe.flags.sinkOK=1;K.impact(.16,2.6);K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.22));foe.pos.copy(A);foe.o.position.copy(A).setY(.02);foe.o.rotation.order='YXZ';foe.o.rotation.y=Math.atan2(-f.x,-f.z);foe.o.rotation.x=-1.48*k;
   Object.assign(foe.pose,e.t<.22?{aR:-2.4,aRz:.8,aL:-2.4,aLz:-.8,look:.4}:{aR:-2.9+Math.sin(e.t*6)*.15*Math.max(0,1-e.t),aRz:1.1,aL:-.3,aLz:-.9,lL:-.2,lR:.05,lean:0,look:.5});return e.t<6})});
 // the holy light: a soft column over the pinned body, the colour bleaching out of it
 K.at(2.6,()=>{bloom(K,A.clone().addScaledVector(f,.9).setY(.6),1.4,0xfff4d0,2.2,.35);K.flatRing(A.clone().addScaledVector(f,.9).setY(.06),0xfff0c0,2.2,.3,.9);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.8);foe.o.traverse(m=>{if(m.isMesh&&m.material)for(const x of [].concat(m.material)){if(x.color){if(!x.userData.c0)x.userData.c0=x.color.clone();const g=x.userData.c0;x.color.setRGB(lerp(g.r,.86,k*.55),lerp(g.g,.84,k*.55),lerp(g.b,.78,k*.55))}}});return k<1})});
 camZoom(K,.2,1.4,.8,.5);
 return 5.0};
// a body cut clean through falls apart: the figure is replaced by copies of itself, each clipped to the part between the
// cuts (cuts = [{n,at}] world planes, top to bottom), and the parts slide off the cut faces and drop one after another
// clone a tree or a material without three.js deep-copying userData through JSON (ours holds bone maps that refer back
// into the tree, which JSON can't copy); the copies get empty userData
function safeClone(o){const saved=[];o.traverse(m=>{saved.push([m,m.userData]);m.userData={}});const c=o.clone(true);saved.forEach(([m,u])=>m.userData=u);return c}
function safeMat(x){const u=x.userData;x.userData={};const c=x.clone();x.userData=u;return c}
function splitBody(K,foe,sd,cuts,opt={}){const T=K.T,s=ST();if(s&&s.R)s.R.localClippingEnabled=true;const o=foe.o;o.updateMatrixWorld(true);const up=K.V(0,1,0);
 const W=cuts.map(c=>new T.Plane().setFromNormalAndCoplanarPoint(c.n.clone().normalize(),c.at));const n=cuts.length+1;const pieces=[];
 for(let i=0;i<n;i++){const keep=[];if(i<cuts.length)keep.push(W[i].clone());if(i>0)keep.push(W[i-1].clone().negate());
  // centre of this piece (halfway between its cuts) is its pivot
  const top=i===0?K.head(foe).add(K.V(0,.2,0)):cuts[i-1].at.clone(),bot=i<cuts.length?cuts[i].at.clone():foe.pos.clone();const C=(i===n-1||opt.vertical)?foe.pos.clone():top.clone().lerp(bot,.5).setX((top.x+bot.x)/2);
  const pv=K.group();pv.position.copy(C);const cl=safeClone(o);pv.add(cl);cl.position.copy(o.position).sub(C);cl.quaternion.copy(o.quaternion);cl.scale.copy(o.scale);
  const loc=[];pv.updateMatrixWorld(true);const inv=cl.matrixWorld.clone().invert();keep.forEach(pl=>loc.push(pl.clone().applyMatrix4(inv)));const planes=keep.map(pl=>pl.clone());
  cl.traverse(m=>{m.matrixAutoUpdate=true;if(m.isMesh||m.isInstancedMesh){const cm=x=>{x=safeMat(x);x.clippingPlanes=planes;x.clipShadows=true;x.side=T.DoubleSide;return x};m.material=Array.isArray(m.material)?m.material.map(cm):cm(m.material)}});
  // the raw cut face: a dark red oval lying in the cut plane on the upper side of each cut
  if(i>0){const cap=new T.Mesh(new T.CircleGeometry(1,16),K.BM(0x8a1018,.95));cap.scale.set(.2,.13,1);cap.position.copy(cuts[i-1].at).sub(C);cap.quaternion.setFromUnitVectors(K.V(0,0,1),cuts[i-1].n.clone().normalize());cap.castShadow=false;pv.add(cap)}
  pieces.push({pv,cl,loc,planes,C,i})}
 o.visible=false;foe.flags.hidden=1;foe.flags.gone=1;foe.flags.hold=K.now()+30;
 const ax=sd.clone().cross(up).normalize();
 pieces.forEach(P=>{const side=P.i%2?-1:1,delay=P.i*.22,legs=P.i===n-1,slide=sd.clone().multiplyScalar(side*Math.cos(.5)).addScaledVector(up,-Math.sin(.5)).normalize();const y0=P.C.y,land=legs?0:.16;let v=0,y=0,rest=false;
  if(P.i<cuts.length)S3.tj&&S3.tj.spray&&K.at(.05+delay,()=>S3.tj.spray(K,cuts[P.i].at,0x9a1020,1));
  K.add(P.pv,(e,dt)=>{dt=dt||.016;const t=Math.max(0,e.t-delay);
   if(opt.vertical){// cut top to bottom: the two halves part along the cut and fall away from each other
    const nn=cuts[0].n.clone().setY(0).normalize(),sg=P.i?-1:1,k=clamp01((e.t-.25)/.55),ax2=nn.clone().cross(up).normalize();P.pv.position.copy(P.C).addScaledVector(nn,sg*.12*clamp01(e.t/.25));P.pv.quaternion.setFromAxisAngle(ax2,-sg*(Math.PI/2-.08)*k*k);
    if(k>=1&&!rest){rest=true;K.impact(.05,1);K.dust(P.C.clone().addScaledVector(nn,sg*.9),5,.25,0x6a6a72,.8)}}
   else if(legs){const k=clamp01((e.t-.9)/.45);P.pv.quaternion.setFromAxisAngle(ax,-side*(Math.PI/2-.08)*k*k);if(k>=1&&!rest){rest=true;K.impact(.05,1);K.dust(P.C.clone().addScaledVector(sd,side*.8),5,.25,0x6a6a72,.8)}}
   else if(t>0){const sl=Math.min(.3,t*1.2);if(!rest){v+=9.8*dt*(t>.2?1:.3);y+=v*dt}const yy=Math.max(land-y0,-y);P.pv.position.copy(P.C).addScaledVector(slide,sl);P.pv.position.y=y0+yy;
    P.pv.quaternion.setFromAxisAngle(ax,side*Math.min(1.45,t*3.2));if(y0-y<=land&&!rest){rest=true;K.impact(.05,1.1);K.dust(P.pv.position.clone().setY(.05),4,.2,0x6a6a72,.7);S3.tj&&S3.tj.spray&&S3.tj.spray(K,P.pv.position,0x9a1020,.6)}}
   P.pv.updateMatrixWorld(true);P.loc.forEach((l,k)=>P.planes[k].copy(l).applyMatrix4(P.cl.matrixWorld));return true})})}
// Katana Man: the iaido. He is past the enemy before the eye follows; a thin red line opens across the enemy's chest,
// then one at the waist, and the body comes apart in pieces on the wet street (he leaps home over it, never through)
FIN.katana=(K,me,foe)=>{const sd=sideOf(K,me);foe.flags.fin=1;const d=mvRun(K,me,foe,'katana_iai',1.47);
 K.at(d+.05,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);Object.assign(foe.pose,{look:-.1,lean:-.05,aR:.1,aRz:.1,aL:.1,aLz:-.1})});
 brace(K,foe,d-.25,.2,{aR:-.9,aRz:-.4,aRf:-.6,aL:-.4,aLz:.3,look:.1,lean:-.05},.1);
 hold(K,foe,d+.05,.7,{look:-.45,lean:.12,aR:-.95,aRz:-.7,aRf:-1.25,aL:-.35,aLz:.2,aLf:-.4,crouch:0});
 K.at(d+.55,()=>{const T=K.T;const ln=new T.Mesh(new T.BoxGeometry(.5,.025,.02),K.BM(0xd0283a,.9));ln.castShadow=false;const c=K.chest(foe);ln.position.copy(c);ln.rotation.y=foe.o.rotation.y;ln.rotation.z=.5;foe.o.attach(ln);
  K.add(K.group(),(e)=>{ln.scale.x=Math.min(1,e.t/.25);ln.material.opacity=.9*Math.max(.35,1-e.t/3);return ln.parent?true:false})});
 // a beat later the body comes apart where he cut it (the owner 12-11): a second stroke he made on the way through shows at
 // the waist, the top slides off down the slope of the first cut and drops, the middle falls the other way, and the
 // legs stand a moment longer before they fold over
 K.at(d+.62,()=>{const T=K.T,c=K.chest(foe),w=foe.pos.clone().add(K.V(0,(foe.h||1.8)*.45,0));const ln=new T.Mesh(new T.BoxGeometry(.5,.025,.02),K.BM(0xd0283a,.9));ln.castShadow=false;ln.position.copy(w);ln.rotation.y=foe.o.rotation.y;foe.o.attach(ln)});
 K.at(d+.85,()=>splitBody(K,foe,sd,[{n:K.V(0,1,0).multiplyScalar(Math.cos(.5)).addScaledVector(sd,Math.sin(.5)),at:K.chest(foe)},{n:K.V(0,1,0),at:foe.pos.clone().add(K.V(0,(foe.h||1.8)*.45,0))}]));
 return d+3};
// Suirei: her drug takes hold. The enemy's legs go first: it sways, steadies itself, staggers a step aside, a pale
// lilac haze of the drug curling round its head; it sinks to its knees, then slowly lays itself down on its side and
// is still - the death-like sleep, breathing gone quiet
FIN.suirei=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x);foe.flags.fin=1;const d=mvRun(K,me,foe,'suirei_needle',.84);const A=foe.pos.clone().setY(0);
 // her poisoned needle. It sticks in the chest; the enemy plucks it out and looks at it - and the poison is already
 // moving: the skin darkens to a bruised violet from the wound outward, the breath catches, it tries to walk at her
 // with a hand out and the legs will not hold; it drops to one side and then rolls face down. Suirei steps back
 // out of reach and covers her mouth with her sleeve, watching it go still
 K.at(d+.02,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);let lastStep=0;
  K.add(K.group(),(e)=>{const t=e.t;foe.vel.set(0,0,0);
   if(t<.25){const q=easeOut(t/.25);Object.assign(foe.pose,{lean:-.18*q,look:-.35*q,aR:-1.0*q,aRz:-.75*q,aRf:-1.3*q,aL:-.2,aLz:.15,lL:0,lR:0})}
   else if(t<.85){// plucks the needle out and holds it up to the eyes
    const q=ease(clamp01((t-.25)/.35));Object.assign(foe.pose,{lean:-.1,look:-.1+.2*q,aR:-1.0-.5*q,aRz:-.75+.4*q,aRf:-1.3-.3*q,aL:-.2,aLz:.15})}
   else if(t<1.15){// the first wave: a hand clutches the throat, doubles over
    const q=easeOut((t-.85)/.3);Object.assign(foe.pose,{lean:.35*q,look:-.4*q,aR:-1.5+.1*q,aRz:-.35-.45*q,aRf:-1.6,aL:-.4*q,aLz:.3*q})}
   else if(t<2.3){// two dragging steps toward her, a hand out, the knees going
    const k=(t-1.15)/1.15,st=Math.sin(k*Math.PI*2),wob=Math.sin(t*13)*.06;foe.pos.copy(A).addScaledVector(f,-.55*easeOut(k)).addScaledVector(sd,Math.sin(k*5)*.08);foe.o.position.copy(foe.pos);foe.o.rotation.z=wob*.6;
    Object.assign(foe.pose,{lL:st*.35,lR:-st*.35,lean:.3+wob,look:-.2+wob,aR:-1.4,aRz:-.8,aRf:-1.5,aL:-1.3*easeOut(Math.min(1,k*2)),aLz:.1,aLf:-.1})}
   return t<2.3})});
 // the poison spreading: skin tones go bruised violet over two seconds
 K.at(d+.4,()=>{K.add(K.group(),(e)=>{const k=clamp01(e.t/2.2);foe.o.traverse(m=>{if(m.isMesh&&m.material)for(const x of [].concat(m.material)){if(!x.color)continue;if(!x.userData.c0)x.userData.c0=x.color.clone();const g=x.userData.c0;const skin=g.r>.6&&g.g>.45&&g.b>.35&&g.r>g.b+.08;if(skin)x.color.setRGB(lerp(g.r,.56,k*.7),lerp(g.g,.44,k*.7),lerp(g.b,.66,k*.7))}});return k<1});
  for(let i=0;i<5;i++)K.at(i*.4,()=>haze(K,K.head(foe).add(K.V(0,-.15,0)),0xb8a0d8,2,1.6,.3))});
 // Suirei slips back out of reach and lifts her sleeve over her mouth
 K.at(d+.9,()=>{const a=me.pos.clone();me.flags.hold=K.now()+6;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.5));me.pos.copy(a).addScaledVector(f,-.7*k).addScaledVector(sd,.25*k);me.o.position.copy(me.pos);me.vel.set(0,0,0);return e.t<.5});
  K.pose(me,{aL:-1.25,aLz:.55,aLf:-1.7,aR:-.15,aRz:-.15,look:-.1,lean:-.05},5)});
 // the legs go: down onto the side, then over onto the face
 K.at(d+2.32,()=>{foe.o.rotation.z=0});
 topple(K,foe,d+2.35,f.clone().negate().addScaledVector(sd,.5).normalize(),.6,{dust:3,dcol:0x9a8a9a,sink:-.14,ang:Math.PI/2-.12,shake:.03,amp:.6});
 hold(K,foe,d+2.95,5,{aR:-.3,aRz:.4,aL:-2.2,aLz:-.2,lL:-.1,lR:.05,look:-.3,lean:0});
 return d+4.4};
// Accelerator: vector control over the railyard. He stamps once; the shock runs out through the gravel and tears the
// track up around him - rails and sleepers wrench out of the ballast, hang turning in the air, then fire at the
// target one after another. The first ones miss and spear into the ground round it; a rail takes it square and
// carries it away, and it lands among the scattered sleepers, which stay where they stuck
FIN.accel=(K,me,foe)=>{const f=fwd(K,me),g=akDir(K,me);foe.flags.fin=1;me.flags.hold=K.now()+4;const A=foe.pos.clone();
 brace(K,foe,.3,.35,{lean:.2,crouch:.1,aR:-1.1,aRz:-.5,aRf:-1.2,aL:-.9,aLz:.4,aLf:-1.1,look:.2,lL:-.45,lR:.35,twist:.2},1.6);
 K.pose(me,{lR:-.5,crouch:.15,lean:.1,look:-.2,aR:.1,aRz:.3,aL:.1,aLz:-.3},8);K.at(.2,()=>{K.pose(me,{lR:0,crouch:.25,lean:.1},18);K.impact(.1,2);cracks(K,me.pos,10,2.4);K.flatRing(me.pos.clone().setY(.06),0xe8eef8,2.6,.3,.5)});
 const items=[];for(let i=0;i<7;i++){const rail=i%3===2;const m=rail?K.box(.08,.12,2.4,0x6a6e74):K.box(1.3,.14,.24,0x4a3a2a);m.castShadow=true;const a=(i/7)*Math.PI*1.4-Math.PI*.7;
  const p0=me.pos.clone().add(K.V(Math.sin(a)*1.6,0,Math.cos(a)*1.6)).addScaledVector(f,-.4).setY(.05),p1=p0.clone().setY(1.6+(i%3)*.5);items.push({m,p0,p1,rail,i})}
 items.forEach(({m,p0,p1,rail,i})=>K.at(.25+i*.06,()=>{m.position.copy(p0);const r0=Math.random()*6;K.dust(p0,3,.25,0x8a8070,.9);
  const tg=i===6?A.clone().setY(1):A.clone().add(K.V((i%2?1:-1)*(.7+i*.12),0,((i*37)%5-2)*.25)).setY(-.1);const tLaunch=1.3+i*.11-(.25+i*.06);let st=0,v=null;
  K.add(m,(e)=>{if(e.t<.55){const k=easeOut(e.t/.55);m.position.lerpVectors(p0,p1,k);m.rotation.set(r0*k*.3,r0+e.t*1.2,0);return true}
   if(e.t<tLaunch){m.position.copy(p1).add(K.V(0,Math.sin(e.t*3+i)*.05,0));m.rotation.y+=.02;return true}
   if(!st){st=1;v=tg.clone().sub(m.position);m.lookAt(tg);if(!rail)m.rotateY(Math.PI/2)}
   const k=clamp01((e.t-tLaunch)/.22);if(st===1){m.position.copy(p1).addScaledVector(v,k);if(k>=1){st=2;if(i<6){K.dust(tg.clone().setY(.05),4,.25,0x8a8070,.9);K.impact(.05,1)}}}return true})}));
 const hitT=1.3+6*.11+.22;
 // the rail takes her square in the chest and knocks her off her feet: she is thrown back in an arc, body folding round
 // the blow then tipping over backwards, arms flung forward, and lands on her back and skids to a stop in the gravel.
 // The rail has given her all its speed: it drops away on its own, clangs off the ballast, bounces once and lies there
 const gL=g.clone().setY(0).normalize(),L1=A.clone().addScaledVector(gL,2.3).setY(0),yaw=Math.atan2(-gL.x,-gL.z);
 K.at(hitT,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);foe.o.rotation.order='YXZ';const a=foe.pos.clone();let landed=0;
  K.add(K.group(),(e)=>{const t=e.t,k=clamp01(t/.62);if(k<1){foe.pos.copy(a).lerp(L1,k).setY(a.y+Math.sin(k*Math.PI)*.75*(1-k*.3));foe.o.position.copy(foe.pos);foe.o.rotation.set(-(Math.PI/2-.05)*Math.pow(k,1.6),yaw,0);
    Object.assign(foe.pose,{lean:.45*(1-k),crouch:.25*(1-k),look:.3-.5*k,aR:-1.4*(1-k)-.2,aRz:.7,aRf:-.5,aL:-1.4*(1-k)-.2,aLz:-.7,aLf:-.5,lL:-.6*(1-k),lR:.3*(1-k)})}
   else{if(!landed){landed=1;K.impact(.1,1.6);K.dust(L1.clone().setY(.08),8,.3,0x8a8070)}const s2=clamp01((t-.62)/.35),q=easeOut(s2);foe.pos.copy(L1).addScaledVector(gL,.55*q).setY(.1);foe.o.position.copy(foe.pos);foe.o.rotation.set(-(Math.PI/2-.05)+Math.sin(s2*Math.PI)*.08,yaw,0);
    if(s2<1&&Math.random()<.4)K.dust(foe.pos.clone().setY(.05),1,.15,0x8a8070,.5);Object.assign(foe.pose,{lean:0,crouch:0,look:.2,aR:-.3,aRz:.9,aRf:-.2,aL:-.3,aLz:-.9,aLf:-.2,lL:-.15,lR:.15})}return t<6})});
 K.at(hitT,()=>{K.impact(.16,2.6);const rl=items[6].m;const v=gL.clone().multiplyScalar(2.2).add(K.V(0,.6,0)),w=K.V(2.5,0,1.5);let bounce=0,rest=false;
  K.add(K.group(),(e,dt)=>{dt=dt||.016;if(rest)return false;v.y-=9.8*dt;rl.position.addScaledVector(v,dt);rl.rotation.x+=w.x*dt;rl.rotation.z+=w.z*dt;
   if(rl.position.y<.08&&v.y<0){rl.position.y=.08;if(!bounce){bounce=1;v.y*=-.35;v.x*=.4;v.z*=.4;w.multiplyScalar(.4);K.dust(rl.position.clone(),4,.25,0x8a8070,.8);K.impact(.04,1)}else{rest=true;rl.rotation.x=0;rl.rotation.z=0;rl.position.y=.07}}return true})});
 K.at(3.4,()=>K.pose(me,{...(S3.jj&&S3.jj.POCKET||{}),look:-.3},3));return hitT+1.6};
// Nui: Life Fibers. Threads shoot from her fingertips, wind round the enemy from shoulders to knees, and she yanks it
// up off the ground like a puppet; it hangs turning slowly in the air, then she snaps her hand down and it is slammed
// into the paving of the forecourt; the threads go slack and drift away
FIN.nui=(K,me,foe)=>{const f=fwd(K,me),R=rocks();foe.flags.fin=1;me.flags.hold=K.now()+4;const A=foe.pos.clone().addScaledVector(f,-2.0).setY(0),T=K.T;
 K.pose(me,{aL:-1.9,aLz:.2,aLf:-.2,look:-.2,lean:-.05},8);const thr=[];
 K.at(.3,()=>{for(let i=0;i<5;i++){const m=new T.Mesh(new T.CylinderGeometry(.012,.012,1,4),K.BM(0xe0203a,.95));m.castShadow=false;const off=(i-2)*.12;
  const th={m,off,y:.5+i*.25};thr.push(th);K.add(m,(e)=>{const a=K.hand(me,'aL'),b=foe.pos.clone().add(K.V(0,th.y,0)).add(K.V(Math.sin(e.t*9+i)*.18,0,Math.cos(e.t*9+i)*.18));const L=a.distanceTo(b)*Math.min(1,e.t/.2);
   m.scale.set(1,Math.max(.01,L),1);m.position.copy(a).lerp(b,.5*Math.min(1,e.t/.2));m.quaternion.setFromUnitVectors(K.V(0,1,0),b.clone().sub(a).normalize());if(th.cut){m.material.opacity=Math.max(0,m.material.opacity-.03);m.position.y-=.01}return !(th.cut&&m.material.opacity<=0)})}
  for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(.26,.014,4,16),K.BM(0xe0203a,.9));r.castShadow=false;r.rotation.x=Math.PI/2;K.add(r,(e)=>{r.position.copy(foe.pos).add(K.V(0,.5+i*.3,0));r.scale.setScalar(Math.min(1,e.t/.3));if(thr.length&&thr[0].cut){r.material.opacity=Math.max(0,r.material.opacity-.04)}return r.material.opacity>0})}});
 K.at(.65,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);K.pose(me,{aL:-2.9,aLz:.15,aLf:-.1,look:-.4,lean:-.15},10);const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.55);foe.pos.copy(a).lerp(A,easeOut(k)).setY(easeOut(k)*3.0);foe.o.position.copy(foe.pos);foe.o.rotation.y+=.02;
  const jk=Math.sin(e.t*17),j2=Math.sin(e.t*11+1);Object.assign(foe.pose,{aR:-.9+jk*.35,aRz:1.1+j2*.2,aRf:-.3,aL:-.9-jk*.35,aLz:-1.1+j2*.2,aLf:-.3,lL:-.35+j2*.4,lR:.25-j2*.4,look:-.1+jk*.25,lean:-.1+jk*.08,twist:j2*.2});return e.t<1.3})});
 K.at(1.95,()=>{K.pose(me,{aL:.3,aLz:.1,aLf:-.2,lean:.35,crouch:.2,look:.1},18);const a=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);foe.pos.copy(a).setY(3*(1-k*k)+.12*k);foe.o.position.copy(foe.pos);foe.o.rotation.x=-Math.PI/2*k;return k<1})});
 K.at(2.15,()=>{K.impact(.22,3.2);const p=A.clone();crater(K,p,1.3,0x3a3430,R);cracks(K,p,9,2.2);chunks(K,p.clone().add(K.V(0,.15,0)),12,[0xd8d0c0,0xc8c0b0,0xb8b0a0],4.4,.2);K.dust(p.clone().setY(.1),10,.4,0xd0c8b8);thr.forEach(t=>t.cut=1)});
 K.at(2.7,()=>K.pose(me,{},4));return 3.6};
// DIO: ROAD ROLLER DA! The roller comes down on the enemy and The World pounds it until it blows apart. When the
// smoke clears the enemy is left flattened face-down in the dent in the Cairo street, the burnt-out wreck of the
// roller - drum, cab panels, a wheel - lying scattered and smoking around it
FIN.dio=(K,me,foe)=>{const f=fwd(K,me),sd=sideOf(K,me);foe.flags.fin=1;const d=mvRun(K,me,foe,'dio_roadroller',2.9);const A=foe.pos.clone().setY(0);
 K.at(1.3,()=>{foe.flags.gone=1;foe.vel.set(0,0,0)});hold(K,foe,1.3,1.6,{crouch:.7,lean:.6,look:-.6,aR:-.2,aRz:.6,aL:-.2,aLz:-.6});
 K.at(1.3,()=>{const sy=foe.o.scale.y;K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);foe.o.scale.y=sy*(1-.3*k);return e.t<1.6||(foe.o.scale.y=sy,false)})});
 K.at(2.9,()=>{foe.o.rotation.set(Math.PI/2-.05,Math.atan2(f.x,f.z),0);foe.pos.copy(A).setY(.1);foe.o.position.copy(foe.pos);crater(K,A,1.9,0x2a2420,rocks());cracks(K,A,12,3);K.scorch(A,2.4,0x1a1410,.8,60);
  const wr=[[K.cyl(.55,.55,.9,0x3a3a3a,0,0,0,10),A.clone().addScaledVector(sd,1.5).addScaledVector(f,-.4),[0,0,Math.PI/2+.3]],[K.box(1.1,.7,.06,0xb8901c),A.clone().addScaledVector(sd,-1.4).addScaledVector(f,.5),[-.4,.6,.2]],[K.box(.8,.5,.06,0xa8801a),A.clone().addScaledVector(f,-1.6),[.3,1.2,-.5]],[K.cyl(.3,.3,.14,0x1a1a1a,0,0,0,10),A.clone().addScaledVector(f,1.5).addScaledVector(sd,.6),[Math.PI/2,0,.4]]];
  wr.forEach(([m,p,r],i)=>{m.castShadow=true;m.position.copy(foe.pos).setY(1.2);K.add(m,(e)=>{const k=clamp01(e.t/.5);m.position.lerpVectors(foe.pos.clone().setY(1.2),p.clone().setY(.3),k);m.position.y+=Math.sin(k*Math.PI)*1.4;m.rotation.set(r[0]*k,r[1]*k+e.t*(1-k)*4,r[2]*k);
   if(k>=1&&!m.userData.sm){m.userData.sm=1;K.dust(p.clone().setY(.1),4,.25,0x6a6058,.8)}if(k>=1&&Math.random()<.08){const s=K.glow(.12,0x3a3430,.35);s.castShadow=false;s.material.depthWrite=false;s.position.copy(m.position).add(K.V(0,.3,0));K.add(s,(e2)=>{s.position.y+=.012;s.scale.multiplyScalar(1.01);s.material.opacity*=.985;return e2.t<2})}return e.t<6})})});
 return d+2.4};
// Victor: the blood-weapon burst. The blast takes the enemy off its feet and hurls it across the 1865 street into the
// side of a black hansom carriage parked at the kerb: the lacquered side panel caves in and boards split, the body
// ends up sprawled inside on the floor, and the whole carriage rocks on its springs from the blow
// Victor: Gigant Deadline. He lifts one hand, fingers spread, and blood bursts from the fingertips as five thin blades
// of hardened blood that shoot out further than the eye can follow; he sweeps the hand across, and the blades pass
// through the hero and through every house, lamp and carriage of the street at once. A beat later it all comes apart:
// the tops of the buildings slide off along the cut, and the hero falls in pieces (the owner 12-11)
FIN.victor=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M=me.pos.clone().setY(0),g=A.clone().sub(M).setY(0).normalize(),sd=K.V(g.z,0,-g.x),BL=0x8a0a14,BL2=0xd8283a;foe.flags.fin=1;me.flags.hold=K.now()+7;
 // both hands, as in the anime: he spreads his arms wide, fingers splayed, the blood blades burst from all ten
 // fingertips, and he swings both arms in across his body at once - the blades are rooted in the fingers and follow
 // the forearms the whole way, so the sweep is literally his two hands closing like scissors over the street
 TJswing(K,me,[[0,{}],[.45,{aR:-1.5,aRz:1.05,aRf:-.1,aL:-1.5,aLz:-1.05,aLf:-.1,look:.05,lean:-.12,crouch:.1}],[1.35,{aR:-1.52,aRz:1.1,aRf:-.08,aL:-1.52,aLz:-1.1,aLf:-.08,lean:-.14,crouch:.12}],
  [1.75,{aR:-1.5,aRz:-.55,aRf:-.05,aL:-1.45,aLz:.6,aLf:-.05,lean:.12,crouch:.2,look:-.05},'out'],[3.0,{aR:-1.45,aRz:-.55,aL:-1.4,aLz:.6,lean:.1,crouch:.18}],[3.8,{}]],{hold:3.8,rate:24});
 brace(K,foe,.6,.35,{aR:-1.2,aRz:-.4,aRf:-1.1,aL:-1.2,aLz:.4,aLf:-1.1,lean:-.1,look:.1,lL:-.35,lR:.3},.8);
 // five blood blades per hand: each one starts at a fingertip and points along that forearm, fanned a little
 const L=45,blades=[];let len=.01;
 for(const arm of ['aR','aL'])for(let i=0;i<5;i++){const m=K.box(.035,.035,1,i%2?BL:BL2);m.castShadow=false;m.visible=false;blades.push({m,arm,i})}
 const Y=K.V(0,1,0),tmp=K.V();
 const place=({m,arm,i})=>{const h=K.hand(me,arm,.06),e=K.hand(me,arm,-.25),d=h.clone().sub(e);d.y*=.25;d.normalize();d.applyAxisAngle(Y,(i-2)*.03*(arm==='aR'?1:-1));
  const side=tmp.copy(d).cross(Y).normalize();const root=h.clone().addScaledVector(side,(i-2)*.03).add(K.V(0,(i-2)*.012,0));m.position.copy(root).addScaledVector(d,len/2);m.scale.z=len;m.lookAt(root.clone().addScaledVector(d,len))};
 K.at(.9,()=>{K.impact(.06,1.2);if(S3.tj&&S3.tj.spray){S3.tj.spray(K,K.hand(me,'aR'),0x9a1020,.8);S3.tj.spray(K,K.hand(me,'aL'),0x9a1020,.8)}blades.forEach(B=>{B.m.visible=true;K.add(B.m,()=>{place(B);return !B.m.userData.done})})});
 K.at(.9,()=>K.add(K.group(),(e)=>{len=Math.max(.01,L*easeOut(clamp01(e.t/.35)));return e.t<.35}));
 // blood shed along the blades as they sweep
 K.at(1.4,()=>K.add(K.group(),(e)=>{if(Math.random()<.7){const B=blades[Math.floor(Math.random()*blades.length)];const p=B.m.position.clone().add(K.V(0,0,0));const d=K.V(0,0,1).applyQuaternion(B.m.quaternion);p.addScaledVector(d,(Math.random()-.5)*Math.min(24,len));
   const dr=K.box(.05,.05,.05,BL2);dr.castShadow=false;dr.position.copy(p);let vy=0;K.add(dr,(e2,dt)=>{vy-=9.8*(dt||.016);dr.position.y+=vy*(dt||.016);return dr.position.y>0.02&&e2.t<1.5})}return e.t<.4}));
 // the blades come away and fall as spatters of blood
 K.at(2.4,()=>K.add(K.group(),(e)=>{len=Math.max(.01,L*(1-easeOut(clamp01(e.t/.3))));if(e.t>=.3)blades.forEach(B=>B.m.userData.done=1);return e.t<.3}));
 // everything the blades passed through comes apart: the street above the cut, and the hero in pieces
 const cutY=(foe.h||1.8)*.62;
 K.at(1.58,()=>{K.impact(.16,2.6);const cuts=[{n:K.V(0,1,0).multiplyScalar(Math.cos(.2)).addScaledVector(sd,Math.sin(.2)),at:A.clone().setY((foe.h||1.8)*.8)},{n:K.V(0,1,0),at:A.clone().setY(cutY)},{n:K.V(0,1,0).multiplyScalar(Math.cos(.15)).addScaledVector(sd,-Math.sin(.15)),at:A.clone().setY((foe.h||1.8)*.32)}];
  K.at(.25,()=>splitBody(K,foe,sd,cuts))});
 K.at(1.75,()=>sliceWorld(K,M,cutY+.1,sd,28));
 return 5.2};
// Arthur: Violet Flash - Earth Divider (his finish on Dragon, Fire Force S3 ep 21). He takes the form he fought Dragon
// in - black hood, a cloak fraying into starry space, the five-studded collar, one cyan eye - and raises Excalibur; the blade grows past the sky. One vertical cut: the enemy is bisected top to bottom and the halves
// fall apart, the cut runs on down the ground to the horizon and up through the sky, and from space the same violet
// line crosses the whole planet, which splits in two along it (the owner 12-11)
FIN.arthur=(K,me,foe)=>{const T=K.T,s=ST(),f=fwd(K,me),A=foe.pos.clone().setY(0),M=me.pos.clone().setY(0),g=A.clone().sub(M).setY(0).normalize(),sd=K.V(g.z,0,-g.x),VI=0xa67aff,PLB=0xbfe8ff;
 foe.flags.fin=1;me.flags.hold=K.now()+9;const AR=S3.art;const ex=AR?AR.armEx(K,me):null;
 // his form against Dragon (S3 ep 21 frames): a black hood and a black cloak whose edges come apart into starry space
 // with cyan plasma at the rims, a dark collar plate with five white studs (three over two), one eye burning cyan
 const parts=[];const piece=(par,w,h,d,x,y,z,col,op=1)=>{const m=K.box(w,h,d,col,x,y,z);m.material=K.BM(col,0);m.castShadow=false;par.add(m);parts.push([m,op]);return m};
 const b=me.b,BK=0x0c0c18,CY=0x5ae8ff;
 // his spiky hair is tucked inside the hood in this form (it would poke through the hood's crown)
 if(b.hair){K.at(.15,()=>b.hair.visible=false);K.at(6.9,()=>b.hair.visible=true)}
 if(b.head){piece(b.head,.4,.46,.04,0,.2,-.18,BK);for(const x of [-.2,.2])piece(b.head,.04,.46,.36,x,.2,0,BK);piece(b.head,.44,.05,.38,0,.44,-.01,BK);piece(b.head,.42,.06,.06,0,.41,.17,BK);
  piece(b.head,.05,.03,.025,-.075,.2,.165,CY);const eg=K.glow(.05,CY,0);eg.position.set(-.075,.2,.18);eg.castShadow=false;b.head.add(eg);parts.push([eg,.7])}
 if(b.body){piece(b.body,.46,.5,.32,0,.3,0,BK,.92);const cp=piece(b.body,.36,.2,.04,0,.5,.17,0x14141e);[[-.09,.56],[0,.56],[.09,.56],[-.045,.47],[.045,.47]].forEach(([x,y])=>piece(b.body,.05,.05,.02,x,y,.195,0xf4f4f4))}
 if(b.aRf)piece(b.aRf,.13,.22,.13,0,-.28,0,0xe8e4dc);if(b.aLf)piece(b.aLf,.13,.22,.13,0,-.28,0,0xe8e4dc);
 // the cloak: tattered strips hanging from the shoulders, black with star specks, the frayed ends lit cyan
 const cape=K.group();if(b.body){b.body.add(cape);cape.position.set(0,.55,-.2)}const cs=[];for(let i=0;i<7;i++){const L=1.0+((i*37)%5)*.12,st=K.group();st.position.x=(i-3)*.085;cape.add(st);
  const m=K.box(.1,L,.02,BK,0,-L/2,0);m.material=K.BM(BK,0);m.castShadow=false;st.add(m);parts.push([m,.95]);for(let k=0;k<4;k++){const sp=K.box(.018,.018,.022,0xffffff,(Math.random()-.5)*.07,-Math.random()*L,0);sp.material=K.BM(0xffffff,0);sp.castShadow=false;st.add(sp);parts.push([sp,.9])}
  const tip=K.box(.1,.08,.025,CY,0,-L,0);tip.material=K.BM(CY,0);tip.castShadow=false;st.add(tip);parts.push([tip,.8]);cs.push(st)}
 K.add(K.group(),(e)=>{const k=clamp01(e.t/.5),out=e.t>6.2?Math.max(0,1-(e.t-6.2)/.6):1;parts.forEach(([m,op])=>m.material.opacity=op*k*out);cs.forEach((st,i)=>{st.rotation.x=.3+Math.sin(e.t*6+i)*.15;st.rotation.z=Math.sin(e.t*4+i*1.7)*.06});
  if(e.t>6.9){parts.forEach(([m])=>m.parent&&m.parent.remove(m));cape.parent&&cape.parent.remove(cape);return false}return true});
 K.lamp&&K.lamp(VI,(e)=>e.t<3.4&&[K.chest(me).add(K.V(0,1.5,0)),Math.min(.7,e.t*.5)*(e.t<2.6?1:Math.max(0,1-(e.t-2.6)/.8))],.6);
 brace(K,foe,.6,.35,{aR:-1.45,aRz:-.75,aRf:-1.0,aL:-1.45,aLz:.75,aLf:-1.0,lean:.1,look:.45,lL:-.4,lR:.3},.6);
 TJswing(K,me,[[0,{}],[.4,{aR:-2.95,aRz:-.1,aRf:-.05,aL:-2.8,aLz:.1,aLf:-.1,look:.35,lean:-.12,lL:-.25,lR:.2}],[1.55,{aR:-3.0,aRz:-.1,aRf:-.05,aL:-2.85,aLz:.1,aLf:-.1,look:.35,lean:-.15,crouch:.05}],
  [1.68,{aR:-.9,aRz:-.15,aRf:-.05,aL:-.85,aLz:.15,aLf:-.1,look:-.2,lean:.35,crouch:.3,lL:-.6,lR:.45},'out'],[3.4,{aR:-.85,aRz:-.15,aL:-.8,aLz:.15,lean:.3,crouch:.28,lL:-.6,lR:.45}],[4.2,{}]],{hold:4.2,rate:24});
 if(ex&&AR){K.at(.3,()=>AR.blade(K,ex,true,2.4));K.at(1.0,()=>AR.blade(K,ex,true,14))}
 // the cut: the enemy is bisected top to bottom
 K.at(1.7,()=>{K.impact(.32,4.6);splitBody(K,foe,sd,[{n:sd,at:K.chest(foe)}],{vertical:1});
  // the cut through the ground: a straight glowing violet fissure from his feet to the horizon, cracks off both lips
  for(let q=0;q<60;q+=.6){const p=M.clone().addScaledVector(g,.6+q);if(!onGround(K,p))continue;K.at(q/90,()=>{const m=K.box(.62,.02,.16,0x1a0a2a);m.position.copy(p).setY(.024);m.rotation.y=Math.atan2(g.x,g.z);m.castShadow=false;K.add(m,()=>true);const gl=K.box(.6,.03,.06,VI);gl.position.copy(p).setY(.03);gl.rotation.y=m.rotation.y;gl.castShadow=false;K.add(gl,(e)=>{gl.material.opacity=Math.max(.25,1-e.t/3);gl.material.transparent=true;return true});if(q%3<.6)cracks(K,p,4,.8,0x140a20)})}
  // the sheet of the cut itself, standing in the air along the line: up into the sky and down the horizon, fading
  const sheet=new T.Mesh(new T.PlaneGeometry(120,60),new T.MeshBasicMaterial({color:VI,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}));sheet.position.copy(A).setY(30);sheet.lookAt(sheet.position.clone().add(sd));sheet.castShadow=false;
  const core=new T.Mesh(new T.PlaneGeometry(120,60),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}));core.position.copy(sheet.position);core.quaternion.copy(sheet.quaternion);core.scale.set(1,1,1);
  [sheet,core].forEach((m,i)=>{m.renderOrder=5;K.add(m,(e)=>{m.material.opacity=(i?.3:.18)*Math.max(0,1-e.t/(i?.25:1.4));return e.t<1.5})})});
 camZoom(K,1.7,1.6,.9,.6);
 // to space: the violet line crosses the planet and it splits in two along it
 // The planet turns the stage spot to face the viewer, so the line crosses the globe at the same angle the cut ran
 // over the ground (the owner 12-13: zoom-outs must line up with the direction of the attack), and it splits along that line
 K.at(3.0,()=>{const P=space(K,{dur:2.6,R:60,veilCol:0xe4d8ff,face:A.clone().lerp(M,.5),faceK:1});
  K.at(2.9,()=>{const cam=s.cam,dir=s.camBase.clone().normalize(),R=60,c=K.V(0,-R,0).addScaledVector(dir,R*1.2);
   const q=P.root.quaternion,gW=g.clone().applyQuaternion(q),nW=sd.clone().applyQuaternion(q),cr=K.V(1,0,0).applyQuaternion(cam.quaternion),cu=K.V(0,1,0).applyQuaternion(cam.quaternion);
   const qz=cam.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(K.V(0,0,1),Math.atan2(-gW.dot(cr),gW.dot(cu))));const ln=K.box(R*.04,1,R*.04,0xffffff);ln.castShadow=false;ln.userData.inSpace=1;ln.material=K.BM(0xe8d8ff,.95);ln.material.depthTest=false;ln.renderOrder=995;
   const gl2=K.box(R*.14,1,R*.04,VI);gl2.castShadow=false;gl2.userData.inSpace=1;gl2.material=K.BM(VI,.5);gl2.material.depthTest=false;gl2.renderOrder=994;
   [ln,gl2].forEach(m=>K.add(m,(e)=>{m.position.copy(c);m.quaternion.copy(qz);m.scale.y=Math.max(.01,R*2.6*easeOut(clamp01(e.t/.3)));m.material.opacity=(m===ln?.95:.5)*(e.t<.7?1:Math.max(0,1-(e.t-.7)/.5));return e.t<1.3}));
   K.at(.55,()=>{K.impact(.2,2);P.split(5,nW)})})});
 return 9.6};
// ================= ENEMY / MONSTER KO FINISHERS =================
// Every enemy and monster gets its own KO finisher when it wins: a canon super move or combo, not one of its card
// moves, ending with the hero going down in a way that follows from the blow.
// carry(): drive the WINNER along a path (it keeps fighting flags; only its position is ours)
// eased yaw turn the short way round (a body turns, it never snaps to a new heading)
function turnE(K,f,y1,d){const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/d));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})}
function carry(K,f,t0,d,path,o={}){K.at(t0,()=>{f.vel.set(0,0,0);K.add(K.group(),(e)=>{const k=clamp01(e.t/d),p=path(o.ease?o.ease(k):k);f.pos.copy(p);f.o.position.copy(p);f.vel.set(0,0,0);if(o.tick)o.tick(k,e.t);return k<1})})}
// kneel then pitch over: the hero's legs give out (crouch deepens, hands drop) and the body falls along dir
function kneelFall(K,foe,t0,dir,o={}){const dk=o.kneel||.5;K.at(t0,()=>{foe.flags.fin=1;foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);const p0={...foe.pose},P=Object.assign({crouch:.55,lean:.35,look:-.35,aR:-.35,aRz:.25,aRf:-.6,aL:-.35,aLz:-.25,aLf:-.6,lL:-1.0,lR:.5},o.pose||{});
 K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/dk));for(const key in P)foe.pose[key]=lerp(p0[key]||0,P[key],k);if(e.t>dk&&e.t<dk+(o.wait||.5))foe.pose.lean=P.lean+Math.sin(e.t*24)*.02;return e.t<dk+(o.wait||.5)+(o.keep??2)})});
 topple(K,foe,t0+dk+(o.wait||.5),dir,o.fall||.55,{ang:o.ang??Math.PI/2-.1,sink:-.12,dust:7,dcol:o.dcol||0x8a8070,shake:.07,amp:1.3})}

// Rogue Ninja: Shuriken Shadow Clone Jutsu. He springs back and throws a fan of shuriken from the air; the hero blocks
// them on crossed forearms. He lands, forms the hand seal, and throws a single shuriken: halfway there it bursts in a
// puff of smoke into a whole wall of shuriken that close in from every side. The hero is driven back step by step,
// drops to his knees and pitches forward onto his face among the stars stuck in the ground.
FIN.rogueninja=(K,me,foe)=>{const N=S3.nin;camZoom(K,.1,1.22,.8);const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),M1=M0.clone().addScaledVector(f,-.9);me.flags.hold=K.now()+5;foe.flags.fin=1;
 // the spring back: knees load, he leaps up and back, throws at the top of the arc, lands crouched
 TJswing(K,me,[[0,{crouch:.3,lean:.2,aR:-.4,aRz:.3,aRf:-1.2,aL:-.4,aLz:-.3,aLf:-1.2}],[.15,{crouch:.05,lean:-.15,lL:-.6,lR:-.3,aR:-2.4,aRz:.3,aRf:-.6,twist:.35}],[.32,{lL:-.8,lR:-.5,aR:-1.0,aRz:-.1,aRf:-.1,twist:-.3,lean:.15},'snap'],
  [.62,{crouch:.35,lean:.25,lL:-.3,lR:.3,aR:-.4,aRf:-.5,twist:0}],[.78,{crouch:.15,lean:.05,aR:-1.0,aRz:-.55,aRf:-1.6,aL:-1.0,aLz:.55,aLf:-1.6,look:-.05}],[1.08,{crouch:.15,aR:-1.05,aRz:-.55,aRf:-1.65,aL:-1.05,aLz:.55,aLf:-1.65}],
  [1.2,{aR:-2.6,aRz:.3,aRf:-.6,aL:-.4,aLz:-.2,aLf:-.3,twist:.4,crouch:.1}],[1.34,{aR:-.9,aRz:-.1,aRf:-.1,twist:-.35,lean:.2},'snap'],[1.8,{aR:-.5,aRf:-.3,lean:.05,twist:0}],[2.6,{aR:-.3,aL:-.3,crouch:0,lean:0}]],{hold:1.6,rate:20});
 carry(K,me,.12,.5,k=>M0.clone().lerp(M1,k).add(K.V(0,Math.sin(k*Math.PI)*1.1,0)));
 brace(K,foe,.2,.25,{aR:-1.45,aRz:-.7,aRf:-1.5,aL:-1.45,aLz:.7,aLf:-1.5,crouch:.18,lean:.1,look:-.1},.4);
 K.at(.32,()=>{const a=K.hand(me,'aR');for(let i=0;i<3;i++){const s=N.shuriken(K);s.scale.setScalar(2.4);const fr=a.clone(),to=K.chest(foe).addScaledVector(sd,(i-1)*.14).add(K.V(0,.15,0)).addScaledVector(f,-.25);s.position.copy(fr);
  K.add(s,(e)=>{const u=clamp01((e.t-i*.03)/.24);s.position.lerpVectors(fr,to,u);s.rotation.y+=.7;if(u>=1&&!s.userData.h){s.userData.h=1;K.impact(.03,1);for(let j=0;j<5;j++){const sp=K.box(.03,.03,.03,0xffe0a0);sp.material=K.BM(0xffe0a0,.95);sp.castShadow=false;sp.position.copy(to);const v=K.V((Math.random()-.5)*2,1+Math.random()*1.5,(Math.random()-.5)*2).addScaledVector(f,-1.5);K.add(sp,(e2,dt)=>{sp.position.addScaledVector(v,dt);v.y-=7*dt;sp.material.opacity=.95*(1-e2.t/.3);return e2.t<.3})}
    // deflected: it glances off the forearm and drops spinning to the ground
    const v=K.V((Math.random()-.5)*1.5,1.2,0).addScaledVector(f,-1.2);K.add(s,(e2,dt)=>{if(s.position.y>.03){s.position.addScaledVector(v,dt);v.y-=9.8*dt;s.rotation.x+=.3}else{s.position.y=.03;s.rotation.x=0}return e2.t<2.5});return false}return true})}});
 // the hand seal: a small swirl of smoke round his hands
 K.at(.85,()=>{const h=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);for(let i=0;i<5;i++){const m=N.puff(K,0xd8d8dc,.6);m.position.copy(h);const a=i/5*6.28;K.add(m,(e)=>{m.position.copy(h).add(K.V(Math.cos(a+e.t*4)*.18,e.t*.3,Math.sin(a+e.t*4)*.18));m.scale.setScalar(.06+e.t*.12);m.material.opacity=.6*(1-e.t/.5);return e.t<.5})}});
 // one shuriken, then the burst
 const split=1.52;let big=null;
 K.at(1.34,()=>{const a=K.hand(me,'aR');big=N.shuriken(K);big.scale.setScalar(2.8);const fr=a.clone(),to=K.chest(foe);big.position.copy(fr);
  K.add(big,(e)=>{const u=clamp01(e.t/.4);big.position.lerpVectors(fr,to,u);big.rotation.y+=.7;return e.t<split-1.34});});
 K.at(split,()=>{const c=big?big.position.clone():M1.clone().lerp(A,.45).setY(1);for(let i=0;i<4;i++){const m=N.puff(K,0xe0e0e4,.75);m.position.copy(c).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.3,(Math.random()-.5)*.3));K.add(m,(e)=>{m.scale.setScalar(.15+e.t*.6);m.material.opacity=.75*(1-e.t/.6);return e.t<.6})}
  const n=18;for(let i=0;i<n;i++){const s=N.shuriken(K);s.scale.setScalar(2.4);const lat=((i%6)-2.5)*.55,up=(Math.floor(i/6)-1)*.45,hit=Math.abs(lat)<1&&Math.abs(up)<.5;
   // they fan out from the burst first, then curve in on the hero; the outer ones fall short and bite into the ground round him
   const fan=c.clone().addScaledVector(sd,lat*1.1).add(K.V(0,up*.9+.1,0)).addScaledVector(f,.35);const to=hit?K.chest(foe).addScaledVector(sd,lat*.25).add(K.V(0,up*.45,0)):A.clone().addScaledVector(sd,lat*.7).addScaledVector(f,(Math.random()-.3)*.8).setY(.06);const k0=Math.random()*.08;s.position.copy(c);
   K.add(s,(e)=>{if(s.userData.h)return e.t<4;const u=clamp01((e.t-k0)/.34);s.position.copy(c.clone().lerp(fan,ease(Math.min(1,u*2))).lerp(to,Math.max(0,u*2-1)));s.rotation.y+=.7;if(u<1&&Math.random()<.4){const tr=K.box(.05,.02,.25,0xe4e8f2);tr.material=K.BM(0xe4e8f2,.45);tr.castShadow=false;tr.position.copy(s.position);tr.lookAt(to);K.add(tr,(e2)=>{tr.material.opacity=.45*(1-e2.t/.14);return e2.t<.14})}
    if(u>=1&&!s.userData.h){s.userData.h=1;if(hit){s.visible=false;S3.tj.spray(K,to,0x9a1020,1)}else{s.rotation.set(.8*Math.sign(lat||1),s.rotation.y,0);s.position.y=.09;K.dust(to,1,.1,0x8a7a64,.5)}}return e.t<4})}});
 // the hero is driven back by the hits, legs giving, then down
 K.at(split+.3,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;K.impact(.1,2);const B=A.clone().addScaledVector(f,.3);K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);foe.pos.lerpVectors(A,B,easeOut(k));foe.o.position.copy(foe.pos);Object.assign(foe.pose,{lean:-.3*(1-k)+.1*k,look:.2,aR:-.6,aRz:.5,aRf:-.4,aL:-.6,aLz:-.5,aLf:-.4,lL:.3*Math.sin(k*9),lR:-.3*Math.sin(k*9)});return k<1})});
 kneelFall(K,foe,split+.8,f.clone().negate(),{kneel:.45,wait:.45});
 return split+2.6};
// Kisame: Shark Bomb tidal wave. He draws Samehada and plants a hand on the ground; a great wave heaves up behind
// him with water sharks breaching in it. He jumps onto the crest and rides it in at the hero, then dives off the lip
// past them, Samehada sweeping flat across the abdomen, and lands behind them; the wave crashes down where the hero
// stood and runs out across the ground. Samehada drinks the chakra; the hero doubles over, sinks to their knees and
// falls on their side in the water.
function waveMesh(K,W=6.4,H=2.6){const T=K.T,g=new T.PlaneGeometry(1,1,28,22);const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.86,side:T.DoubleSide,depthWrite:false});mat.userData.own=true;const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=false;
 const P=g.attributes.position,base=[],col=new Float32Array(P.count*3);for(let i=0;i<P.count;i++)base.push([P.getX(i)+.5,P.getY(i)+.5]);
 // colour: deep blue at the foot of the back, lighter green-blue up the face, white foam along the crest and lip
 const c=new T.Color(),C0=new T.Color(0x174c8c),C1=new T.Color(0x2f86cc),C2=new T.Color(0x6cc0ec),FO=new T.Color(0xeef8ff);
 for(let i=0;i<P.count;i++){const v=base[i][1];if(v<.54)c.copy(C0).lerp(C1,v/.54);else if(v<.6)c.copy(C1).lerp(FO,(v-.54)/.06);else if(v<.66)c.copy(FO);else c.copy(C2).lerp(C0,(v-.66)/.34);col.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(col,3));
 // cross-section (v from 0 to 1): the long back slope climbs to the crest (v .6), the lip throws forward over the
 // front, and the front face hangs back down under it to the ground; curl (0..1) throws the lip further and lower
 const sec=(v,h,curl)=>{if(v<=.6){const q=v/.6;return [-2.6*(1-q)*(1-curl*.4),h*Math.sin(q*Math.PI/2)]}const q=(v-.6)/.4,a=q*Math.PI*(1+curl*.4);const R=h*.32*(1+curl*.8);return [R*Math.sin(a)*(1+curl),h-R*(1-Math.cos(a))*(1+curl*.3)-q*h*.55*(1-curl*.3)]};
 m.userData.shape=(h,curl,t)=>{for(let i=0;i<P.count;i++){const [u,v]=base[i],wv=1-.25*Math.pow(Math.abs(u-.5)*2,3),x=(u-.5)*W,wob=Math.sin(u*9+t*3)*.07+Math.sin(u*23-t*5)*.04;const [z,y]=sec(v,h*wv,curl);P.setXYZ(i,x,Math.max(0,y+wob*Math.min(1,v*2)),z+wob*.5)}P.needsUpdate=true;g.computeVertexNormals()};
 m.userData.lip=(h,curl)=>{const [z,y]=sec(.6,h,curl);return K.V(0,y,z)};return m}
FIN.kisame=(K,me,foe)=>{const N=S3.nin,T=K.T;camZoom(K,.3,1.3,.9);const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0);me.flags.hold=K.now()+6;foe.flags.fin=1;const H=2.4;
 N.draw(K,me,.18);
 // draw, then a hand down to the ground to raise the water
 TJswing(K,me,[[0,{aR:-2.8,aRz:.3,aRf:-.3,sw:0}],[.3,{aR:-.6,aRz:.35,aRf:-.2,sw:-.2,aL:-1.1,aLz:-.2,aLf:-.4,crouch:.4,lean:.4,look:.1}],[.75,{aR:-.6,aRz:.35,aRf:-.2,sw:-.2,aL:-1.2,aLz:-.2,aLf:-.3,crouch:.45,lean:.45}],
  // up onto the crest: a surfer's crouch, Samehada held out low to the right
  [1.0,{crouch:.1,lean:-.1,lL:-.7,lR:-.4,aR:-.9,aRz:.8,aRf:-.3,sw:-.6,aL:-.9,aLz:-.6,aLf:-.6}],[1.25,{crouch:.35,lean:.25,lL:-.5,lR:.45,aR:-.7,aRz:.9,aRf:-.2,sw:-.8,aL:-.8,aLz:-.7,aLf:-.5,twist:.3}],
  [2.0,{crouch:.38,lean:.3,lL:-.5,lR:.45,aR:-.8,aRz:1.0,aRf:-.2,sw:-.9,aL:-.8,aLz:-.7,aLf:-.5,twist:.45}],
  // the dive and the flat sweep across, arm swinging from far right round to the left
  [2.18,{crouch:.2,lean:.35,lL:-.9,lR:.2,aR:-1.45,aRz:-.7,aRf:-.1,sw:-1.3,twist:-.55,aL:-.5,aLz:-.9,aLf:-.4},'snap'],[2.5,{crouch:.45,lean:.3,lL:-.9,lR:.7,aR:-1.3,aRz:-1.0,aRf:-.1,sw:-1.3,twist:-.6,aL:-.4,aLz:-.6}],
  [3.3,{crouch:.42,lean:.28,lL:-.9,lR:.7,aR:-1.3,aRz:-1.0,aRf:-.1,sw:-1.3,twist:-.6}],[3.9,{crouch:0,lean:0,lL:0,lR:0,aR:-2.8,aRz:-.3,aRf:-1.1,sw:0,twist:0,aL:-.2,aLz:-.2}]],{hold:3.9,rate:18});
 // the wave: rises behind him, then surges forward carrying him, curls and crashes on the hero
 const W=waveMesh(K),WG=K.group();WG.add(W);const S0=M0.clone().addScaledVector(f,-1.3),S1=A.clone().addScaledVector(f,-1.05);WG.position.copy(S0);WG.rotation.y=Math.atan2(f.x,f.z);WG.visible=false;
 const sharks=[];let st={h:.01,curl:0};
 K.at(.35,()=>{WG.visible=true;K.add(WG,(e)=>{const t=e.t;let h,curl=0;if(t<.65)h=H*ease(t/.65);else if(t<1.75)h=H;else{const k=clamp01((t-1.75)/.55);h=H*(1-k*.85);curl=ease(Math.min(1,k*1.6))}
   if(t>.85&&t<1.85)WG.position.lerpVectors(S0,S1,ease((t-.85)/1.0));st.h=h;st.curl=curl;W.userData.shape(Math.max(.01,h),curl,t);W.material.opacity=.78*(1-clamp01((t-2.25)/.4));
   // foam boiling off the lip all the way along
   if(t>.2&&t<2.3&&Math.random()<.8){const lp=WG.localToWorld(W.userData.lip(h,curl).add(K.V((Math.random()-.5)*5,0,0)));const s=N.puff(K,0xf4fbff,.85);s.position.copy(lp);const v=K.V((Math.random()-.5)*.6,.5+Math.random()*.6,0).addScaledVector(f,.8+curl*2);
    K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);v.y-=4*dt;s.scale.setScalar(.07+e2.t*.12);s.material.opacity=.85*(1-e2.t/.5);return e2.t<.5&&s.position.y>0})}
   return t<2.7})});
 // water sharks breaching in the face of the wave, then thrown forward when it breaks
 for(let i=0;i<6;i++)K.at(.7+i*.08,()=>{const sh=N.shark(K,2.1+Math.random()*.4);const lat=(i-2.5)*1.0+(Math.random()-.5)*.3,ph=Math.random()*6;
  K.add(sh,(e)=>{const t=e.t+(.7+i*.08)-.35;const lp=WG.localToWorld(W.userData.lip(st.h,st.curl).add(K.V(lat,0,0)));const y=st.h*(.8+.28*Math.sin(t*3+ph));
   if(t<1.75){sh.position.copy(WG.localToWorld(K.V(lat,y,st.h*.42)));sh.lookAt(sh.position.clone().addScaledVector(f,1).add(K.V(0,Math.cos(t*3+ph)*.5,0)));sh.material.opacity=.92}
   else{const k=clamp01((t-1.75)/.5);sh.position.addScaledVector(f,.09).add(K.V(0,-.045,0));sh.material.opacity=.92*(1-k)}return t<2.3})});
 // he jumps onto the crest and rides it
 K.at(.78,()=>{const p0=me.pos.clone();K.add(K.group(),(e)=>{const t=e.t;let p;const top=WG.localToWorld(K.V(-1.4,st.h*.98,-.25));if(t<.32){const k=ease(t/.32);p=p0.clone().lerp(top,k);p.y+=Math.sin(k*Math.PI)*.6}else if(t<1.36)p=top;else return false;
   me.pos.copy(p);me.o.position.copy(p);me.vel.set(0,0,0);return true})});
 brace(K,foe,1.0,.35,{crouch:.3,lean:.15,aR:-1.6,aRz:-.4,aRf:-1.3,aL:-1.6,aLz:.4,aLf:-1.3,look:.15},.8);
 // the dive off the lip and the cut: he passes the hero on their right side, low, and lands behind them
 const L0=()=>WG.localToWorld(K.V(-1.4,st.h*.98,-.25)),Lp=A.clone().addScaledVector(sd,-1.4).addScaledVector(f,.1).setY(.55),L1=A.clone().addScaledVector(f,2.0).addScaledVector(sd,-1.0);
 K.at(2.14,()=>{const p0=L0();carry(K,me,0,.42,k=>{if(k<.55){const q=k/.55;return p0.clone().lerp(Lp,easeOut(q))}const q=(k-.55)/.45;const p=Lp.clone().lerp(L1,easeOut(q));p.y=lerp(.55,0,ease(q));return p})});
 if(S3.ich&&S3.ich.smear)S3.ich.smear(K,me,2.2,2.5,0x6a8ab8,.22,.9,.3);
 K.at(2.38,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.14,2.6);const ab=foe.pos.clone().setY((foe.h||1.8)*.5);
  for(let i=0;i<10;i++){const m=K.box(.05,.05,.05,i%2?0x9a1a22:0x7a1018);m.castShadow=false;m.position.copy(ab).addScaledVector(sd,.15);const v=sd.clone().multiplyScalar(-1-Math.random()*1.5).addScaledVector(f,1+Math.random()).add(K.V(0,.6+Math.random(),0));K.add(m,(e,dt)=>{if(m.position.y>.03){v.y-=9.8*dt;m.position.addScaledVector(v,dt)}else{m.position.y=.03;m.scale.set(1.6,.2,1.6)}return e.t<5})}
  // the chakra shaved off and drawn into the scales
  K.add(K.group(),(e)=>{if(Math.random()<.8&&me.b&&me.b.blade){const s=K.glow(.05,0x5ab0ff,.9);s.castShadow=false;const fr=K.chest(foe).add(K.V((Math.random()-.5)*.4,(Math.random()-.6)*.6,(Math.random()-.5)*.3));const to=me.b.blade.localToWorld(K.V(0,-me.b.bladeLen*(.3+Math.random()*.6),0));s.position.copy(fr);
   K.add(s,(e2)=>{s.position.lerpVectors(fr,to,ease(clamp01(e2.t/.35)));s.material.opacity=.9*(1-clamp01((e2.t-.35)/.1));return e2.t<.45})}return e.t<1.1});
  // doubled over the cut, both hands to the belly
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.25));Object.assign(foe.pose,{lean:.5*k,crouch:.2*k,look:-.3*k,aR:-.7*k,aRz:-.45*k,aRf:-1.4*k,aL:-.7*k,aLz:.45*k,aLf:-1.4*k,lL:-.1*k,lR:.15*k});return e.t<.7})});
 // the crash: white water slams down over the spot and runs out across the ground, leaving it wet
 K.at(2.42,()=>{const c=A.clone().addScaledVector(f,-.3);K.impact(.12,2.2);for(let i=0;i<26;i++){const s=N.puff(K,i%3?0xe8f6ff:0x9ad0f4,.85);const a=Math.random()*6.28,r=Math.random()*1.4;s.position.copy(c).add(K.V(Math.cos(a)*r*.4,.6+Math.random()*1.2,Math.sin(a)*r*.4));const v=K.V(Math.cos(a)*r*1.8,1+Math.random()*2,Math.sin(a)*r*1.8).addScaledVector(f,1.2);
   K.add(s,(e,dt)=>{s.position.addScaledVector(v,dt);v.y-=7*dt;s.scale.setScalar(.12+e.t*.2);s.material.opacity=.85*(1-e.t/.7);return e.t<.7&&s.position.y>0})}
  const sheet=new T.Mesh(new T.CircleGeometry(1,28),K.BM(0x3a86c8,.55));sheet.material.depthWrite=false;sheet.rotation.x=-Math.PI/2;sheet.position.copy(c).setY(.025).addScaledVector(f,.5);sheet.castShadow=false;sheet.receiveShadow=false;
  K.add(sheet,(e)=>{const k=easeOut(clamp01(e.t/.9));sheet.scale.set(.5+k*3.2,.5+k*2.4,1);sheet.material.opacity=.55*(1-clamp01((e.t-1.2)/2.6))+.0;return e.t<3.8});
  const wet=new T.Mesh(new T.CircleGeometry(1,24),K.BM(0x1a1612,.22));wet.material.depthWrite=false;wet.rotation.x=-Math.PI/2;wet.position.copy(sheet.position).setY(.02);wet.scale.set(3.4,2.6,1);wet.castShadow=false;K.add(wet,()=>true)});
 kneelFall(K,foe,3.15,sd.clone().addScaledVector(f,-.4).normalize(),{kneel:.4,wait:.4,pose:{aR:-.7,aRz:-.45,aRf:-1.4,aL:-.7,aLz:.45,aLf:-1.4,lean:.55,look:-.4,crouch:.55},dcol:0x8ab8e0});
 K.at(3.9,()=>N.draw(K,me,0,true));
 return 4.9};
// a fire blast: tongues of flame leaping out of the hit point, hot puffs that swell and darken into rolling smoke,
// and a warm light that dies away (shared by explosion finishers; each one sets its own size and timing)
function fireBlast(K,p,s=1,o={}){const N=S3.nin,T=K.T,TG=N.tongues(K);const mat=K.s.ntgMat||(K.s.ntgMat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.9,depthWrite:false}));const g0=p.clone().setY(.04);
 for(let i=0;i<(o.n||14);i++){const m=new T.Mesh(TG[i%4],mat);m.castShadow=false;const an=Math.random()*6.28,rr=Math.random()*.6*s;m.position.set(g0.x+Math.cos(an)*rr,o.air?p.y-.3*s:.04,g0.z+Math.sin(an)*rr);m.rotation.y=Math.random()*6.28;m.scale.setScalar(.01);const h=(1.1+Math.random()*1.1)*s,ph=Math.random()*6;
  K.add(m,(e)=>{const g=e.t<.12?e.t/.12:1-clamp01((e.t-.25)/.5);const fl=1+Math.sin(e.t*30+ph)*.15;m.scale.set(1.6*s*g,h*g*fl,1.6*s*g);m.rotation.z=Math.sin(e.t*14+ph)*.15;return e.t<.75})}
 for(let i=0;i<(o.puffs??10);i++){const fb=N.puff(K,i%3?0xff8a2a:0xffc860,.9);const d=K.V(Math.random()-.5,Math.random()*.8,Math.random()-.5).normalize();const r0=(.22+Math.random()*.2)*s,dist=(.35+Math.random()*.5)*s;
  K.add(fb,(e)=>{const k=clamp01(e.t/.55);fb.position.copy(p).addScaledVector(d,dist*ease(Math.min(1,e.t/.25)));fb.position.y+=e.t*.5;fb.scale.setScalar(r0*(1+k*1.3));fb.material.color.setHex(k<.3?(i%3?0xff8a2a:0xffc860):(k<.6?0xa0401a:0x3a3230));fb.material.opacity=.75*(1-clamp01((e.t-.25)/.45));return e.t<.7})}
 for(let i=0;i<(o.smoke??8);i++){const sm=N.puff(K,i%2?0x3a3432:0x4e4844,.7);sm.position.copy(p).add(K.V((Math.random()-.5)*.6*s,.3*s+Math.random()*.4*s,(Math.random()-.5)*.6*s));K.add(sm,(e,dt)=>{if(e.t<.35){sm.visible=false;return true}sm.visible=true;const k=e.t-.35;sm.position.y+=.6*dt;sm.position.x+=.15*dt;sm.scale.setScalar((.3+k*.6)*s);sm.material.opacity=.5*(1-k/1.4);return k<1.4})}
 K.lamp(0xff9040,(e)=>e.t<.7&&[p,.7*s*(1-e.t/.7)],.5)}
// small flames left burning on a body or on the ground, dying down
function embersOn(K,getP,dur=2.5,s=.5){const N=S3.nin,T=K.T,TG=N.tongues(K);const mat=K.s.ntgMat;const ms=[];for(let i=0;i<4;i++){const m=new T.Mesh(TG[i%4],mat);m.castShadow=false;m.userData.o=K.V((Math.random()-.5)*.5,0,(Math.random()-.5)*.5);ms.push(m);K.add(m,(e)=>{const p=getP();m.position.copy(p).add(m.userData.o);const g=1-clamp01(e.t/dur);m.scale.set(1.2*s*g,(.8+Math.sin(e.t*20+i)*.15)*s*g,1.2*s*g);return e.t<dur})}}

// Marine Captain: Bombardment. He draws his saber and raises it high as a signal; out of the night sky the warship's
// cannonballs come arcing in, one after another, black iron trailing smoke. The first two walk in across the roof
// tiles, smashing holes where they land; the third lands at the hero's feet and throws them back across the roof. He
// walks up to them and levels the saber at their throat.
FIN.marine=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0);me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.4,1.3,1.0);
 K.at(.15,()=>{if(me.b.grip){me.b.grip.visible=true;if(me.b.sheathHilt)me.b.sheathHilt.visible=false}});
 TJswing(K,me,[[0,{aR:-.3,aRz:.2,aRf:-.2}],[.35,{aR:-2.95,aRz:-.15,aRf:-.15,sw:0,look:.2,lean:-.08,aL:-.2,aLz:-.25}],[1.9,{aR:-2.95,aRz:-.15,aRf:-.15,sw:0,look:.15,lean:-.05}],
  [2.15,{aR:-1.25,aRz:.1,aRf:-.1,sw:0,look:-.05,lean:.1},'snap'],[2.7,{aR:-1.2,aRz:.1,aRf:-.1,lean:.05,look:0}],
  // the last shell lands: that settles it. He squares up, left fist on the hip, chest out, and lifts the saber high and
  // slanted over the smoke in a victor's salute, coat settling as he holds it
  [3.05,{aR:-1.2,aRz:.1,aRf:-.1,lean:.02,look:-.05}],[3.5,{aR:-2.5,aRz:.35,aRf:-.25,sw:.2,aL:-.35,aLz:-.95,aLf:-1.7,lean:-.12,look:.18,crouch:0,lL:.05,lR:-.08}],[4.6,{aR:-2.55,aRz:.38,aRf:-.25,sw:.2,aL:-.35,aLz:-.95,aLf:-1.7,lean:-.14,look:.2}]],{hold:4.6,rate:14});
 // the hero sees them coming: looks up, arms come up over the head
 brace(K,foe,1.0,.4,{look:.45,lean:-.12,aR:-2.2,aRz:-.4,aRf:-1.0,aL:-2.2,aLz:.4,aLf:-1.0,crouch:.15},.6);
 const R=[0x2a2430,0x3a3240,0x4a4050],lands=[A.clone().addScaledVector(sd,1.7).addScaledVector(f,-.7),A.clone().addScaledVector(sd,-1.5).addScaledVector(f,.9),A.clone().addScaledVector(f,-.45)];
 const from=A.clone().addScaledVector(sd,-9).addScaledVector(f,6).add(K.V(0,9,0));
 lands.forEach((L,i)=>{const t0=.9+i*.42,dur=.75;K.at(t0,()=>{const ball=K.ball(.17,0x1a1a1e,0,0,0,1);ball.castShadow=true;const P0=from.clone().addScaledVector(sd,i*.8),mid=P0.clone().lerp(L,.5).add(K.V(0,2.5,0));K.add(ball,(e)=>{const u=clamp01(e.t/dur);const p=P0.clone().lerp(mid,u).lerp(mid.clone().lerp(L.clone().setY(.15),u),u);ball.position.copy(p);
   if(Math.random()<.7){const sm=S3.nin.puff(K,0x8a8480,.5);sm.position.copy(p);K.add(sm,(e2)=>{sm.scale.setScalar(.08+e2.t*.25);sm.material.opacity=.5*(1-e2.t/.8);return e2.t<.8})}return u<1})});
  K.at(t0+dur,()=>{K.impact(i===2?.16:.08,i===2?2.8:1.8);fireBlast(K,L.clone().setY(.45),i===2?1.15:.8);crater(K,L,i===2?.85:.6,0x1a1414,R,.45);chunks(K,L.clone().setY(.1),i===2?8:5,[0x2a2430,0x3a3240,0x8a2a22],3.2,.14);if(i<2)K.knock(foe,.12,.02)})});
 const hitT=.9+2*.42+.75;
 // thrown back off the blast, a turning fall across the roof, landing on the back
 const L2=A.clone().addScaledVector(f,1.3).addScaledVector(sd,-1.3);
 toss(K,foe,hitT,.75,()=>[A.clone().setY(.1),A.clone().lerp(L2,.35).setY(1.2),A.clone().lerp(L2,.72).setY(.9),L2.clone().setY(.12)],{roll:.9,tick:(k)=>Object.assign(foe.pose,{lean:-.4,look:.4,aR:-2.2,aRz:.9,aL:-2.2,aLz:-.9,lL:-.6,lR:.3})});
 K.at(hitT+.75,()=>{foe.o.rotation.order='YXZ';foe.o.rotation.set(-Math.PI/2+.05,Math.atan2(-f.x,-f.z),0);foe.pos.copy(L2).setY(.12);foe.o.position.copy(foe.pos);K.dust(L2,6,.28,0x4a4050,.9);K.impact(.06,1.2);
  embersOn(K,()=>foe.pos.clone().setY(.2),2.2,.35);K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:0,look:.1,aR:-.4,aRz:.5,aL:-.3,aLz:-.6,lL:-.3,lR:.15});return e.t<6})});
 return hitT+2.8};

// Gifters: the bull-horned Gifter lowers his head and charges; his horns hook the hero under the arms and he carries
// them on at full gallop, hooves pounding, straight into one of the festival lantern posts at the roof's edge. The post
// snaps at the impact, the lantern drops and rolls, and the hero slides down and slumps at the stump.
FIN.gifter=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0);me.flags.hold=K.now()+6;foe.flags.fin=1;
 // the lantern post ahead of the hero: the real post mesh on the roof
 const s=ST();let post=null,bs=-1e9;s.world.traverse(o=>{if(o.isMesh&&o.geometry.type==='BoxGeometry'&&Math.abs(o.geometry.parameters.height-1.7)<.01){const v=o.position.clone().setY(0).sub(A);const sc=v.dot(f)*1-Math.abs(v.dot(sd))*.35-v.length()*.2;if(v.dot(f)>.5&&sc>bs){bs=sc;post=o}}});
 const P=post?post.position.clone().setY(0):A.clone().addScaledVector(f,3.5),dir=P.clone().sub(A).setY(0).normalize(),stop=P.clone().addScaledVector(dir,-.38);camZoom(K,.2,1.25,.8);
 // paw the ground, head down, then the charge
 TJswing(K,me,[[0,{crouch:.1}],[.3,{crouch:.3,lean:.45,look:-.5,aR:-.3,aRz:.5,aRf:-1.2,aL:-.3,aLz:-.5,aLf:-1.2,lR:-.4}],[.45,{lR:.2}],[.6,{lR:-.4}],[.75,{crouch:.35,lean:.6,look:-.6,lR:.1,lL:-.3}],
  [1.0,{crouch:.25,lean:.55,look:-.55,aR:-.9,aRz:.3,aRf:-.4,aL:-.9,aLz:-.3,aLf:-.4,lL:-.8,lR:.6}],[1.15,{lL:.6,lR:-.8}],[1.3,{lL:-.8,lR:.6}],[1.45,{lL:.6,lR:-.8}],[1.6,{lL:-.8,lR:.6}],[1.75,{lL:.6,lR:-.8}],[1.95,{lL:-.5,lR:.5,lean:.7}],
  [2.4,{crouch:.2,lean:.4,look:-.3,lL:-.4,lR:.4}],[3.0,{crouch:0,lean:-.1,look:.2,lL:0,lR:0,aR:-2.6,aRz:.4,aRf:-.4,aL:-2.6,aLz:-.4,aLf:-.4}]],{hold:3.2,rate:18});
 K.at(.4,()=>{K.dust(me.pos.clone().addScaledVector(f,.2),2,.15,0x4a4050,.6)});K.at(.6,()=>{K.dust(me.pos.clone().addScaledVector(f,.2),2,.15,0x4a4050,.6)});
 brace(K,foe,.5,.35,{crouch:.25,lean:.2,aR:-1.3,aRz:-.3,aRf:-1.2,aL:-1.3,aLz:.3,aLf:-1.2,look:-.1},.4);
 const gap=.72,Mh=A.clone().addScaledVector(f,-gap);
 carry(K,me,.95,.3,k=>M0.clone().lerp(Mh,k*k));
 // hooked: the hero is lifted onto the horns and rides them, legs dangling, to the post
 const tRun=1.25,dRun=Math.max(.5,A.distanceTo(stop)/6.5);
 K.at(tRun-.3,()=>turnE(K,me,Math.atan2(dir.x,dir.z),.3));// he swings his head round toward the post as he hooks the hero
 K.at(tRun,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.1,2);const fy0=foe.o.rotation.y,fy1=Math.atan2(-dir.x,-dir.z),fdy=((fy1-fy0+3*Math.PI)%(2*Math.PI))-Math.PI;
  K.add(K.group(),(e)=>{const k=clamp01(e.t/dRun);const hp=A.clone().lerp(stop,k);foe.pos.copy(hp).setY(.35*Math.min(1,e.t/.15));foe.o.position.copy(foe.pos);{const kk=ease(Math.min(1,e.t/.18));foe.o.rotation.y=fy0+fdy*kk}Object.assign(foe.pose,{lean:-.45,look:.3,aR:-1.6,aRz:.9,aRf:-.6,aL:-1.6,aLz:-.9,aLf:-.6,lL:-.3+Math.sin(e.t*20)*.3,lR:.2-Math.sin(e.t*20)*.3});
   const kb=ease(Math.min(1,e.t/.25)),mp=hp.clone().addScaledVector(f.clone().lerp(dir,kb),-gap);me.pos.copy(mp);me.o.position.copy(mp);me.vel.set(0,0,0);if(Math.random()<.4)K.dust(mp.clone().setY(.05),1,.14,0x4a4050,.6);return k<1})});
 const tHit=tRun+dRun;
 K.at(tHit,()=>{K.impact(.16,2.8);K.ring(K.chest(foe),0xffe0b0,1.0,.25,.4);
  if(post){// the post snaps a little above the hero's head; the top section with the arm and lantern goes over backwards
   const top=K.group();const H=post.position.y+.85,cut=1.25;const keep=[];s.world.traverse(o=>{if(o.isMesh&&o!==post&&o.position.clone().setY(0).distanceTo(P)<.45&&o.position.y>cut)keep.push(o)});
   const stub=K.box(.08,cut,.08,0x3a2a22);stub.position.copy(P).setY(cut/2);K.add(stub,()=>true);post.visible=false;top.position.copy(P).setY(cut);
   const pc=K.box(.08,H-cut,.08,0x3a2a22);pc.position.set(0,(H-cut)/2,0);top.add(pc);for(const o of keep){const c=o.clone();c.matrixAutoUpdate=true;c.position.sub(top.position);top.add(c);o.visible=false}
   const ax=K.V(0,1,0).cross(dir).normalize();let a=0,w=0,vy=0;const p0=top.position.clone();
   // it tips outward over the roof's edge, the break sliding off the stump, then drops away below the roof
   K.add(top,(e,dt)=>{w+=7*dt;a=Math.min(2.4,a+w*dt);top.quaternion.setFromAxisAngle(ax,a);if(a>.5){vy-=9.8*dt;top.position.y+=vy*dt;top.position.addScaledVector(dir,1.2*dt)}return top.position.y>-9});
   for(let i=0;i<6;i++){const sp=K.box(.04,.04,.12,0x5a4232);sp.position.copy(P).setY(cut);const v=dir.clone().multiplyScalar(1+Math.random()*1.5).add(K.V((Math.random()-.5)*1.5,1+Math.random(),(Math.random()-.5)*1.5));let rest=false;K.add(sp,(e,dt)=>{if(!rest){sp.position.addScaledVector(v,dt);v.y-=9.8*dt;sp.rotation.x+=.3;if(sp.position.y<.03){sp.position.y=.03;rest=true;sp.rotation.set(0,sp.rotation.y,0)}}return e.t<6})}}
  // he backs off, tossing his head; the hero slides down the stump and slumps sitting against it, then keels over
  carry(K,me,.15,.5,k=>stop.clone().addScaledVector(dir,-gap-.9*easeOut(k)));
  K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.45));foe.pos.copy(stop).addScaledVector(dir,.12).setY(.35*(1-k));foe.o.position.copy(foe.pos);Object.assign(foe.pose,{lean:-.15*k,look:-.4*k,crouch:.55*k,aR:-.3,aRz:.6,aRf:-.2,aL:-.3,aLz:-.6,aLf:-.2,lL:-1.3*k,lR:-1.3*k});return e.t<1.2})});
 topple(K,foe,tHit+1.25,sd.clone(),.6,{ang:Math.PI/2-.15,sink:-.12,dust:5,dcol:0x4a4050,shake:.05,amp:1});
 return tHit+2.4};

// King the Wildfire: the Pteranodon's beak. Fire swallows him and he comes out a Pteranodon on the ground; he draws
// his crested head right back on its neck like a drawn bow, then fires it forward; the beak spears the hero square in
// the chest and the Lunarian flame bursts out of the blow. The hero is blasted back across the roof, burning, and
// lands on their back; King folds his wings and the fire gives him back his human form.
FIN.king=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),T=K.T;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.3,1.28,.8);
 const engulf=(p,s=1)=>fireBlast(K,p.clone().setY(1.0),s,{n:14,puffs:0,smoke:0});
 K.at(.05,()=>{engulf(me.pos,.9)});
 K.at(.3,()=>{K.setFig(me,'king_ptera');me.kingFire=1.6;K.pose(me,{aRz:1.1,aLz:-1.1,aR:-.3,aL:-.3},.4)});
 const M1=A.clone().addScaledVector(f,-1.25);
 // the draw: weight back, head and neck pulled far back and up, wings half open for balance; then the snap forward
 K.at(.75,()=>{const o0=me.o;S3.tj.swing(K,me,[[0,{}],[.5,{lean:-.55,look:.6,crouch:.3,lL:.3,lR:-.5,aR:-.5,aRz:1.0,aL:-.5,aLz:-1.0}],[1.05,{lean:-.62,look:.65,crouch:.32,lL:.35,lR:-.55}],
  [1.2,{lean:.75,look:-.35,crouch:.15,lL:-.8,lR:.6,aR:-.2,aRz:1.3,aL:-.2,aLz:-1.3},'snap'],[1.9,{lean:.5,look:-.2,crouch:.12}],[2.6,{lean:0,look:0,crouch:0,lL:0,lR:0}]],{hold:2.4,rate:22})});
 K.at(1.55,()=>{K.dust(me.pos.clone().setY(.05),3,.2,0x4a4050,.7);for(let i=0;i<5;i++){const m=K.glow(.12,0xffb060,.35);m.castShadow=false;m.position.copy(me.pos).add(K.V(0,2.0,0)).addScaledVector(f,-.4*i);K.add(m,(e)=>{m.material.opacity=.35*(1-e.t/.25);return e.t<.25})}});
 carry(K,me,1.82,.16,k=>M0.clone().lerp(M1,easeOut(k)));
 brace(K,foe,1.1,.45,{crouch:.22,lean:.12,aR:-1.4,aRz:-.6,aRf:-1.4,aL:-1.4,aLz:.6,aLf:-1.4},.4);
 const hitT=1.97;
 K.at(hitT,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.18,3);const c=K.chest(foe);fireBlast(K,c,1.15,{air:1,n:16});K.ring(c,0xffd8a0,1.2,.3,.45);
  for(let i=0;i<8;i++){const m=K.box(.05,.05,.05,i%2?0xff9a3a:0xffd060);m.material=K.BM(i%2?0xff9a3a:0xffd060,.95);m.castShadow=false;m.position.copy(c);const v=f.clone().multiplyScalar(2+Math.random()*2).add(K.V((Math.random()-.5)*2,1+Math.random()*1.5,(Math.random()-.5)*2));K.add(m,(e,dt)=>{m.position.addScaledVector(v,dt);v.y-=6*dt;m.material.opacity=.95*(1-e.t/.6);return e.t<.6&&m.position.y>0})}});
 const L=A.clone().addScaledVector(f,1.5).addScaledVector(sd,-1.5);
 toss(K,foe,hitT+.02,.8,()=>[A.clone().setY(.2),A.clone().lerp(L,.35).setY(1.5),A.clone().lerp(L,.75).setY(1.0),L.clone().setY(.12)],{spin:-1.2,tick:()=>Object.assign(foe.pose,{lean:-.5,look:.5,aR:-2.4,aRz:.8,aL:-2.4,aLz:-.8,lL:-.7,lR:.4})});
 embersOn(K,()=>K.chest(foe),3.2,.42);
 K.at(hitT+.82,()=>{foe.o.rotation.order='YXZ';foe.o.rotation.set(-Math.PI/2+.04,Math.atan2(-f.x,-f.z),0);foe.pos.copy(L).setY(.12);foe.o.position.copy(foe.pos);K.impact(.07,1.3);K.dust(L,7,.28,0x4a4050,.9);K.scorch(L.clone().setY(.03),.8,0x1a1410,.5);
  K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:0,look:.2,aR:-.5,aRz:.7,aL:-.4,aLz:-.7,lL:-.25,lR:.1});return e.t<6})});
 // the fire gives him back
 K.at(hitT+1.7,()=>{if(me.fig!=='king_ptera')return;engulf(me.pos,.9);K.setFig(me,'king');me.kingFire=1.3;me.o.rotation.x=0;me.flags.flip=false});
 return hitT+2.5};
// Cursed Spirit: the swarm (the Shibuya Incident under the curtain, where the station's cursed spirits pour out in a
// flood). It throws its head back and shrieks; out of the dark under the elevated railway a horde of small curses comes
// scuttling - lumpy grey bodies, clusters of eyes, toothy mouths - and swarms the hero, climbing over each other into a
// writhing heap that bears them down. The big curse lumbers up, its jaw splitting, and bites down on the heap; the swarm
// boils away into black smoke and leaves the hero face down on the crossing.
let MINI=null;function miniCurseGeo(K){if(MINI)return MINI;const T=K.T,parts=[];const add=(g,col,m)=>{g=g.index?g.toNonIndexed():g;g.applyMatrix4(m);const c=new T.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');parts.push(g)};
 const M=(x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(K.V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),K.V(sx,sy,sz));
 // a lumpy faceted body, a hunched back lump, a gaping toothed mouth, a cluster of eyes, four bent spindly legs
 add(new T.IcosahedronGeometry(.22,1),0x7a8296,M(0,.24,0,1.15,.82,1.0));add(new T.IcosahedronGeometry(.13,0),0x6a7286,M(-.03,.38,-.07,1,.8,1));
 add(new T.BoxGeometry(.2,.06,.05),0x14101a,M(0,.2,.2));for(let i=0;i<5;i++){add(new T.ConeGeometry(.017,.05,4),0xf0eee0,M(-.08+i*.04,.235,.215,1,1,1,Math.PI));add(new T.ConeGeometry(.015,.045,4),0xf0eee0,M(-.07+i*.04,.17,.215))}
 [[-.07,.32,.17,.035],[.06,.33,.17,.045],[0,.37,.14,.03],[.11,.28,.16,.025],[-.12,.27,.15,.028]].forEach(([x,y,z,r])=>{add(new T.IcosahedronGeometry(r,1),0xf4f2ea,M(x,y,z));add(new T.IcosahedronGeometry(r*.5,0),0x0a0a0e,M(x,y,z+r*.75))});
 for(const sx of [-1,1])for(const sz of [-1,1]){add(new T.CylinderGeometry(.018,.022,.2,4),0x5a6276,M(sx*.2,.2,sz*.1,1,1,1,0,0,sx*1.0));add(new T.CylinderGeometry(.014,.01,.2,4),0x4a5266,M(sx*.3,.08,sz*.12,1,1,1,0,0,-sx*.25))}
 let n=0;for(const g of parts)n+=g.attributes.position.count;const P=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;for(const g of parts){P.set(g.attributes.position.array,o*3);C.set(g.attributes.color.array,o*3);o+=g.attributes.position.count;g.dispose()}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('color',new T.BufferAttribute(C,3));G.computeVertexNormals();G.computeBoundingSphere();MINI=G;return G}
FIN.curse=(K,me,foe)=>{const T=K.T,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.15,.8);
 // the shriek: head thrown back, arms flung wide, the whole body shaking
 TJswing(K,me,[[0,{}],[.25,{lean:-.35,look:.6,aR:-1.2,aRz:.9,aL:-1.2,aLz:-.9,crouch:.15}],[1.1,{lean:-.38,look:.62,aR:-1.25,aRz:.95,aL:-1.25,aLz:-.95,crouch:.18}],[1.35,{lean:.35,look:-.1,aR:.1,aL:.1,crouch:.15}]],{hold:1.4,rate:14});
 K.at(.3,()=>{K.impact(.05,1.4);for(let i=0;i<3;i++)K.at(i*.18,()=>K.ring(K.head(me).addScaledVector(f,.2),0x9aa0b8,.4+i*.2,.25,.5))});
 // the horde: one instanced mesh, each curse scuttling in from the dark under the railway in a staggered stream
 const N=34,mesh=new T.InstancedMesh(miniCurseGeo(K),new T.MeshLambertMaterial({vertexColors:true}),N),ob=new T.Object3D();mesh.castShadow=true;mesh.frustumCulled=false;
 const src=A.clone().addScaledVector(f,-1).add(K.V(-6,0,-7)),cs=[];
 for(let i=0;i<N;i++){const lane=(Math.random()-.5)*3.2,sc=.75+Math.random()*.6,t0=.45+i*.045+Math.random()*.08,dur=.9+Math.random()*.35;
  // where it ends up: piled on the hero in a heap - low ring round the feet, then higher on the body
  const lvl=i<14?0:i<26?1:2,ang=Math.random()*6.28,rad=lvl===0?.45+Math.random()*.25:lvl===1?.3+Math.random()*.15:.12;const end=A.clone().add(K.V(Math.cos(ang)*rad,lvl*h*.27+(lvl?.05:0),Math.sin(ang)*rad));
  const start=src.clone().add(K.V(lane,0,lane*.6));cs.push({t0,dur,start,end,sc,ph:Math.random()*6,ang,yaw:0})}
 for(let i=0;i<N;i++){ob.position.set(0,-50,0);ob.updateMatrix();mesh.setMatrixAt(i,ob.matrix)}
 let pileK=1,gone=0;
 K.at(.4,()=>K.add(mesh,(e)=>{const t=e.t+.4;cs.forEach((c,i)=>{const u=clamp01((t-c.t0)/c.dur);if(t<c.t0){ob.position.set(0,-50,0);ob.scale.setScalar(.01)}else{
   const ground=u<.78,q=ground?ease(u/.78):1;const p=c.start.clone().lerp(c.end.clone().setY(0).addScaledVector(K.V(Math.cos(c.ang),0,Math.sin(c.ang)),.5),q);
   if(ground){p.y=Math.abs(Math.sin(t*16+c.ph))*.07;const d=c.end.clone().sub(c.start).setY(0);c.yaw=Math.atan2(d.x,d.z)}
   else{const k=ease((u-.78)/.22);p.lerp(c.end,k);p.y=c.end.y*k+Math.sin(k*Math.PI)*.25;const d=A.clone().sub(c.end).setY(0);if(d.lengthSq()>1e-4)c.yaw=Math.atan2(d.x,d.z)}
   // clinging on: they squirm and gnaw once on the heap; the bite crushes the heap down, then they boil away
   if(u>=1){p.x+=Math.sin(t*9+c.ph)*.03;p.y+=Math.abs(Math.sin(t*11+c.ph))*.04;p.y=p.y*pileK}
   ob.position.copy(p);ob.rotation.set(u>=1?(Math.sin(t*7+c.ph)*.3-.25):0,c.yaw+(u>=1?Math.sin(t*5+c.ph)*.4:0),u>=1?Math.sin(t*8+c.ph)*.25:0);ob.scale.setScalar(c.sc*(1-gone))}ob.updateMatrix();mesh.setMatrixAt(i,ob.matrix)});mesh.instanceMatrix.needsUpdate=true;return gone<1||e.t<5}));
 // the hero is buried: they fight it, then the weight drags them down to their knees and under
 brace(K,foe,1.2,.25,{crouch:.2,lean:-.2,aR:-1.6,aRz:.6,aRf:-.8,aL:-1.4,aLz:-.5,aLf:-.9,look:-.3,lL:-.3,lR:.3},.8);
 K.at(1.4,()=>K.add(K.group(),(e)=>{const w=Math.sin(e.t*14)*.15;Object.assign(foe.pose,{aR:-1.6+w,aRz:.6-w,aL:-1.4-w,aLz:-.5+w,twist:w*.8});return e.t<1}));
 kneelFall(K,foe,2.35,sd.clone().multiplyScalar(-1),{kneel:.5,wait:.55,fall:.45,dcol:0x3a3a42,pose:{crouch:.55,lean:.5,look:-.4,aR:-.4,aRz:.4,aRf:-.6,aL:-.4,aLz:-.4,aLf:-.6,lL:-1.0,lR:.5}});
 // the big curse lumbers to the heap and its jaw splits wide over it: the bite
 const B=A.clone().addScaledVector(f,-1.55).addScaledVector(sd,.3);K.at(1.6,()=>{const p0=me.pos.clone();carry(K,me,0,1.0,k=>{const p=p0.clone().lerp(B,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*4))*.06;return p})});
 const S=[[0,{lean:.4,crouch:.2}],[.2,{lean:.45,crouch:.25,lL:-.5,lR:.4,aR:.4,aL:-.3}],[.4,{lean:.45,crouch:.25,lL:.4,lR:-.5,aR:-.3,aL:.4}],[.6,{lean:.45,crouch:.25,lL:-.5,lR:.4}],[.8,{lean:.45,crouch:.25,lL:.4,lR:-.5}],[1.0,{lean:.3,crouch:.2,lL:0,lR:0,aR:-.6,aRz:.5,aL:-.6,aLz:-.5}],
  [1.45,{lean:-.25,look:.45,crouch:.1,aR:-1.4,aRz:.6,aL:-1.4,aLz:-.6}],[1.7,{lean:.75,look:-.45,crouch:.35,aR:-.6,aRz:.2,aL:-.6,aLz:-.2},'snap'],[2.4,{lean:.7,look:-.4,crouch:.35}],[3.2,{lean:.3,look:-.2,crouch:.12,aR:.2,aL:.2}]];
 K.at(1.6,()=>TJswing(K,me,S,{hold:3.4,rate:14}));
 K.at(2.85,()=>{if(!me.b.teeth)return;const t=me.b.teeth;K.add(K.group(),(e)=>{const k=e.t<.25?e.t/.25:1-clamp01((e.t-.3)/.15);t.scale.y=1+k*3.5;return e.t<.45})});
 K.at(3.3,()=>{K.impact(.16,2.6);pileK=1;K.add(K.group(),(e)=>{pileK=1-.6*easeOut(clamp01(e.t/.15));return e.t<.15});for(let i=0;i<10;i++)S3.tj.spray(K,A.clone().setY(.4),0x2a1a2a,.8);K.dust(A.clone().setY(.1),8,.35,0x3a3a42,1);cracks(K,A,6,1.4)});
 // the swarm boils away into black smoke
 K.at(3.9,()=>{K.add(K.group(),(e)=>{gone=clamp01(e.t/.7);return e.t<.7});for(let i=0;i<22;i++)K.at(i*.03,()=>{const sm=K.glow(.25+Math.random()*.2,0x141418,.6);sm.castShadow=false;sm.position.copy(A).add(K.V((Math.random()-.5)*1.4,.1+Math.random()*.9,(Math.random()-.5)*1.4));K.add(sm,(e2)=>{sm.position.y+=.012;sm.scale.setScalar(1+e2.t*1.5);sm.material.opacity=.6*(1-e2.t/1.2);return e2.t<1.2})})});
 return 5.6};
// Mahito: Domain Expansion - Self-Embodiment of Perfection (vs Nanami and Yuji, Jujutsu Kaisen S1). He forms the hand
// sign, palms crossed in front of his chest, and the domain closes over the crossing: a dark cavern whose walls are a
// ribcage of huge pale arms reaching in from every side, hands open and grasping. Inside it his technique cannot miss:
// he walks up and lays his palm on the enemy's chest, and Idle Transfiguration reshapes the soul itself - the body
// swells and twists out of all proportion, one arm stretching long, the other withering, the head bloating - and the
// misshapen thing crumples. The domain lets go; Shibuya returns.
function domainArm(K,L){const T=K.T,g=K.group(),SK=0xc8ccd8,SK2=0xa8aec0;const fa=new T.Mesh(new T.CylinderGeometry(.16,.28,L,7),K.M(SK2));fa.rotation.x=Math.PI/2;fa.position.z=L/2;g.add(fa);
 const hand=K.group();hand.position.z=L+.05;g.add(hand);const palm=new T.Mesh(new T.CylinderGeometry(.24,.2,.12,7),K.M(SK));palm.rotation.x=Math.PI/2;palm.scale.set(1,1,1);hand.add(palm);const fingers=[];
 for(let i=0;i<4;i++){const f1=K.group();f1.position.set(-.15+i*.1,.0,.08);hand.add(f1);const a=new T.Mesh(new T.CylinderGeometry(.04,.045,.22,5),K.M(SK));a.rotation.x=Math.PI/2;a.position.z=.11;f1.add(a);const f2=K.group();f2.position.z=.22;f1.add(f2);const b=new T.Mesh(new T.CylinderGeometry(.033,.04,.18,5),K.M(SK));b.rotation.x=Math.PI/2;b.position.z=.09;f2.add(b);fingers.push([f1,f2])}
 const th=K.group();th.position.set(.22,0,-.02);th.rotation.y=.9;hand.add(th);const tt=new T.Mesh(new T.CylinderGeometry(.045,.05,.22,5),K.M(SK));tt.rotation.x=Math.PI/2;tt.position.z=.11;th.add(tt);
 g.userData.curl=(k)=>fingers.forEach(([a,b],i)=>{a.rotation.x=k*(.9+i*.05);b.rotation.x=k*1.1});g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false}});return g}
FIN.mahito=(K,me,foe)=>{const T=K.T,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.2,.8);
 const C=A.clone().lerp(M0,.5);
 // the hand sign: weight settles, both forearms come up and the palms cross in front of the chest
 TJswing(K,me,[[0,{}],[.3,{aR:-1.15,aRz:-.4,aRf:-1.25,aL:-1.15,aLz:.4,aLf:-1.25,look:-.05,crouch:.08}],[1.2,{aR:-1.15,aRz:-.42,aRf:-1.28,aL:-1.15,aLz:.42,aLf:-1.28,look:.05,crouch:.08}],[1.45,{}]],{hold:1.5,rate:16});
 // the domain: a dark cavern swallowing the stage, its walls a ribcage of reaching arms
 const dome=new T.Mesh(new T.SphereGeometry(1,28,16),K.BM(0x0c0a12,0));dome.material.side=T.BackSide;dome.material.depthWrite=false;dome.castShadow=false;dome.position.copy(C);dome.scale.setScalar(9);
 const flo=new T.Mesh(new T.CircleGeometry(9,40),K.BM(0x1a1824,0));flo.rotation.x=-Math.PI/2;flo.position.copy(C).setY(.03);flo.material.depthWrite=false;
 const arms=[];K.at(.55,()=>{K.add(dome,(e)=>{const k=clamp01(e.t/.6),out=clamp01((e.t-4.0)/.6);dome.material.opacity=.93*k*(1-out);return e.t<4.6});K.add(flo,(e)=>{flo.material.opacity=.75*clamp01(e.t/.6)*(1-clamp01((e.t-4.0)/.6));return e.t<4.6});
  for(let ring=0;ring<3;ring++)for(let i=0;i<14;i++){const a=(i+ring*.5)/14*Math.PI*2;if(Math.cos(a)*f.x+Math.sin(a)*f.z>-.05)continue;// only the far wall, never between the camera and the fight
   const R=7.4-ring*.3,y=.8+ring*1.7,base=C.clone().add(K.V(Math.cos(a)*R,y,Math.sin(a)*R)),L=1.6+Math.random()*.8;const arm=domainArm(K,L);arm.position.copy(base);
   const tgt=C.clone().add(K.V(Math.cos(a)*3.5,y*.7+.6,Math.sin(a)*3.5));arm.lookAt(tgt);arm.scale.setScalar(.01);const d0=Math.random()*.4,ph=Math.random()*6;arms.push(arm);
   K.add(arm,(e)=>{const g2=easeOut(clamp01((e.t-d0)/.7)),out=clamp01((e.t-3.9)/.5);arm.scale.setScalar(Math.max(.01,g2*(1-out)*.85));arm.userData.curl(.25+.35*(.5+.5*Math.sin(e.t*1.6+ph))+(e.t>1.9&&e.t<3.3?.4:0));arm.rotateZ(Math.sin(e.t*1.3+ph)*.002);return e.t<4.4})}});
 // inside, the hero knows it: looks round, guard up
 brace(K,foe,.7,.35,{look:.2,crouch:.18,aR:-1.4,aRz:-.4,aRf:-1.3,aL:-1.3,aLz:.4,aLf:-1.2,lL:-.3,lR:.3,twist:.2},1.2);
 // he walks up and lays his palm flat on the chest
 const S=A.clone().addScaledVector(sd,-.78).addScaledVector(A.clone().sub(M0).setY(0).normalize(),-.15);// from the side, so both stay in view
 K.at(1.5,()=>{const p0=me.pos.clone();carry(K,me,0,.55,k=>p0.clone().lerp(S,ease(k)))});
 K.at(1.5,()=>TJswing(K,me,[[0,{}],[.15,{lL:-.5,lR:.35}],[.3,{lL:.35,lR:-.5}],[.45,{lL:-.3,lR:.2}],[.62,{lL:0,lR:0,aR:-1.5,aRz:.05,aRf:-.15,lean:.12,look:.05},'snap'],[1.8,{aR:-1.5,aRz:.05,aRf:-.15,lean:.12}],[2.2,{aR:-.3,lean:0}]],{hold:2.3,rate:16}));
 K.at(2.02,()=>S3.reach(me,'aR',S3.grabAt(me,foe,'chest'),1.25));// the palm lands flat on the chest and stays on it
 K.at(2.12,()=>{K.impact(.1,1.8);const p=K.chest(foe);K.ring(p,0x9ab0d0,.35,.25,.7);for(let i=0;i<6;i++){const g2=K.glow(.08,0xa8c0e8,.7);g2.castShadow=false;g2.position.copy(p);const v=K.V(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.2);K.add(g2,(e,dt)=>{g2.position.addScaledVector(v,dt||.016);g2.material.opacity=.7*(1-e.t/.5);return e.t<.5})}});
 // Idle Transfiguration: the body bloats and warps, then crumples
 K.at(2.2,()=>{const b=foe.b,sv={};['aR','aL','head','body','lL','lR'].forEach(k=>{if(b[k])sv[k]=b[k].scale.clone()});foe.flags.hold=K.now()+30;
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/1.0)),w=Math.sin(e.t*9)*.06*(1-clamp01(e.t/1.4));const S2=(n,x,y,z)=>{if(b[n]&&sv[n])b[n].scale.set(sv[n].x*(1+x*k+w),sv[n].y*(1+y*k-w),sv[n].z*(1+z*k+w))};
   S2('aR',.5,1.1,.5);S2('aL',-.35,-.4,-.35);S2('head',.8,-.3,.6);S2('body',.65,-.15,.55);S2('lL',.3,-.25,.3);S2('lR',-.2,.2,-.2);
   Object.assign(foe.pose,{crouch:.35*k,lean:.4*k,twist:-.4*k,look:-.5*k,aR:-.4-.4*k,aRz:.8*k,aRf:-.2,aL:-.2,aLz:-.9*k,aLf:-1.4*k,lL:-.6*k,lR:.35*k});return e.t<1.4})});
 K.at(3.4,()=>K.add(K.group(),(e)=>{Object.assign(foe.pose,{aR:.15,aRz:.15,aRf:-.2,aL:-.3,aLz:-.15,aLf:-1.2,lL:-.6,lR:.35,crouch:.2,lean:.2,twist:-.3,look:-.4});return e.t<8}));
 K.at(3.0,()=>topple(K,foe,0,sd.clone(),.55,{ang:Math.PI/2-.12,sink:-.18,dust:6,dcol:0x3a3a42,shake:.06,amp:1.1}));
 // he lets go and steps back to watch it crumple
 K.at(2.95,()=>{const p0=me.pos.clone(),bk=p0.clone().addScaledVector(sd,-.9).addScaledVector(A.clone().sub(M0).setY(0).normalize(),-.5);carry(K,me,0,.6,k=>p0.clone().lerp(bk,ease(k)))});
 K.at(4.4,()=>K.pose(me,{look:.1,lean:-.05},3));
 return 5.4};
// Chimera Ant: the hunt (soldier ants of the NGL colony gathering humans as food for the Queen). It drops onto all
// fours and comes in a blur, zigzagging so fast it leaves afterimages; three raking claw strikes from three sides cut
// the hero's guard apart, and a last backhand flattens them in the dirt. Then it does what the soldier ants do with
// prey: it takes the limp body by the ankle and drags it away across the clearing into the jungle toward the nest, chittering, the
// hero's arms trailing and a furrow left in the earth behind.
FIN.chimant=(K,me,foe)=>{const T=K.T,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8,AF=S3.sai&&S3.sai.after;me.flags.hold=K.now()+8;foe.flags.fin=1;camZoom(K,.1,1.18,.8);
 const g=A.clone().sub(M0).setY(0).normalize(),gs=K.V(g.z,0,-g.x);
 // the blur: three stations round the hero, a dash to each, a rake at each
 const P=[A.clone().addScaledVector(g,-.85).addScaledVector(gs,.75),A.clone().addScaledVector(g,.15).addScaledVector(gs,-.85),A.clone().addScaledVector(g,-.8).addScaledVector(gs,-.35)];
 let cur=me.pos.clone();P.forEach((q,i)=>{const t0=.35+i*.42;K.at(t0,()=>{const p0=me.pos.clone();carry(K,me,0,.16,k=>{const p=p0.clone().lerp(q,ease(k));p.y=Math.sin(k*Math.PI)*.12;return p});if(AF)for(let j=0;j<3;j++)K.at(j*.05,()=>AF(K,me,.3,.45,.3));
   const d=A.clone().sub(q).setY(0);turnE(K,me,Math.atan2(d.x,d.z),.16)});
  K.at(t0+.18,()=>{const tw=i%2?.6:-.6;TJswing(K,me,[[0,{crouch:.4,lean:.5,aR:i%2?-.4:-2.2,aRz:i%2?.2:.6,aRf:-.3,aL:i%2?-2.2:-.4,aLz:i%2?-.6:-.2,aLf:-.3,twist:-tw}],[.1,{crouch:.3,lean:.45,aR:i%2?-.6:-.5,aRz:i%2?.2:-.5,aL:i%2?-.5:-.6,aLz:i%2?.5:-.2,twist:tw},'snap'],[.22,{crouch:.35,lean:.4}]],{hold:.24,rate:30});
   K.at(.1,()=>{const p=K.chest(foe);K.impact(.08,1.6);S3.tj.spray(K,p,0x8a1a2a,.7);for(let k=0;k<3;k++){const sl=K.box(.02,.02,.7,0xf4e8f0);sl.castShadow=false;sl.material=K.BM(0xf4e8f0,.85);sl.position.copy(p).add(K.V(0,(k-1)*.1,0));sl.lookAt(p.clone().add(gs.clone().multiplyScalar(i%2?1:-1)).add(K.V(0,i%2?.5:-.5,0)));K.add(sl,(e)=>{sl.material.opacity=.85*(1-e.t/.25);return e.t<.25})}
    foe.pose.twist=(i%2?.35:-.35);foe.pose.lean=-.2;foe.pose.look=.2})})});
 brace(K,foe,.3,.2,{crouch:.2,aR:-1.5,aRz:-.4,aRf:-1.3,aL:-1.4,aLz:.4,aLf:-1.3,look:.1,lL:-.3,lR:.3},1.4);
 // the backhand: up off the ground, a full swing of the arm across - the hero is struck flat onto their back
 K.at(1.65,()=>{const q=A.clone().addScaledVector(g,-.9);const p0=me.pos.clone();carry(K,me,0,.18,k=>p0.clone().lerp(q,ease(k)));const d=A.clone().sub(q).setY(0);turnE(K,me,Math.atan2(d.x,d.z),.16)});
 K.at(1.8,()=>TJswing(K,me,[[0,{crouch:.1,lean:-.1,aR:-1.8,aRz:.9,aRf:-.2,twist:.6}],[.14,{crouch:.25,lean:.35,aR:-1.4,aRz:-.8,aRf:-.1,twist:-.6},'snap'],[.5,{crouch:.2,lean:.2,aR:-.6,aRz:-.3,twist:-.2}]],{hold:.6,rate:24}));
 const L=A.clone().addScaledVector(g,.9).addScaledVector(gs,-.2);
 K.at(1.94,()=>{K.impact(.14,2.6);S3.tj.spray(K,K.head(foe),0x8a1a2a,.8);foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);foe.o.rotation.order='YXZ';const a=foe.pos.clone(),yaw=Math.atan2(-g.x,-g.z);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);foe.pos.copy(a).lerp(L,k).setY(.1+Math.sin(k*Math.PI)*.45);foe.o.position.copy(foe.pos);foe.o.rotation.set(-(Math.PI/2-.06)*Math.pow(k,1.3),yaw,0);
   Object.assign(foe.pose,{lean:-.2,look:.3,aR:-2.0*(1-k)-.6,aRz:.7,aL:-2.0*(1-k)-.6,aLz:-.7,lL:-.4*(1-k),lR:.3*(1-k),twist:0});if(k>=1&&!e.d){e.d=1;K.dust(L.clone().setY(.08),8,.3,0x7a6a48);K.impact(.06,1.2)}return e.t<.4})});
 // the drag: it straightens, steps round to the feet, takes an ankle and walks off toward the nest, the body sliding
 // behind it on its back, arms trailing over its head, a furrow in the dirt
 const nd=g.clone().multiplyScalar(-1),D=3.0,foot0=L.clone().addScaledVector(nd,.5);// body pivots at the feet: it stands at the feet and pulls back the way it came
 K.at(2.5,()=>{const p0=me.pos.clone();carry(K,me,0,.45,k=>p0.clone().lerp(foot0,ease(k)));const d=nd.clone().multiplyScalar(-1);turnE(K,me,Math.atan2(d.x,d.z),.35)});
 K.at(2.95,()=>TJswing(K,me,[[0,{crouch:.45,lean:.55,aR:-.3,aRz:.1,aRf:-.4}],[.25,{crouch:.2,lean:.3,aR:.35,aRz:.1,aRf:-.2,look:-.2}]],{hold:.3,rate:20}));
 K.at(3.25,()=>{const yaw=Math.atan2(nd.x,nd.z),s0=L.clone(),m0=me.pos.clone(),y0=me.o.rotation.y,dy0=((yaw-y0+3*Math.PI)%(2*Math.PI))-Math.PI;
  K.add(K.group(),(e)=>{const k=clamp01(e.t/2.6),u=k*D;const step=Math.sin(e.t*7);
   me.pos.copy(m0).addScaledVector(nd,u);me.o.position.copy(me.pos);me.o.rotation.y=y0+dy0*ease(Math.min(1,e.t/.45));Object.assign(me.pose,{lean:.25,crouch:.12,lL:step*.5,lR:-step*.5,aR:.45,aRz:.15,aRf:-.15,aL:-step*.4,aLz:-.2,look:Math.sin(e.t*2)*.3,twist:.15});
   // the body: pulled by the ankle, sliding feet-first, swaying a little with each heave
   foe.pos.copy(s0).addScaledVector(nd,u*(.97+.03*Math.abs(step))).setY(.1);foe.o.position.copy(foe.pos);foe.o.rotation.set(-(Math.PI/2-.06),Math.atan2(nd.x,nd.z)+step*.04,0);
   Object.assign(foe.pose,{lean:0,look:.4,aR:-2.6,aRz:.4+step*.08,aRf:-.1,aL:-2.6,aLz:-.4-step*.08,aLf:-.1,lR:-.15,lL:.1,twist:0});
   if(Math.random()<.5){const fp=foe.pos.clone().addScaledVector(nd,-(h*.85)).setY(.02);const fu=K.box(.32,.015,.12,0x4a3a24);fu.castShadow=false;fu.position.copy(fp);fu.rotation.y=yaw;K.add(fu,()=>true);if(Math.random()<.3)K.dust(fp,1,.15,0x7a6a48,.5)}
   return k<1})});
 return 6.2};
// Chimera Soldiers: the lion's pounce (a Laboratory 5 lion chimera, Fullmetal Alchemist). It drops to all fours,
// shoulders rolling, then launches in one huge bound and lands on the hero, bearing them flat on their back on the
// flagstones with its forepaws on their shoulders. It mauls - left, right, left - then grabs the collar in one fist,
// heaves the hero up overhead at full stretch and slams them down; the flagstones crack in a star. It stands over
// them, one foot on the chest, mane bristling, and roars down the tunnel.
FIN.chimera=(K,me,foe)=>{const T=K.T,f=fwd(K,me),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+8;foe.flags.fin=1;camZoom(K,.1,1.15,.8);
 const g0=A.clone().sub(M0).setY(0).normalize(),g=g0.clone().multiplyScalar(-1),gs=K.V(g.z,0,-g.x),yawG=Math.atan2(g.x,g.z);
 // down on all fours, haunches loading
 TJswing(K,me,[[0,{}],[.3,{crouch:.6,lean:.85,aR:-1.4,aRz:.25,aRf:-.2,aL:-1.4,aLz:-.25,aLf:-.2,look:.45,lL:-.6,lR:.3}],[.75,{crouch:.68,lean:.9,aR:-1.5,aL:-1.5,look:.5,lL:-.7,lR:.35}],
  [.85,{crouch:.0,lean:.6,aR:-2.6,aRz:.4,aRf:-.6,aL:-2.6,aLz:-.4,aLf:-.6,look:.3,lL:-.9,lR:.6},'snap'],[1.35,{crouch:.45,lean:.75,aR:-1.3,aRz:.3,aRf:-.3,aL:-1.3,aLz:-.3,aLf:-.3,look:-.3,lL:-.9,lR:-.6}]],{hold:1.4,rate:16});
 K.at(.35,()=>{for(let i=0;i<3;i++)K.dust(me.pos.clone().addScaledVector(g,-.3).setY(.05),2,.18,0x6a6058,.6)});
 // the bound: a high arc onto the hero; it lands astride them
 const P1=A.clone().addScaledVector(g,.75);// astride the torso (a lying body pivots at the feet, head along +g)
 K.at(.85,()=>{const p0=me.pos.clone();carry(K,me,0,.5,k=>{const p=p0.clone().lerp(P1,k);p.y=Math.sin(k*Math.PI)*2.1;return p})});
 // Edward doesn't just stand there: he claps, slaps both palms to the flagstones and alchemy throws up a stone wall
 // between them - the beast clears it in one bound and comes down on him anyway (the owner 12-11: Ed looked frozen)
 const ED=S3.ed,dM=A.distanceTo(M0),wallP=A.clone().addScaledVector(g0,-Math.min(1.7,dM*.5));
 TJswing(K,foe,[[0,{}],[.12,{aR:-1.3,aRz:-.45,aRf:-.9,aL:-1.3,aLz:.45,aLf:-.9,lean:.05,look:.05}],[.2,{aR:-1.25,aRz:-.6,aRf:-.8,aL:-1.25,aLz:.6,aLf:-.8},'snap'],
  [.36,{crouch:.5,lean:.7,aR:-.9,aRz:-.2,aRf:-.1,aL:-.9,aLz:.2,aLf:-.1,look:-.2,lL:-.5,lR:.4},'snap'],[.62,{crouch:.45,lean:.65,aR:-.95,aL:-.95,look:.1}],
  [.78,{crouch:.15,lean:-.1,look:.5,aR:-1.5,aRz:-.2,aRf:-1.0,aL:-1.5,aLz:.2,aLf:-1.0,lL:-.2,lR:.35}]],{hold:.5,rate:22});
 K.at(.2,()=>{if(ED&&ED.zap)ED.zap(K,K.hand(foe,'aR').lerp(K.hand(foe,'aL'),.5),.3,4);K.impact(.02,.6)});
 K.at(.38,()=>{K.impact(.06,1.2);const c=A.clone().addScaledVector(g0,-.35).setY(.03);if(ED&&ED.zap){ED.zap(K,c.clone().setY(.1),.5,6);ED.zap(K,wallP.clone().setY(.2),.8,8)}
  const W=ED&&ED.stoneBox?ED.stoneBox(K,1.9,1.25,.4,0x8a8078):null;if(W){W.rotation.y=Math.atan2(g0.x,g0.z);ED.rise(K,W,wallP.clone().setY(0),0,.22,600)}});
 brace(K,foe,.95,.12,{crouch:.25,lean:-.25,look:.4,aR:-1.9,aRz:-.4,aRf:-1.2,aL:-1.9,aLz:.4,aLf:-1.2,lL:-.3,lR:.3},.4);
 // borne down on the back, head toward the way it was driven
 const L=A.clone().addScaledVector(g,1.05);
 K.at(1.35,()=>{K.impact(.16,2.6);K.dust(A.clone().setY(.08),8,.32,0x6a6058);foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);foe.flags.sinkOK=0;foe.o.rotation.order='YXZ';const a=foe.pos.clone();
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.22));foe.pos.copy(a).lerp(A.clone().addScaledVector(g,.15),k).setY(.1);foe.o.position.copy(foe.pos);foe.o.rotation.set(-(Math.PI/2-.06)*k,yawG+Math.PI,0);
   Object.assign(foe.pose,{lean:0,look:.3,aR:-.4,aRz:.9,aRf:-.6,aL:-.4,aLz:-.9,aLf:-.6,lL:-.3,lR:.25,crouch:0});return e.t<.22})});
 // pinned, he fights: shoves up at the beast's chest with both arms, knees jerking, until the hammer blow
 K.at(1.6,()=>K.add(K.group(),(e)=>{if(e.t>1.84)return false;const q=e.t*7;Object.assign(foe.pose,{aR:-1.55+Math.sin(q)*.25,aRz:.35,aRf:-.5-Math.max(0,Math.sin(q))*.6,aL:-1.55+Math.sin(q+1.6)*.25,aLz:-.35,aLf:-.5-Math.max(0,Math.sin(q+1.6))*.6,lL:-.5-Math.max(0,Math.sin(q*1.3))*.6,lR:-.2-Math.max(0,Math.sin(q*1.3+2))*.6});return true}));
 // the maul: alternating swipes from above, the head jerking with each
 const sw=[[1.75,1],[2.05,-1],[2.35,1]];
 K.at(1.6,()=>TJswing(K,me,[[0,{crouch:.5,lean:.75,look:-.4}],...sw.map(([t,sd],i)=>[[t-1.6-.12,{crouch:.45,lean:.6,[sd>0?'aR':'aL']:-2.7,[sd>0?'aRz':'aLz']:sd*.5,[sd>0?'aRf':'aLf']:-.5}],[t-1.6+.04,{crouch:.55,lean:.85,[sd>0?'aR':'aL']:-.7,[sd>0?'aRz':'aLz']:-sd*.3,[sd>0?'aRf':'aLf']:-.1},'snap']]).flat()],{hold:.15,rate:28}));
 sw.forEach(([t,sd])=>K.at(t,()=>{const p=K.chest(foe);K.impact(.08,1.4);S3.tj.spray(K,p,0x8a1a2a,.8);foe.pose.look=.3+sd*.35;for(let k=0;k<3;k++){const sl=K.box(.02,.02,.55,0xf0e0d0);sl.castShadow=false;sl.material=K.BM(0xf0e0d0,.8);sl.position.copy(p).add(K.V(0,.05,0)).addScaledVector(gs,(k-1)*.08);sl.lookAt(sl.position.clone().add(g.clone().multiplyScalar(sd)).add(K.V(0,-.2,0)));K.add(sl,(e)=>{sl.material.opacity=.8*(1-e.t/.25);return e.t<.25})}}));
 // the double hammer: it rears up on its hind legs, both fists high, and brings them down together on the hero's chest -
 // the flagstones under the body crack in a star
 const S=A.clone().addScaledVector(g,.15);
 K.at(2.6,()=>TJswing(K,me,[[0,{crouch:.5,lean:.7}],[.45,{crouch:.05,lean:-.3,aR:-2.9,aRz:.15,aRf:-.4,aL:-2.9,aLz:-.15,aLf:-.4,look:.5,lL:-.2,lR:.2}],[.7,{crouch:.08,lean:-.32,aR:-2.95,aL:-2.95,look:.55}],
  [.86,{crouch:.6,lean:.95,aR:-1.2,aRz:.1,aRf:-.1,aL:-1.2,aLz:-.1,aLf:-.1,look:-.5},'snap'],[1.4,{crouch:.5,lean:.7,aR:-1.0,aL:-1.0,look:-.3}]],{hold:1.45,rate:20}));
 K.at(3.46,()=>{const c=S.clone().addScaledVector(g,h*.45);K.impact(.2,3.2);cracks(K,c,9,1.8,0x2a2420);K.dust(c.clone().setY(.08),12,.35,0x6a6058,1.2);chunks(K,c.clone().setY(.1),6,[0x625850,0x58504a,0x6a6058],2.2,.12);S3.tj.spray(K,K.chest(foe),0x8a1a2a,.9);
  K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:-.15*Math.max(0,1-e.t*4),look:.35,aR:-.5,aRz:1.0,aRf:-.3,aL:-.6,aLz:-1.0,aLf:-.4,lL:-.25,lR:.3,crouch:0});return e.t<6})});
 // the foot on the chest and the roar down the tunnel
 K.at(4.1,()=>{const p0=me.pos.clone(),q=S.clone().addScaledVector(g,h*.45).addScaledVector(gs,.55);carry(K,me,0,.3,k=>p0.clone().lerp(q,ease(k)))});
 K.at(4.4,()=>{TJswing(K,me,[[0,{crouch:.1,lean:-.1}],[.25,{lR:-.9,crouch:.1,lean:-.35,look:.65,aR:-1.4,aRz:.9,aRf:-.6,aL:-1.4,aLz:-.9,aLf:-.6}],[1.6,{lR:-.9,crouch:.1,lean:-.38,look:.68,aR:-1.45,aRz:.95,aL:-1.45,aLz:-.95}]],{hold:1.8,rate:14});
  K.at(.3,()=>{K.impact(.06,1.6);for(let i=0;i<4;i++)K.at(i*.16,()=>K.ring(K.head(me).add(K.V(0,.1,0)),0xd8c8a0,.4+i*.3,.22,.6))})});
 return 6.4};
// Lust: Ultimate Lance (the first homunculus, Fullmetal Alchemist). She does not hurry:
// a moment's smile, her right hand lifting with the fingers together. Then the nails shoot out - five black blades, each tipped white -
// and run the hero through at five points, chest and belly, and keep going, lifting them off their feet; she raises
// her hand and the body rises with it, skewered, legs hanging. A flick of the wrist and the blades withdraw at once;
// the hero drops to the stones and does not move. She looks at her fingertips, then down at them.
FIN.lust=(K,me,foe)=>{const T=K.T,f=fwd(K,me),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.12,.8);
 const g=A.clone().sub(M0).setY(0).normalize(),gs=K.V(g.z,0,-g.x),W=M0.clone().addScaledVector(g,1.1);
 // a hand on her hip, the right hand comes up level and slow
 TJswing(K,me,[[0,{}],[1.1,{lL:0,lR:0,aR:-1.45,aRz:-.05,aRf:-.05,look:.05,lean:-.05,aL:.1,aLz:-.2}],[1.35,{aR:-1.5,aRz:-.05,aRf:0,lean:-.05}],[1.5,{aR:-1.5,aRz:0,aRf:0,lean:.05},'snap'],
  [2.3,{aR:-2.1,aRz:0,aRf:0,lean:-.12,look:.25}],[3.0,{aR:-2.15,aRz:0,lean:-.12,look:.25}],[3.15,{aR:-1.2,aRz:.6,aRf:-.3,lean:.05,look:0},'snap'],[3.9,{aR:-1.7,aRz:-.3,aRf:-1.9,look:-.15,lean:0}],[4.8,{aR:.05,aRz:.1,aRf:0,look:-.3}]],{hold:5,rate:16});
 // five nails: from the fingertips to five points on the body, overshooting a metre past it
 const pts=[[.12,.72],[-.1,.66],[.02,.58],[.14,.5],[-.08,.44]];let len=0,LN=0,out=0;const blades=[];
 for(let i=0;i<5;i++){const m=K.box(.045,.045,1,0x141018);m.castShadow=false;const tip=K.box(.05,.05,.2,0xf4f0f4);tip.castShadow=false;m.visible=tip.visible=false;blades.push([m,tip])}
 const place=()=>{const h0=K.hand(me,'aR',.02);blades.forEach(([m,tip],i)=>{const tgt=K.chest(foe).clone().setY(foe.pos.y+h*pts[i][1]).addScaledVector(gs,pts[i][0]);const d=tgt.clone().sub(h0);const full=d.length()+1.0;d.normalize();const L=Math.max(.01,full*len);
   const o=h0.clone().add(K.V(0,(i-2)*.012,0)).addScaledVector(gs,(i-2)*.018);m.position.copy(o).addScaledVector(d,L/2);m.scale.z=L;m.lookAt(o.clone().addScaledVector(d,L));tip.position.copy(o).addScaledVector(d,Math.max(.01,L-.09));tip.lookAt(o.clone().addScaledVector(d,L))})};
 K.at(1.5,()=>{blades.forEach(([m,tip])=>{m.visible=tip.visible=true;K.add(m,()=>{place();return !out});K.add(tip,()=>!out)});K.add(K.group(),(e)=>{len=easeOut(clamp01(e.t/.12));return e.t<.12})});
 // run through: the hero jolts, blood at each point, then is carried up on the blades
 brace(K,foe,1.4,.08,{lean:-.1,look:-.2,aR:-.6,aRz:.4,aL:-.6,aLz:-.4,crouch:.05},.1);
 K.at(1.6,()=>{K.impact(.14,2.4);foe.flags.gone=1;foe.flags.hold=K.now()+30;blades.forEach((b,i)=>K.at(i*.02,()=>S3.tj.spray(K,K.chest(foe).clone().setY(foe.pos.y+h*pts[i][1]),0x8a1a2a,.8)));
  const a=foe.pos.clone();K.add(K.group(),(e)=>{if(e.t>1.55)return false;const k=clamp01((e.t-.3)/.7);foe.pos.copy(a).setY(ease(k)*.75);foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);
   Object.assign(foe.pose,{lean:.35,crouch:.05,look:-.45,aR:-.3+Math.sin(e.t*3)*.05,aRz:.35,aRf:-.2,aL:-.3,aLz:-.35,aLf:-.2,lL:.15*Math.sin(e.t*4),lR:-.1});return true})});
 // the flick: blades gone in an instant, the body drops and folds onto the stones
 K.at(3.15,()=>{out=1;K.impact(.08,1.4);for(let i=0;i<5;i++)S3.tj.spray(K,K.chest(foe),0x8a1a2a,.7)});
 K.at(3.2,()=>{const a=foe.pos.clone();let vy=0;K.add(K.group(),(e,dt)=>{dt=dt||.016;vy-=9.8*dt;foe.pos.y=Math.max(0,foe.pos.y+vy*dt);foe.o.position.copy(foe.pos);Object.assign(foe.pose,{crouch:Math.min(.6,e.t*2),lean:.5,look:-.5,aR:-.2,aL:-.2,lL:-.9*Math.min(1,e.t*3),lR:.4});return foe.pos.y>0||e.t<.1});
  K.dust(a.clone().setY(.05),6,.25,0x6a6058,.8)});
 kneelFall(K,foe,3.55,g.clone(),{kneel:.25,wait:.2,fall:.5,keep:.7,dcol:0x5a5048,pose:{crouch:.6,lean:.6,look:-.55,aR:-.1,aRz:.2,aL:-.1,aLz:-.2,lL:-1.0,lR:.45}});
 // once he is over, the legs straighten out along the stones so the body lies flat on the ground instead of being
 // propped up on folded knees (the owner 12-11: Ed floated after Lust's finish)
 K.at(4.75,()=>{const p0={...foe.pose};K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.35));Object.assign(foe.pose,{crouch:lerp(p0.crouch||0,0,k),lean:lerp(p0.lean||0,.05,k),lL:lerp(p0.lL||0,-.15,k),lR:lerp(p0.lR||0,.1,k),aR:lerp(p0.aR||0,0,k),aL:lerp(p0.aL||0,0,k),aRz:lerp(p0.aRz||0,.15,k),aLz:lerp(p0.aLz||0,-.15,k)});return true})});
 return 5.6};
// Mystic Beast: Lion Slash - Meteor Shower (the Beast King of the House of Evolution, One-Punch Man). It drops into a
// crouch, mane flaring, and roars; then both arms become a blur, raking down from every angle so fast the strokes pile
// up as a storm of white claw trails round the hero, the street torn into furrows under it. The last stroke is both
// paws at once, overhead and down: four deep gouges rip across the road and the hero is smashed flat between them.
// It straightens and roars over the body, mane standing out.
FIN.mbeast=(K,me,foe)=>{const T=K.T,f=fwd(K,me),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.3,.8,.7);
 const g=A.clone().sub(M0).setY(0).normalize(),gs=K.V(g.z,0,-g.x),R=(me.h||4.4)*.33,S=A.clone().addScaledVector(g,-R*1.75);
 // in to striking range, low, then the roar
 K.at(.05,()=>{const p0=me.pos.clone();carry(K,me,0,.45,k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*2))*.12;return p})});
 const keys=[[0,{}],[.45,{crouch:.35,lean:.35,mane:.35,jaw:.9,look:.25,aR:-.6,aRz:.6,aL:-.6,aLz:-.6}],[.85,{crouch:.38,lean:.38,mane:.4,jaw:.95,look:.3}],[1.0,{jaw:.2,mane:.2}]];
 // the meteor shower: sixteen strokes, alternating arms, each from a new angle
 const N=16,t0=1.0,dt=.085;for(let i=0;i<N;i++){const t=t0+i*dt,R1=i%2===0,up=(i*37%7)/7;keys.push([t,{crouch:.3,lean:.45,[R1?'aR':'aL']:-2.4+up*.6,[R1?'aRz':'aLz']:(R1?1:-1)*(.2+up*.6),[R1?'aRf':'aLf']:-.3}]);keys.push([t+dt*.6,{[R1?'aR':'aL']:-.5,[R1?'aRz':'aLz']:(R1?-1:1)*.4,[R1?'aRf':'aLf']:-.1},'snap'])}
 const tE=t0+N*dt;keys.push([tE+.15,{crouch:.1,lean:-.2,aR:-2.9,aRz:.2,aRf:-.3,aL:-2.9,aLz:-.2,aLf:-.3,jaw:.6,mane:.3,look:.3}],[tE+.38,{crouch:.5,lean:.55,aR:-.8,aRz:.15,aRf:-.1,aL:-.8,aLz:-.15,aLf:-.1,jaw:.3,look:-.4},'snap'],
  [tE+1.1,{crouch:.45,lean:.6,aR:-.7,aL:-.7}],[tE+1.5,{crouch:.05,lean:-.25,aR:-1.2,aRz:.9,aRf:-.5,aL:-1.2,aLz:-.9,aLf:-.5,jaw:1,mane:.45,look:.55}],[tE+2.8,{crouch:.05,lean:-.25,aR:-1.25,aRz:.95,aL:-1.25,aLz:-.95,jaw:.95,mane:.45,look:.55}],[tE+3.2,{jaw:0,mane:0}]);
 TJswing(K,me,keys,{hold:tE+3.3,rate:40});
 K.at(.5,()=>{K.impact(.06,1.8);for(let i=0;i<3;i++)K.at(i*.15,()=>K.ring(K.head(me),0xe8dcc0,.6+i*.35,.3,.6))});
 brace(K,foe,.6,.2,{crouch:.2,lean:-.1,aR:-1.6,aRz:-.4,aRf:-1.3,aL:-1.5,aLz:.4,aLf:-1.3,look:.25,lL:-.3,lR:.3},2.0);
 // each stroke: a white claw trail (three parallel arcs) through the hero, blood, a furrow torn in the road
 const C=()=>K.chest(foe);
 for(let i=0;i<N;i++)K.at(t0+i*dt+dt*.5,()=>{const c=C(),a=(i*2.399)%6.283,tilt=.6+((i*53)%10)/10;
  for(let k=0;k<3;k++){const arc=new T.Mesh(new T.TorusGeometry(1.05,.03,3,20,Math.PI*.7),K.BM(0xfff6e0,.95));arc.material.userData.own=true;arc.castShadow=false;arc.position.copy(c).addScaledVector(g,-.1);arc.lookAt(arc.position.clone().addScaledVector(g,1));arc.rotateZ(a);arc.rotateX(tilt*.3);arc.scale.setScalar(1+k*.12);
   K.add(arc,(e)=>{arc.material.opacity=.95*(1-e.t/.3);arc.rotateZ(.06);return e.t<.3})}
  K.impact(.04,1.1);if(i%2===0)S3.tj.spray(K,c,0x8a1a2a,.7);foe.pose.twist=(i%2?.3:-.3);foe.pose.lean=-.1-(i%3)*.05;
  if(i%3===0){const gp=A.clone().addScaledVector(gs,(Math.random()-.5)*1.6).addScaledVector(g,.2+Math.random()*1.0),ga=Math.atan2(g.x,g.z)+(Math.random()-.5)*.9;for(let k=0;k<3;k++){const fu=K.box(.07,.02,1.1+Math.random()*.4,0x2a2626);fu.castShadow=false;fu.position.copy(gp).addScaledVector(K.V(Math.cos(ga),0,-Math.sin(ga)),(k-1)*.14).setY(.012);fu.rotation.y=ga;K.add(fu,()=>true)}K.dust(gp.clone().setY(.05),2,.2,0x8a8478,.6)}});
 // the double stroke: four gouges and the hero smashed flat
 K.at(tE+.38,()=>{K.impact(.2,3.4);const ga=Math.atan2(g.x,g.z);for(let k=0;k<4;k++){const fu=K.box(.12,.03,3.2,0x1e1a1a);fu.castShadow=false;fu.position.copy(A).addScaledVector(gs,(k-1.5)*.32).addScaledVector(g,.4).setY(.016);fu.rotation.y=ga;fu.scale.z=.01;K.add(fu,(e)=>{fu.scale.z=Math.max(.01,easeOut(clamp01(e.t/.12)));return true})}
  chunks(K,A.clone().setY(.1),10,[0x6a6a6e,0x5a5a5e,0x7a7a7e],3,.14);K.dust(A.clone().setY(.08),12,.35,0x8a8478,1.2);S3.tj.spray(K,C(),0x8a1a2a,1)});
 K.at(tE+.4,()=>topple(K,foe,0,g.clone(),.28,{ang:Math.PI/2-.08,sink:-.15,dust:8,dcol:0x8a8478,shake:.1,amp:1.4}));
 K.at(tE+1.5,()=>{K.impact(.06,1.8);for(let i=0;i<4;i++)K.at(i*.18,()=>K.ring(K.head(me),0xe8dcc0,.6+i*.4,.3,.6))});
 return tE+3.4};
// Psykos: Psychokinetic Vice (Monster Association HQ, One-Punch Man). She lifts off the floor, hands spread, glasses
// catching the light; the slabs of Z-City's road that fell into the caverns tear loose from the rock floor, rebar and all,
// and rise round the hero. Two swing upright and clap shut on either side of the hero like a vice, the third slams down on
// top; she closes her fist and the concrete grinds to rubble that pours down round the body. She settles and pushes her
// glasses up.
FIN.psykos=(K,me,foe)=>{const T=K.T,f=fwd(K,me),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.25,.9,.7);
 const g=A.clone().sub(M0).setY(0).normalize(),sd=K.V(g.z,0,-g.x);const w=ST().world,sl=[];if(w)w.traverse(o=>{if(o.userData&&o.userData.tag==='slab')sl.push(o)});
 // she rises 40 cm, both hands out, then stays hovering, the hands steering the slabs
 K.at(.05,()=>{const p0=me.pos.clone();carry(K,me,0,.6,k=>p0.clone().setY(ease(k)*.4))});
 TJswing(K,me,[[0,{}],[.5,{aR:-1.25,aRz:1.0,aRf:-.3,aL:-1.25,aLz:-1.0,aLf:-.3,look:-.15,lean:-.08}],[1.5,{aR:-1.6,aRz:.6,aRf:-.2,aL:-1.6,aLz:-.6,aLf:-.2,look:0,lean:.05}],
  [1.9,{aR:-1.5,aRz:-.2,aRf:-.1,aL:-1.5,aLz:.2,aLf:-.1,lean:.12},'snap'],[2.25,{aR:-2.4,aRz:.1,aRf:-.2,aL:-1.3,aLz:.2,lean:.05}],[2.45,{aR:-1.3,aRz:.1,aRf:-.2,lean:.12},'snap'],
  [2.9,{aR:-1.6,aRz:.1,aRf:-1.6,aL:-.8,aLz:.3,lean:.05}],[3.2,{aR:-1.4,aRz:.1,aRf:-2.0,lean:.1},'snap'],[4.2,{aR:-1.1,aRz:-.75,aRf:-2.3,aL:-.25,aLz:.6,aLf:-1.2,look:-.1,twist:.15}]],{hold:5.2,rate:22});
 K.lamp(0x9a5ae8,(e)=>e.t<3.6&&[K.chest(me),.35],.4);
 brace(K,foe,1.1,.25,{crouch:.15,lean:-.12,aR:-1.2,aRz:.5,aRf:-.6,aL:-1.2,aLz:-.5,aLf:-.6,look:.3},1.0);
 // each slab: torn loose, rises, tumbles slowly overhead, then flies to its place in the vice
 const upQ=(X,Y)=>{const Z=K.V().crossVectors(X,Y);return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z))};
 const gap=.42,dest=[{p:A.clone().addScaledVector(sd,gap+.2).setY(1.0),q:upQ(g.clone(),sd.clone())},{p:A.clone().addScaledVector(sd,-gap-.2).setY(1.0),q:upQ(g.clone(),sd.clone().negate())},{p:A.clone().setY(h+.45),q:upQ(sd.clone(),K.V(0,1,0))}];
 const hov=[A.clone().addScaledVector(sd,3.2).addScaledVector(g,-.6).setY(3.4),A.clone().addScaledVector(sd,-3.2).addScaledVector(g,-.6).setY(3.4),A.clone().addScaledVector(g,.8).setY(4.6)];
 const tClap=[1.9,1.9,2.45];
 sl.slice(0,3).forEach((o,i)=>{const p0=o.position.clone(),q0=o.quaternion.clone(),spin=new T.Quaternion();const t0=.35+i*.12,tH=1.2+i*.1,tC=tClap[i];
  K.at(t0,()=>{K.dust(p0.clone().setY(.05),8,.45,0x4a4650,1.3);pebbles(K,p0.clone().setY(.2),10,[0x6a6866,0x3a3642],K.V(0,1,0),2.2);K.impact(.05,1.4);
   const base=K.box(3,.03,2,0x141218);base.castShadow=false;base.position.copy(p0).setY(.02);base.rotation.copy(o.rotation);K.add(base,()=>true);
   K.add(K.group(),(e)=>{const t=e.t+t0;let P,Q;
    if(t<tH){const k=ease(clamp01((t-t0)/(tH-t0))),ku=easeOut(clamp01(k*2.2)),kh=ease(clamp01((k-.3)/.7));P=p0.clone().lerp(hov[i],kh);P.y=lerp(p0.y,hov[i].y+.4,ku)-.4*kh;spin.setFromAxisAngle(K.V(1,0,0),k*.6*(i%2?1:-1));Q=q0.clone().multiply(spin)}
    else if(t<tC-.22){P=hov[i].clone().add(K.V(0,Math.sin(t*3+i)*.08,0));spin.setFromAxisAngle(K.V(1,0,0),.6*(i%2?1:-1)+Math.sin(t*2)*.05);Q=q0.clone().multiply(spin)}
    else{const k=clamp01((t-(tC-.22))/.22),kk=k*k;spin.setFromAxisAngle(K.V(1,0,0),.6*(i%2?1:-1));P=hov[i].clone().lerp(dest[i].p,kk);Q=q0.clone().multiply(spin).slerp(dest[i].q,ease(k))}
    o.position.copy(P);o.quaternion.copy(Q);o.updateMatrix();o.updateMatrixWorld(true);return t<tC&&!o.userData.gone})});
  K.at(tC,()=>{o.position.copy(dest[i].p);o.quaternion.copy(dest[i].q);o.updateMatrix();o.updateMatrixWorld(true);K.impact(i===2?.16:.12,i===2?2.8:2.2);K.dust(A.clone().setY(.1),8,.35,0x6a6866,1.1);pebbles(K,dest[i].p,10,[0x6a6866,0x8a8884],i===2?K.V(0,-1,0):sd.clone().multiplyScalar(i?1:-1),2)})});
 // the vice closes on the hero
 K.at(1.92,()=>{K.pose(foe,{crouch:.35,lean:.1,aR:-.2,aRz:-.15,aRf:-1.4,aL:-.2,aLz:.15,aLf:-1.4,look:.15},.08)});
 K.at(2.47,()=>{K.pose(foe,{crouch:.55,lean:.25,look:-.35},.1)});
 // the fist closes: the concrete grinds to rubble that pours down round the body
 K.at(3.2,()=>{K.impact(.12,2.4);sl.slice(0,3).forEach((o,i)=>{o.userData.gone=1;o.visible=false;o.updateMatrixWorld(true);const c=dest[i].p.clone();chunks(K,c,i===2?14:10,[0x6a6866,0x5a5856,0x7a7874],2.2,.2);pebbles(K,c,10,[0x6a6866,0x6a3a2a],K.V(0,-1,0),1.5);
  for(let k=0;k<3;k++){const rb=K.box(.05,.05,.8,0x6a3a2a);const v=K.V((Math.random()-.5)*2,1+Math.random(),(Math.random()-.5)*2);rb.position.copy(c);debris(K,rb,v,K.V(Math.random()*6,Math.random()*6,Math.random()*6),{half:.03})}});
  K.dust(A.clone().setY(.1),16,.5,0x6a6866,1.6);haze(K,A.clone().setY(.4),0x6a6672,8,3,1.6)});
 kneelFall(K,foe,3.3,g.clone(),{kneel:.45});
 K.at(3.7,()=>{const p0=me.pos.clone();carry(K,me,0,.5,k=>p0.clone().setY(.4*(1-ease(k))))});
 return 5.4};
// Zombie Devil: Dead Hands, Hurled (Chainsaw Man ep. 1-2). Grey dead hands punch up out of the asphalt round the hero
// and lock onto their ankles; the devil lumbers in, bends and closes its huge hand round the hero's body, tears them out
// of the hands' grip and lifts them to its face, jaw sagging open, squeezing; then it wheels and hurls them across the
// street into the lit vending machine: the glass front caves in, the cans spill out and roll, the machine rocks back on
// its feet and its light dies; the hero slides down the front and pitches forward onto the road.
FIN.zombiedevil=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+9;camZoom(K,.1,1.45,1.0,.72);
 const g=A.clone().sub(M0).setY(0).normalize(),sd=K.V(g.z,0,-g.x);const vm=sceneTag('vend');
 // the dead hands: up out of the road round the hero's feet, closing on the ankles
 const hands=[];for(let i=0;i<4;i++){const a=i/4*6.28+.4,p=A.clone().add(K.V(Math.cos(a)*.32,0,Math.sin(a)*.32));const hd=K.group();const sk=[0x9aa890,0x8a9a84,0xa8a898][i%3];hd.add(K.box(.09,.5,.09,sk,0,.25,0),K.box(.13,.12,.06,sk,0,.55,0));for(let k=0;k<4;k++){const fi=K.box(.025,.11,.025,sk,-.045+k*.03,.64,.02);fi.rotation.x=.5;hd.add(fi)}
  hd.scale.setScalar(1.35);hd.position.copy(p).setY(-.75);hd.lookAt(A.clone().setY(-.75));hd.rotateX(-.35);hd.traverse(m=>{if(m.isMesh)m.castShadow=false});hands.push(hd);
  K.at(.15+i*.07,()=>{K.dust(p,3,.22,0x2a2a2e,.5);pebbles(K,p.clone().setY(.05),5,[0x484c54,0x3c4048],K.V(0,1,0),1.6);
   const crk=K.box(.42,.012,.42,0x141418);crk.castShadow=false;crk.position.copy(p).setY(.018);crk.rotation.y=a;K.add(crk,()=>true);
   K.add(hd,(e)=>{const k=e.t<.25?easeOut(e.t/.25):1;const out=hd.userData.out||0;hd.position.y=-.75+.62*k-.7*ease(clamp01(out));if(hd.userData.out!=null)hd.userData.out+=.03;return !(hd.userData.out>1.2)})})}
 brace(K,foe,.35,.2,{crouch:.18,lean:.2,look:-.5,aR:-.5,aRz:.4,aRf:-.4,aL:-.5,aLz:-.4,aLf:-.4,lL:-.15,lR:.15},2.0);
 // the devil lumbers in to arm's reach (heavy steps, the body rolling)
 const S=A.clone().addScaledVector(g,-2.05);K.at(.3,()=>{const p0=me.pos.clone();carry(K,me,0,.9,k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*3))*.06;return p},{tick:k=>{me.pose.twist=Math.sin(k*Math.PI*3)*.12}})});
 TJswing(K,me,[[0,{}],[.4,{lean:.15,aR:-.4,aRz:.2,jaw:.3}],[1.2,{crouch:.3,lean:.55,aR:-1.05,aRz:.05,aRf:-.35,aL:-.5,aLz:-.3,look:.35,jaw:.5}],[1.45,{crouch:.32,lean:.6,aR:-1.0,aRz:.0,aRf:-.7,look:.4,jaw:.4}],
  [2.0,{crouch:.08,lean:.12,aR:-1.35,aRz:.1,aRf:-.55,look:.05,jaw:.85}],[2.55,{crouch:.08,lean:.12,aR:-1.4,aRz:.05,aRf:-.7,look:.05,jaw:.9}],
  [2.85,{crouch:.15,lean:-.1,twist:.6,aR:-2.6,aRz:.6,aRf:-.4,aL:-.8,aLz:-.5,jaw:.4}],[3.12,{crouch:.2,lean:.35,twist:-.45,aR:-.9,aRz:-.5,aRf:-.1,aL:-.3,aLz:-.3,jaw:.6},'snap'],[3.8,{crouch:.1,lean:.15,twist:-.2,aR:-.5,aRz:-.1,aRf:-.2}],[4.6,{}]],{hold:5.6,rate:16});
 // the hand closes on the body: the hero is torn out of the dead hands' grip and lifted to the devil's face
 let held=false;const grip=()=>K.hand(me,'aR',.12).add(K.V(0,-h*.55,0));
 K.at(1.45,()=>{held=true;K.impact(.06,1.6);hands.forEach(hd=>hd.userData.out=0);K.dust(A.clone().setY(.05),6,.3,0x2a2a2e,.9);const p0=foe.pos.clone();
  K.add(K.group(),(e)=>{if(!held)return false;const k=clamp01(e.t/.18),q=grip();const p=p0.clone().lerp(q,ease(k));foe.pos.copy(p);foe.o.position.copy(p);foe.vel.set(0,0,0);const d=M0.clone().sub(foe.pos).setY(0);foe.o.rotation.y=Math.atan2(d.x,d.z);return true});
  K.pose(foe,{crouch:0,lean:-.1,aR:-.3,aRz:.9,aRf:-.6,aL:-.3,aLz:-.9,aLf:-.6,lL:-.2,lR:.25,look:.3},.12)});
 for(let i=0;i<5;i++)K.at(2.05+i*.1,()=>{if(!held)return;K.impact(.03,1.1);foe.pose.twist=(i%2?.25:-.25);if(i%2===0)S3.tj.spray(K,K.chest(foe),0x8a1020,.5)});
 // the throw: across the street into the vending machine's lit front
 const V0=vm?vm.position.clone():A.clone().addScaledVector(sd,-5),fr=vm?K.V(1,0,0).applyQuaternion(vm.quaternion).setY(0).normalize():sd.clone();const vf=K.V(0,0,1).applyQuaternion(vm?vm.quaternion:new T.Quaternion()).setY(0).normalize();
 const hit=V0.clone().addScaledVector(vf,.42+.28).setY(1.0);
 K.at(3.05,()=>{held=false;const p0=foe.pos.clone();const mid=p0.clone().lerp(hit,.5);mid.y=Math.max(p0.y,hit.y)+1.2;
  toss(K,foe,0,.42,()=>[p0,mid,hit],{tick:(k)=>{foe.o.rotation.x=-k*1.2;foe.o.rotation.y=Math.atan2(vf.x,vf.z)}});
  K.pose(foe,{aR:-2.2,aRz:.5,aL:-2.0,aLz:-.5,lL:-.6,lR:.3,look:-.3},.12)});
 K.at(3.47,()=>{K.impact(.14,2.4);foe.o.rotation.set(0,Math.atan2(vf.x,vf.z),0);K.pose(foe,{crouch:.1,lean:-.3,aR:-.6,aRz:.9,aL:-.6,aLz:-.9,look:-.4},.06);
  if(vm){let pane=null;const cans=[];vm.traverse(o=>{if(o.userData.tag==='vendPane')pane=o;if(o.userData.tag==='vendCan')cans.push(o)});
   if(pane){pane.visible=false;const c=pane.getWorldPosition(K.V());for(let i=0;i<14;i++){const sh=K.box(.04+Math.random()*.08,.06+Math.random()*.1,.01,0xd8ecff);sh.castShadow=false;sh.position.copy(c).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.6));debris(K,sh,vf.clone().multiplyScalar(1+Math.random()*1.5).add(K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2)),K.V(Math.random()*12,Math.random()*12,Math.random()*12),{half:.01,dust:false})}
    const dark=K.box(.78,.98,.02,0x101418);dark.castShadow=false;dark.position.copy(V0).addScaledVector(vf,.415).setY(1.15);dark.rotation.y=vm.rotation.y;K.add(dark,()=>true);
    for(let i=0;i<9;i++){const cr=K.box(.3+Math.random()*.25,.012,.006,0x9ab0c8);cr.castShadow=false;cr.position.copy(V0).addScaledVector(vf,.43).setY(1.15+(Math.random()-.5)*.8).addScaledVector(fr.clone().cross(K.V(0,1,0)),0);cr.rotation.y=vm.rotation.y;cr.rotateZ(Math.random()*3.14);K.add(cr,()=>true)}}
   cans.forEach(c=>{const wp=c.getWorldPosition(K.V());c.visible=false;const m=K.box(.07,.13,.07,c.material.color.getHex());m.position.copy(wp).addScaledVector(vf,.05);debris(K,m,vf.clone().multiplyScalar(1.2+Math.random()*1.6).add(K.V((Math.random()-.5)*1.2,.6+Math.random(),(Math.random()-.5)*1.2)),K.V(Math.random()*10,Math.random()*4,Math.random()*10),{half:.035,dust:false})});
   for(let i=0;i<10;i++){const m=K.box(.07,.13,.07,[0xd83a3a,0xe8b030,0x3ac85a,0xe8e8e8][i%4]);m.position.copy(V0).addScaledVector(vf,.3).setY(.25);debris(K,m,vf.clone().multiplyScalar(1+Math.random()*2.2).add(K.V((Math.random()-.5)*1.5,.4+Math.random()*.8,(Math.random()-.5)*1.5)),K.V(Math.random()*10,Math.random()*4,Math.random()*10),{half:.035,dust:false})}
   // the machine rocks back on its feet and settles
   const r0=vm.rotation.clone(),ax=vf.clone().cross(K.V(0,1,0)).normalize(),q0=vm.quaternion.clone();K.add(K.group(),(e)=>{const a=-.12*Math.exp(-e.t*3.2)*Math.cos(e.t*9);vm.quaternion.copy(new T.Quaternion().setFromAxisAngle(ax,a).multiply(q0));vm.updateMatrix();vm.updateMatrixWorld(true);return e.t<1.6});
   const pool=sceneTag('vendPool');if(pool)K.add(K.group(),(e)=>{pool.material.opacity=.25*(1-clamp01(e.t/.8));return e.t<.8})}
  K.dust(hit.clone().setY(.1),8,.35,0x5a5c64,1.1)});
 // he slides down the front and pitches forward onto the road
 K.at(3.55,()=>{const p0=foe.pos.clone(),p1=p0.clone().setY(0).addScaledVector(vf,.12);carry(K,foe,0,.35,k=>p0.clone().lerp(p1,k*k))});
 kneelFall(K,foe,3.95,vf.clone(),{kneel:.4});
 return 6.0};
// Hollow: the sand trap (Hueco Mundo, Bleach). The Hollow digs in with all six legs and sinks into the white sand,
// a ridge of sand rolling along where it moves underneath. The sand under the hero starts to turn: a funnel opens,
// rings of sand sliding down to its heart, and the hero sinks to the knees, then the waist, clawing at the slope. The
// bone mask bursts up out of the middle with its jaws open, the claws close round the hero, the jaws snap shut and the
// Hollow drags its prey under; the funnel fills back in. It heaves itself up out of the sand alone, sand pouring off
// its shell, and lifts its mask to the black sky.
FIN.hollow=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0);me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.sinkOK=1;foe.flags.hold=K.now()+9;camZoom(K,.1,1.3,.9,.7);
 const g=A.clone().sub(M0).setY(0).normalize(),SAND=[0xd0ccc0,0xbcb8ac,0xe0dcd2];const sc=me.o.scale.y||1;
 // sink: drops the whole model under the sand (the fighter itself stays on its spot)
 const wrap=new T.Group();me.o.children.slice().forEach(c=>wrap.add(c));me.o.add(wrap);const sink=dy=>{wrap.position.y=dy/sc};
 const hs=me.h||2.6;
 TJswing(K,me,[[0,{}],[.3,{crouch:.3,lean:.3,aR:-.3,aRf:-.4,aL:-.3,aLf:-.4,jaw:.2}],[1.0,{crouch:.3,lean:.3}],[2.15,{jaw:1.0,aR:-2.0,aRz:.6,aRf:-.6,aL:-2.0,aLz:-.6,aLf:-.6,lean:-.3}],[2.42,{jaw:0,aR:-.9,aRz:-.4,aRf:-1.3,aL:-.9,aLz:.4,aLf:-1.3,lean:.2},'snap'],
  [3.6,{jaw:0,lean:.1}],[4.5,{jaw:.6,lean:-.45,look:-.4,aR:-1.4,aRz:.5,aL:-1.4,aLz:-.5}],[5.4,{jaw:.5,lean:-.4,look:-.4,aR:-1.4,aRz:.5,aL:-1.4,aLz:-.5}]],{hold:5.8,rate:18});
 // it digs in: sand sprays off its legs as it sinks out of sight
 K.add(K.group(),(e)=>{const t=e.t;if(t<.3)return true;const k=ease(clamp01((t-.3)/.7));sink(-k*(hs+.4));if(Math.random()<.5&&t<1.0){const p=me.pos.clone().add(K.V((Math.random()-.5)*2.4,.05,(Math.random()-.5)*2));pebbles(K,p,2,SAND,K.V(0,1,0),2.2)}return t<1.0});
 K.at(.35,()=>{K.dust(M0.clone().setY(.05),14,.5,0xd8d4c8,1.8);K.impact(.05,1.2)});
 // under the sand it moves to the hero: a ridge of sand runs along the path
 const S=A.clone().addScaledVector(g,-.95);K.at(1.05,()=>{const p0=me.pos.clone();carry(K,me,0,.7,k=>p0.clone().lerp(S,ease(k)).setY(0),{tick:k=>{if(Math.random()<.6){const q=M0.clone().lerp(S,ease(k));const m=K.box(.5+Math.random()*.3,.14,.5,SAND[Math.floor(Math.random()*3)]);m.position.copy(q).add(K.V((Math.random()-.5)*.4,.05,(Math.random()-.5)*.4));m.castShadow=false;m.rotation.y=Math.random()*3;
   K.add(m,(e)=>{m.position.y=.05-.12*clamp01((e.t-1)/1.5);return e.t<2.6})}}})});
 // the funnel: rings of sand turning and sliding in toward the middle, darker toward its heart
 const fun=K.group();fun.position.copy(A).setY(.012);const rings=[];for(let i=0;i<7;i++){const r=.35+i*.32;const m=new T.Mesh(new T.RingGeometry(r-.14,r,24,1),K.BM([0x8a8678,0x9e9a8c,0xb0ac9e,0xbcb8ac,0xc6c2b6,0xccc8bc,0xd0ccc0][i],1));m.material.userData.own=true;m.rotation.x=-Math.PI/2;m.position.y=i*.002;m.castShadow=false;fun.add(m);rings.push(m)}
 const rim=[];for(let i=0;i<18;i++){const a=i/18*6.28,m=K.box(.45,.14,.3,SAND[i%3]);m.position.set(Math.cos(a)*2.45,-.08,Math.sin(a)*2.45);m.rotation.y=-a;m.castShadow=false;fun.add(m);rim.push(m)}
 fun.scale.setScalar(.02);K.at(1.3,()=>{K.add(fun,(e)=>{const open=e.t<.6?easeOut(e.t/.6):e.t>2.4?Math.max(.02,1-ease(clamp01((e.t-2.4)/.5))):1;fun.scale.setScalar(Math.max(.02,open));rings.forEach((m,i)=>{m.rotation.z=e.t*(1.6-i*.15)});rim.forEach(m=>m.position.y=-.08+.12*open);return e.t<3.0})});
 for(let i=0;i<10;i++)K.at(1.4+i*.1,()=>{const a=Math.random()*6.28;pebbles(K,A.clone().add(K.V(Math.cos(a)*2,.05,Math.sin(a)*2)),2,SAND,K.V(-Math.cos(a),0,-Math.sin(a)),1.2)});
 // the hero sinks, clawing at the slope
 brace(K,foe,1.35,.15,{crouch:.1,lean:.2,look:-.5,aR:-.6,aRz:.6,aRf:-.3,aL:-.6,aLz:-.6,aLf:-.3},.1);
 K.at(1.5,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);const p0=foe.pos.clone();carry(K,foe,0,.7,k=>p0.clone().setY(-.75*ease(k)).add(K.V(Math.sin(k*20)*.03,0,0)),{tick:(k,t)=>{foe.pose.aR=-1.6-Math.sin(t*14)*.5;foe.pose.aL=-1.6+Math.sin(t*14)*.5;foe.pose.aRz=.5;foe.pose.aLz=-.5;foe.pose.look=.3}})});
 // the mask bursts up out of the middle
 K.at(2.05,()=>{K.impact(.1,2.0);K.dust(A.clone().addScaledVector(g,-1.4).setY(.1),4,.35,0xd8d4c8,1.0);pebbles(K,A.clone().addScaledVector(g,-.8).setY(.2),18,SAND,K.V(0,1,0),3.2)});
 K.add(K.group(),(e)=>{const t=e.t;if(t<2.0)return true;const up=t<2.2?easeOut((t-2.0)/.2):t<2.6?1:t<3.3?1-ease((t-2.6)/.7):0;if(t<3.35){sink(-(hs+.4)+up*(hs+.05))}return t<3.35});
 K.at(2.42,()=>{K.impact(.12,2.4);S3.tj.spray(K,K.chest(foe),0x9a1020,.8)});
 // dragged under
 K.at(2.6,()=>{const p0=foe.pos.clone();carry(K,foe,0,.6,k=>p0.clone().setY(p0.y-2.2*k*k).addScaledVector(g,-.3*k))});
 K.at(3.25,()=>{foe.o.visible=false;foe.flags.gone=1;K.dust(A.clone().setY(.05),10,.4,0xd8d4c8,1.2);
  const mound=K.box(1.2,.12,1.0,0xc4c0b4);mound.position.copy(A).setY(.0);mound.rotation.y=.4;mound.castShadow=false;mound.scale.y=.05;K.add(mound,(e)=>{mound.scale.y=Math.max(.05,easeOut(clamp01(e.t/.3)));mound.position.y=.03;return true})});
 // it heaves itself up out of the sand, a few metres off, sand pouring off its shell, and lifts its mask
 const E=A.clone().addScaledVector(g,-2.4);K.at(3.3,()=>{const p0=me.pos.clone();carry(K,me,0,.24,k=>p0.clone().lerp(E,ease(k)),{tick:k=>{if(Math.random()<.7)K.dust(me.pos.clone().setY(.04),1,.22,0xd8d4c8,.5)}})});// it tunnels across under the sand (a running ripple of dust), never a jump
 K.at(3.55,()=>{K.impact(.08,1.8);K.dust(E.clone().setY(.05),14,.5,0xd8d4c8,1.6);K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.6));sink(-(hs+.4)*(1-k));if(e.t<1.6&&Math.random()<.5){const p=me.pos.clone().add(K.V((Math.random()-.5)*1.8,.4+Math.random()*1.0,(Math.random()-.5)*1.6));pebbles(K,p,1,SAND,K.V(0,-1,0),.4)}return e.t<1.6})});
 return 6.0};
// Ulquiorra: the point-blank Cero Oscuras (on the dome of Las Noches, Bleach). He drops into his Segunda Etapa: a
// black pressure pours UP round him from the roof, green-edged, and he stands in it winged, horned, tailed. One sonido
// step carries him across the roof (a dark smear and his afterimages along the way); his left hand clamps the hero's
// shoulder and he lays one fingertip on their chest. A black orb rimmed in green swells at the fingertip while the hero
// fights his wrist; it fires straight through them - a black beam edged in green out of their back, slanting down to
// gouge a burning furrow across the roof behind them. The hero is blown back off his hand, a hole through the chest,
// and falls flat. He lowers his hand and looks down at them.
FIN.ulq=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8,AF=S3.sai&&S3.sai.after;me.flags.hold=K.now()+8;foe.flags.fin=1;camZoom(K,.1,1.25,.9,.7);
 const cam=ST().cam;cam.updateMatrixWorld();const camR=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize();const g=camR.clone().negate();
 // the release: dark pressure streaming upward round him, then the form
 for(let i=0;i<22;i++)K.at(.04+i*.025,()=>{const a=Math.random()*6.28,r=.3+Math.random()*.5;const s=K.box(.07,.5+Math.random()*.4,.07,i%4?0x0c0c10:0x2ae88a);s.castShadow=false;s.position.copy(M0).add(K.V(Math.cos(a)*r,.1,Math.sin(a)*r));K.add(s,(e)=>{s.position.y+=.09;s.scale.y=1+e.t*3;s.position.x+=(M0.x+Math.cos(a)*r*1.6-s.position.x)*.04;s.position.z+=(M0.z+Math.sin(a)*r*1.6-s.position.z)*.04;return e.t<.5})});
 K.at(.05,()=>{K.flatRing(M0.clone().setY(.05),0x2ae88a,1.3,.4,.6);K.dust(M0.clone().setY(.05),8,.3,0x2a2a30,1.0)});
 let o0=me.o;K.at(.6,()=>{if(me.fig!=='ulq_seg')K.setFig(me,'ulq_seg');o0=me.o;K.ring(me.pos.clone().setY(.06),0x2ae88a,1.4,.4,.5)});
 // sonido: across the roof in a blink - a smear of afterimages, not a jump cut
 const S=A.clone().addScaledVector(g,-.95);K.at(.95,()=>{K.dust(M0.clone().setY(.05),5,.25,0xd8d4cc,.7);const p0=me.pos.clone();const y0=me.o.rotation.y,y1=Math.atan2(g.x,g.z);carry(K,me,0,.16,k=>p0.clone().lerp(S,k),{tick:(k)=>{me.o.rotation.y=y0+(((y1-y0+3*Math.PI)%(2*Math.PI))-Math.PI)*Math.min(1,k*3);if(AF&&Math.random()<.7)AF(K,me,.35,.45,.3)}})});
 K.at(1.12,()=>{K.dust(S.clone().setY(.05),4,.25,0xd8d4cc,.6);K.impact(.04,1.2);me.o.rotation.y=Math.atan2(g.x,g.z);const r0=foe.o.rotation.y,r1=Math.atan2(-g.x,-g.z);K.add(K.group(),(e)=>{const k=clamp01(e.t/.15);foe.o.rotation.y=r0+(((r1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})});
 K.at(.62,()=>TJswing(K,me,[[0,{wing:.4}],[.5,{wing:.2,look:.1}],[.62,{wing:0,lean:.15,aL:-1.5,aLz:-.2,aLf:-.1,aR:-1.45,aRz:.12,aRf:-.0,look:.05}],[1.5,{lean:.15,aL:-1.5,aLz:-.2,aLf:-.1,aR:-1.5,aRz:.1,aRf:-.0,look:.05,wing:0}],
  [1.62,{aL:-.6,aLz:-.2,aR:-1.5,aRz:.1,aRf:-.05,wing:.8,lean:-.05},'snap'],[2.6,{aL:-.2,aLz:-.15,aLf:-.5,aR:-.9,aRz:.12,aRf:-.3,wing:.4,look:.3}],[3.6,{aR:.12,aRz:.18,aRf:-.55,aL:.12,aLz:-.18,aLf:-.55,look:.35,wing:.2}]],{hold:5.2,rate:20}));
 // the hero is caught: fights the wrist with both hands, then goes rigid as the orb swells
 brace(K,foe,1.15,.12,{lean:-.15,look:.15,aR:-1.3,aRz:-.45,aRf:-.6,aL:-1.3,aLz:.45,aLf:-.6},1.2);
 for(let i=0;i<8;i++)K.at(1.3+i*.1,()=>{foe.pose.twist=(i%2?.12:-.12);foe.pose.lean=-.15-(i%3)*.03});
 const tip=()=>K.hand(me,'aR',.1);
 const orb=new T.Mesh(new T.IcosahedronGeometry(.2,1),new T.MeshBasicMaterial({color:0x060608}));const rim=new T.Mesh(new T.IcosahedronGeometry(.26,1),new T.MeshBasicMaterial({color:0x2ae88a,transparent:true,opacity:.55,depthWrite:false,side:T.BackSide}));orb.add(rim);orb.scale.setScalar(.05);
 K.at(1.35,()=>{K.add(orb,(e)=>{orb.position.copy(tip());const k=ease(clamp01(e.t/.85));orb.scale.setScalar(Math.max(.05,k*(1+.06*Math.sin(e.t*40))));rim.material.opacity=.8*(.75+.25*Math.sin(e.t*20));return e.t<.9})});
 K.lamp(0x2ae88a,(e)=>e.t<2.2&&[tip(),Math.min(.35,e.t*.4)*(1-clamp01((e.t-1.9)/.3))],.4);
 // the beam: through the chest, out of the back, slanting down onto the roof
 const dir=g.clone().add(K.V(0,-.16,0)).normalize();
 K.at(2.25,()=>{const a=tip(),L=Math.min(9,(a.y-.02)/.16*1.0);const end=a.clone().addScaledVector(dir,L);K.impact(.18,3.4);
  const beam=K.group();const outer=new T.Mesh(new T.CylinderGeometry(.27,.27,1,12,1,true),new T.MeshBasicMaterial({color:0x2ae88a,transparent:true,opacity:.32,depthWrite:false}));const inner=new T.Mesh(new T.CylinderGeometry(.17,.17,1,10),new T.MeshBasicMaterial({color:0x060608}));
  outer.material.userData.own=inner.material.userData.own=true;beam.add(outer,inner);outer.rotation.x=inner.rotation.x=Math.PI/2;beam.position.copy(a);beam.lookAt(end);
  K.add(beam,(e)=>{const k=clamp01(e.t/.12),w=e.t>.5?Math.max(.02,1-(e.t-.5)/.3):1,l=a.distanceTo(end)*k;outer.scale.set(w,l,w);inner.scale.set(w,l,w);outer.position.z=inner.position.z=l/2;return e.t<.8});
  // the furrow it gouges across the roof where it comes down, burning green at the edges, chunks thrown up
  K.at(.12,()=>{const g0=end.clone().addScaledVector(dir.clone().setY(0).normalize(),-2.2).setY(0),g1=end.clone().setY(0),ya=Math.atan2(g.x,g.z);for(let i=0;i<10;i++){const p=g0.clone().lerp(g1,i/9);if(!onGround(K,p))continue;const fu=K.box(.5-.02*i,.03,.32,0x14141a);fu.castShadow=false;fu.position.copy(p).setY(.016+i*.0004);fu.rotation.y=ya;K.add(fu,()=>true);
    const gl=K.box(.6-.02*i,.012,.4,0x2ae88a);gl.material=K.BM(0x2ae88a,.5);gl.material.userData.own=true;gl.castShadow=false;gl.position.copy(p).setY(.011);gl.rotation.y=ya;K.add(gl,(e)=>{gl.material.opacity=.5*(1-clamp01(e.t/2.5));return e.t<2.5})}
   chunks(K,g1.clone().setY(.1),9,[0xe2ded6,0xd0ccc4,0xc8c4bc],3,.18,dir.clone().setY(0).normalize());K.dust(g1.clone().setY(.1),12,.45,0xd8d4cc,1.4);cracks(K,g1,6,1.8)});
  // the hole through the chest (front and back), carried by the body as it falls
  foe.o.updateMatrixWorld(true);const c=K.chest(foe),bd=foe.b.body||foe.o;for(const sgn of [-1,1]){const d=new T.Mesh(new T.CircleGeometry(.085,12),new T.MeshBasicMaterial({color:0x050506}));d.material.userData.own=true;const r2=new T.Mesh(new T.RingGeometry(.085,.12,12),K.BM(0x1a3a28,.9));r2.material.userData.own=true;d.add(r2);r2.position.z=-.001;
   d.position.copy(c).addScaledVector(g,sgn*.135);d.lookAt(d.position.clone().addScaledVector(g,sgn));K.s.scene.add(d);bd.attach(d)}
  S3.tj.spray(K,c.clone().addScaledVector(g,.2),0x9a1020,.8)});
 // blown back off his hand, flat on the roof
 K.at(2.27,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);const p0=foe.pos.clone(),p1=A.clone().addScaledVector(g,1.4);carry(K,foe,0,.3,k=>p0.clone().lerp(p1,easeOut(k)).setY(Math.sin(k*Math.PI)*.25));K.pose(foe,{lean:-.4,aR:-.6,aRz:.8,aL:-.6,aLz:-.8,look:.4,lL:-.4,lR:.2},.1)});
 K.at(2.5,()=>topple(K,foe,0,g.clone(),.45,{ang:Math.PI/2-.06,sink:-.12,dust:6,dcol:0xd8d4cc,shake:.06,amp:1.2}));
 return 5.4};
// Nomu: the head slam (USJ central plaza, My Hero Academia - the way it broke Eraser Head). It lumbers in, snatches
// the hero by the head in one huge hand and yanks them off their feet, hoists them dangling at arm's length while they
// kick and claw at its wrist, then brings the arm straight down: the hero is driven face-first into the paving, the
// slabs cracking out round their head. It leans its weight on and grinds them in once more - the paving bursts - then
// lets go, straightens, and stands over the body with its blank, staring eyes and its beak hanging open.
FIN.nomu=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+7;foe.flags.fin=1;foe.flags.sinkOK=1;foe.flags.hold=K.now()+9;camZoom(K,.1,1.3,.9,.7);
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),yawF=Math.atan2(-g.x,-g.z);const S=A.clone().addScaledVector(g,-1.55);const yawM=Math.atan2(g.x,g.z);
 // in: two heavy strides
 K.at(.05,()=>{const p0=me.pos.clone();const r0=me.o.rotation.y;carry(K,me,0,.45,k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*2))*.08;return p},{tick:k=>{me.o.rotation.y=r0+(((yawM-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*Math.min(1,k*2)}})});
 TJswing(K,me,[[0,{}],[.4,{lean:.2,aR:-1.3,aRz:.15,aRf:-.2,jaw:.3}],[.55,{lean:.2,aR:-1.6,aRz:.05,aRf:0,jaw:.4}],[1.2,{lean:-.12,aR:-1.9,aRz:.1,aRf:0,aL:-.3,aLz:-.3,jaw:.6,look:-.2}],[1.38,{lean:-.18,aR:-2.05,aRz:.1,aRf:0,jaw:.6,look:-.25}],
  [1.62,{crouch:.5,lean:.75,aR:-.95,aRz:.05,aRf:-.15,aL:-.5,aLz:-.3,jaw:.5,look:.4},'snap'],[2.15,{crouch:.5,lean:.75,aR:-.95,aRf:-.15,look:.4}],[2.3,{crouch:.62,lean:.85,aR:-.85,aRf:-.1,look:.45},'snap'],[2.8,{crouch:.6,lean:.82,aR:-.88,look:.45}],
  [3.5,{crouch:0,lean:0,aR:-.15,aRz:.15,aRf:-.3,aL:-.15,jaw:.7,look:.25}],[4.6,{jaw:.75,look:.3}]],{hold:5.2,rate:18});
 // snatched by the head, hoisted
 let held=0;const grip=()=>{const p=K.hand(me,'aR',.05);return p.add(K.V(0,-h*.9,0)).addScaledVector(g,.3)};
 K.at(.5,()=>{held=1;foe.flags.gone=1;foe.vel.set(0,0,0);K.impact(.06,1.4);const p0=foe.pos.clone();K.add(K.group(),(e)=>{if(!held)return false;const k=clamp01(e.t/.15),q=grip();foe.pos.copy(p0.clone().lerp(q,ease(k)));foe.o.position.copy(foe.pos);foe.o.rotation.set(0,yawF,0);return true});
  K.pose(foe,{crouch:0,lean:-.05,look:.35,aR:-2.0,aRz:-.3,aRf:-.9,aL:-2.0,aLz:.3,aLf:-.9,lL:-.25,lR:.2},.12)});
 for(let i=0;i<7;i++)K.at(.7+i*.1,()=>{foe.pose.lL=-.4+(i%2)*.5;foe.pose.lR=.3-(i%2)*.5;foe.pose.twist=(i%2?.1:-.1)});
 // the slam: the arm comes down, the hero tips forward and is driven face-first into the paving
 const L=S.clone().addScaledVector(g,.95);const feet=L.clone().addScaledVector(g,h*.98);
 K.at(1.38,()=>{held=0;foe.o.rotation.order='YXZ';const p0=foe.pos.clone();K.pose(foe,{look:-.2,aR:-2.6,aRz:-.4,aRf:-.2,aL:-2.6,aLz:.4,aLf:-.2,lL:0,lR:0,twist:0},.1);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.22),kk=k*k;foe.pos.copy(p0.clone().lerp(feet,kk).setY(p0.y*(1-kk)+.02));foe.o.position.copy(foe.pos);foe.o.rotation.set(kk*(Math.PI/2-.04),yawF,0);return k<1})});
 const tile=[0xc0bcb2,0xaaa69c,0xb8b4aa];
 K.at(1.62,()=>{K.impact(.2,3.4);cracks(K,L,7,1.6);chunks(K,L.clone().addScaledVector(g,-.3).setY(.08),6,tile,2.2,.14);K.dust(L.clone().setY(.08),12,.4,0xb0aca2,1.3);pebbles(K,L.clone().setY(.1),14,tile,K.V(0,1,0),2.4)});
 // ground in once more: the paving bursts, the head sinks into the dent
 K.at(2.3,()=>{K.impact(.16,2.8);const d=K.box(.9,.02,.7,0x5a5650);d.castShadow=false;d.position.copy(L).setY(.013);d.rotation.y=Math.atan2(g.x,g.z);K.add(d,()=>true);cracks(K,L,9,2.4);chunks(K,L.clone().addScaledVector(g,-.3).setY(.08),6,tile,2.4,.14);K.dust(L.clone().setY(.08),14,.45,0xb0aca2,1.5);
  const p0=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.1);foe.o.rotation.x=(Math.PI/2-.04)+.06*k;return k<1})});
 // limp under its hand, then left lying
 K.at(2.45,()=>K.pose(foe,{aR:-2.8,aRz:-.6,aRf:-.1,aL:-2.5,aLz:.7,aLf:-.3,lL:.1,lR:-.15,look:-.1},.3));
 return 5.0};
// Himiko Toga: the hug (forest training camp ledge, My Hero Academia). She flicks three knives at the hero from the run
// - they are knocked aside and clatter onto the rock - and uses the moment to sprint round them in a tight curve, leap
// onto their back and wrap both arms round their neck, legs locked round their waist, grinning. She stabs her knife
// into their side three times while they stagger forward trying to throw her; their knees give, and as they pitch
// forward she springs clear and lands beside them, then squats by the body, cheeks in her hands, swaying happily.
FIN.toga=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+9;camZoom(K,.1,1.2,.8,.7);
 const g=A.clone().sub(M0).setY(0).normalize(),cam=ST().cam;cam.updateMatrixWorld();const camR=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize();const sd=camR.dot(K.V(g.z,0,-g.x))>0?K.V(g.z,0,-g.x):K.V(-g.z,0,g.x);
 const yawF=Math.atan2(-g.x,-g.z);foe.o.rotation.y=yawF;
 // the run: out to the side, round, and in behind
 const P=[M0.clone(),M0.clone().lerp(A,.35).addScaledVector(sd,1.7),A.clone().addScaledVector(sd,1.5).addScaledVector(g,.4),A.clone().addScaledVector(sd,.6).addScaledVector(g,1.0),A.clone().addScaledVector(g,.55)];const C=new T.CatmullRomCurve3(P);
 TJswing(K,me,[[0,{}],[.15,{crouch:.25,lean:.35,lL:-.6,lR:.5,aL:-.6,aR:-1.6,aRz:.6,aRf:-.8}],[.3,{aR:-1.3,aRz:-.2,aRf:-.1},'snap'],[.42,{aR:-1.6,aRz:.6,aRf:-.8}],[.52,{aR:-1.3,aRz:-.2,aRf:-.1},'snap'],[.64,{aR:-1.6,aRz:.6,aRf:-.8}],[.74,{aR:-1.3,aRz:-.2,aRf:-.1},'snap'],
  [1.05,{crouch:.3,lean:.4,lL:.4,lR:-.4,aR:-.5,aL:-.5}],[1.25,{crouch:.0,lean:.1,aR:-1.5,aRz:-.75,aRf:-.6,aL:-1.5,aLz:.75,aLf:-.6,lL:-1.3,lR:-1.3,look:.1}],
  [1.6,{aR:-2.2,aRz:-.3,aRf:-1.0,aL:-1.5,aLz:.75,aLf:-.6,lL:-1.3,lR:-1.3}],[1.7,{aR:-1.2,aRz:-.4,aRf:-.4},'snap'],[1.95,{aR:-2.2,aRz:-.3,aRf:-1.0}],[2.05,{aR:-1.2,aRz:-.4,aRf:-.4},'snap'],[2.3,{aR:-2.2,aRz:-.3,aRf:-1.0}],[2.4,{aR:-1.2,aRz:-.4,aRf:-.4},'snap'],
  [2.85,{crouch:.3,lean:.2,lL:-.6,lR:.5,aR:-.8,aRz:.3,aL:-.8,aLz:-.3}],[3.2,{crouch:.55,lean:.25,lL:0,lR:0,aR:-.9,aRz:-.4,aRf:-1.9,aL:-.9,aLz:.4,aLf:-1.9,look:.3}],[4.2,{crouch:.55,lean:.25,lL:0,lR:0,aR:-.9,aRz:-.4,aRf:-1.9,aL:-.9,aLz:.4,aLf:-1.9,look:.3}]],{hold:6,rate:26});
 K.at(.1,()=>{let prev=me.pos.clone();carry(K,me,0,.95,k=>C.getPoint(k).setY(Math.abs(Math.sin(k*Math.PI*5))*.05),{ease:k=>k<.15?k*k/.3:k,tick:(k)=>{const p=me.pos.clone(),d=p.clone().sub(prev);let y1=null;if(k>.7){const q=A.clone().sub(p);y1=Math.atan2(q.x,q.z)}else if(d.lengthSq()>1e-6)y1=Math.atan2(d.x,d.z);
   // she turns into the new heading (at most ~13 rad/s), never snapping round
   if(y1!=null){const r0=me.o.rotation.y,dy=((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI;me.o.rotation.y=r0+Math.max(-.22,Math.min(.22,dy))}prev=p}})});
 // the three knives: thrown from the run, knocked aside, clattering onto the rock
 brace(K,foe,.3,.12,{lean:-.08,aR:-1.3,aRz:-.5,aRf:-1.2,aL:-1.1,aLz:.4,aLf:-1.4,look:.1},.8);
 for(const t of [.3,.52,.74])K.at(t,()=>{const a=K.hand(me,'aR'),b=K.chest(foe).addScaledVector(g,-.25);const kn=K.group();kn.add(K.box(.04,.04,.1,0x2a2a2a,0,0,-.08),K.box(.03,.05,.24,0xd8dce4,0,0,.1));kn.position.copy(a);kn.lookAt(b);kn.traverse(m=>{if(m.isMesh)m.castShadow=false});
  K.add(kn,(e)=>{const k=clamp01(e.t/.16);kn.position.lerpVectors(a,b,k);return k<1});
  K.at(.16,()=>{K.impact(.03,1.0);const m=K.group();m.add(K.box(.04,.04,.1,0x2a2a2a,0,0,-.08),K.box(.03,.05,.24,0xd8dce4,0,0,.1));m.position.copy(b);m.traverse(q=>{if(q.isMesh)q.castShadow=true});debris(K,m,sd.clone().multiplyScalar((Math.random()-.5)*4).add(K.V(0,2,0)).addScaledVector(g,-1),K.V(10,6,8),{half:.03,dust:false});
   for(let i=0;i<4;i++){const sp=K.box(.03,.03,.03,0xfff0b0);sp.castShadow=false;sp.position.copy(b);const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);K.add(sp,(e,dt)=>{sp.position.addScaledVector(v,dt||.016);return e.t<.15})}})});
 // the leap onto the back, then riding: she clings to their back, legs round their waist
 const back=()=>{const fr=K.V(Math.sin(foe.o.rotation.y),0,Math.cos(foe.o.rotation.y));return foe.pos.clone().addScaledVector(fr,-.3).setY(foe.pos.y+.62)};let ride=false;
 K.at(1.05,()=>{const p0=me.pos.clone();carry(K,me,0,.22,k=>{const q=back();return p0.clone().lerp(q,ease(k)).add(K.V(0,Math.sin(k*Math.PI)*.35,0))},{tick:()=>{me.o.rotation.y=foe.o.rotation.y}})});
 K.at(1.27,()=>{ride=true;K.impact(.05,1.2);K.pose(foe,{lean:.25,crouch:.15,look:-.2,aR:-1.8,aRz:-.4,aRf:-1.5,aL:-1.8,aLz:.4,aLf:-1.5},.12);
  K.add(K.group(),()=>{if(!ride)return false;const q=back();me.pos.copy(q);me.o.position.copy(q);me.o.rotation.y=foe.o.rotation.y;me.vel.set(0,0,0);return true})});
 // the stabs, and the hero staggering forward trying to throw her off
 for(const t of [1.7,2.05,2.4])K.at(t,()=>{K.impact(.05,1.4);const c=K.chest(foe).addScaledVector(sd,.2).add(K.V(0,-.2,0));S3.tj.spray(K,c,0x9a1020,.7);foe.pose.twist=(t>2?-.3:.3)});
 K.at(1.45,()=>{const p0=foe.pos.clone(),fr=K.V(Math.sin(yawF),0,Math.cos(yawF)),p1=p0.clone().addScaledVector(fr,1.0);carry(K,foe,0,1.3,k=>p0.clone().lerp(p1,k).setY(0),{tick:(k,t)=>{foe.o.rotation.y=yawF+Math.sin(t*7)*.35;foe.pose.lean=.25+Math.sin(t*9)*.1}})});
 // knees give; she springs clear to the side and the hero pitches forward
 K.at(2.75,()=>{ride=false;const p0=me.pos.clone(),L=foe.pos.clone().setY(0).addScaledVector(sd,1.0).addScaledVector(K.V(Math.sin(yawF),0,Math.cos(yawF)),.6);carry(K,me,0,.35,k=>p0.clone().lerp(L,k).setY(p0.y*(1-k)+Math.sin(k*Math.PI)*.4),{tick:k=>{const q=foe.pos.clone().sub(me.pos);me.o.rotation.y=Math.atan2(q.x,q.z)}})});
 kneelFall(K,foe,2.78,K.V(Math.sin(yawF),0,Math.cos(yawF)),{kneel:.4});
 // squatting by the body, cheeks in hands, swaying
 K.at(3.3,()=>K.add(K.group(),(e)=>{me.pose.twist=Math.sin(e.t*3)*.12;me.pose.look=.3+Math.sin(e.t*3)*.05;return e.t<2.6}));
 return 5.6};
// Linie: Erfassen - the wheeling axe (the fields before Graf Granat, Frieren). She has read the hero's guard: the long
// axe slides out of the void into her hand, she takes two copied gliding steps (afterimages), winds her whole body
// round and hurls the axe in a flat spin - a warrior's throwing technique she has copied. It wheels through the hero,
// cutting across their chest, curves on across the meadow and buries itself in the trunk of an autumn tree, which
// splits and falls; the axe tears free and wheels back on its arc into her hand. The hero drops to their knees and
// falls. She rests the axe on her shoulder and lets it sink back into the void.
FIN.linie=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8,AF=S3.sai&&S3.sai.after;me.flags.hold=K.now()+8;foe.flags.fin=1;
 const g=A.clone().sub(M0).setY(0).normalize(),w=me.b.grip&&me.b.grip.userData;
 // the real autumn tree nearest the spot ahead of the hero on the camera side: its trunk and crown pieces
 const want=A.clone().add(K.V(3.9,0,-4.9));let tree=null;{const wd=ST().world,parts=[];let tc=null,bd=9;wd.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const p=o.getWorldPosition(K.V());if(o.geometry&&o.geometry.type==='CylinderGeometry'&&p.y<1.2&&p.y>.2){const d=Math.hypot(p.x-want.x,p.z-want.z);if(d<bd){bd=d;tc=o}}});
  if(tc&&bd<3){const c=tc.getWorldPosition(K.V());wd.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const p=o.getWorldPosition(K.V());if(Math.hypot(p.x-c.x,p.z-c.z)<.75&&p.y<3)parts.push(o)});parts.forEach(o=>{o.matrixAutoUpdate=true});const gg=K.group();gg.position.copy(c).setY(0);tree={g:gg,parts,h:2.0,r:.09,wood:0x5a3e2a,base:c.clone().setY(0)}}}
 const tr=tree?tree.base.clone().setY(.62):A.clone().add(K.V(3,0,-1)).setY(.6);
 // the axe out of the void, two copied steps
 K.at(.05,()=>{if(!w)return;w.ax.visible=true;w.ax.scale.setScalar(.05);K.ring(K.hand(me,'aR'),0x6a3a9a,.32,.35,.75);K.add(K.group(),(e)=>{w.ax.scale.setScalar(Math.min(1,.05+e.t/.25));return e.t<.25})});
 const side=K.V(g.z,0,-g.x);for(const [t,sg] of [[.3,1],[.5,-1]])K.at(t,()=>{if(AF)AF(K,me,.35,.45,.3);const a=me.pos.clone(),to=a.clone().addScaledVector(side,sg*.45).addScaledVector(g,.25);K.dust(me.pos,2,.12);K.add(K.group(),(e)=>{me.pos.lerpVectors(a,to,ease(clamp01(e.t/.12)));me.o.position.copy(me.pos);return e.t<.12})});
 // the wind-up and the throw: the whole body turns, the arm whips through flat, the axe leaves the hand
 TJswing(K,me,[[0,{}],[.3,{crouch:.15,lean:.1,aR:-.6,aRz:.3,sw:.2}],[.75,{crouch:.3,lean:-.05,twist:.85,aR:-1.4,aRz:1.3,aRf:-.3,aL:-1.0,aLz:-.6,sw:.4,lL:-.4,lR:.3,look:.1}],[.92,{crouch:.3,lean:.1,twist:1.0,aR:-1.5,aRz:1.45,aRf:-.4,sw:.45}],
  [1.04,{crouch:.25,lean:.35,twist:-.7,aR:-1.5,aRz:-.6,aRf:-.05,aL:-.6,aLz:.6,sw:0,lL:.3,lR:-.4},'snap'],[1.5,{crouch:.15,lean:.15,twist:-.4,aR:-1.0,aRz:-.3}],[2.4,{crouch:.1,twist:0,lean:0,aR:-1.3,aRz:.4,aRf:-.6,aL:-.3,look:.05}],
  [2.62,{aR:-1.6,aRz:.3,aRf:-.4},'snap'],[3.1,{aR:-2.3,aRz:-.15,aRf:-2.2,aL:-.15,look:.0,twist:.1}],[4.6,{aR:-2.3,aRz:-.15,aRf:-2.2,aL:-.15,look:.05,twist:.1}]],{hold:5.6,rate:22});
 // the flight: one curve through the hero, out to the tree, and back to her hand
 let ax=null;const C=()=>new T.CatmullRomCurve3([K.hand(me,'aR'),K.chest(foe).addScaledVector(side,.05),A.clone().add(K.V(2.4,1.0,-.6)),tr,tr.clone().add(K.V(-1.0,1.8,-1.2)),me.pos.clone().addScaledVector(g,1.6).addScaledVector(side,-.6).setY(1.8),K.hand(me,'aR')],false,'centripetal');
 K.at(1.04,()=>{if(!w)return;me.o.updateMatrixWorld(true);ax=safeClone(w.ax);ax.traverse(m=>{if(m.isMesh){m.castShadow=true}});w.ax.visible=false;ax.scale.setScalar(1.6);K.s.scene.add(ax);const cv=C();const L=[0,.13,.34,.52,.67,.85,1];
  // time -> curve parameter: fast out, a stop in the trunk, then the return
  const u=t=>t<.15?(t/.15)*.17:t<.55?.17+(t-.15)/.4*.33:t<.75?.5:t<1.4?.5+(t-.75)/.65*.5:1;
  K.add(ax,(e)=>{const t=e.t,uu=u(t),p=cv.getPoint(Math.min(1,uu));ax.position.copy(p);const stuck=t>=.55&&t<.75;if(!stuck){ax.rotation.set(0,Math.atan2(g.x,g.z),0);ax.rotateX(Math.PI/2);ax.rotateZ(-t*26)}
   if(t>=1.4){K.s.scene.remove(ax);w.ax.visible=true;return false}return true})});
 // the cut across the chest: the hero spins with it
 K.at(1.1,()=>{K.impact(.12,2.4);const c=K.chest(foe);for(let i=0;i<4;i++)S3.tj.spray(K,c,0x9a1020,.9);foe.flags.hold=K.now()+9;K.pose(foe,{twist:-.6,lean:-.2,aR:-.6,aRz:.9,aL:-.3,aLz:-.5,look:.3},.08)});
 kneelFall(K,foe,1.5,side.clone().negate(),{kneel:.45});
 // into the trunk: the tree splits and falls
 K.at(1.59,()=>{K.impact(.1,2);const vd=tr.clone().sub(A.clone().add(K.V(2.4,1.0,-.6))).setY(0).normalize();if(tree)snapTree(K,tree,tr,K.V(1,0,-1).normalize());pebbles(K,tr,10,[0x5a3e2a,0x8a6a48,0xd8a02a],vd,2.2);for(let i=0;i<10;i++){const l=K.box(.08,.02,.06,[0xd8a02a,0xc8781e,0xe0b848][i%3]);l.position.copy(tr).add(K.V((Math.random()-.5)*.8,.8+Math.random(),(Math.random()-.5)*.8));debris(K,l,K.V((Math.random()-.5)*1.2,.4,(Math.random()-.5)*1.2),K.V(Math.random()*5,Math.random()*5,Math.random()*5),{half:.01,dust:false})}});
 K.at(2.44,()=>{K.impact(.04,1.0);K.dust(me.pos,2,.12)});
 // back into the void
 K.at(4.1,()=>{if(!w)return;K.ring(K.hand(me,'aR'),0x6a3a9a,.32,.35,.75);K.add(K.group(),(e)=>{w.ax.scale.setScalar(Math.max(.01,1-e.t/.3));if(e.t>=.3){w.ax.visible=false;w.ax.scale.setScalar(1);return false}return true})});
 return 5.2};
// Macht: Weise takes one more citizen (the Golden City, Frieren). He lifts his gloved hand, palm up, and the gold of the
// city answers: the gold statue on the fountain softens and runs, pouring off its plinth in a bright ribbon that
// streams across the square to the hero's feet and coils up round them, turn after turn, as they try to tear free; he
// closes his hand and the coil tightens and sinks into them - skin, clothes and hair turn to solid gold, frozen
// mid-struggle - and stays. The fountain is left with an empty plinth. He lowers his hand and looks at his work.
FIN.macht=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+9;camZoom(K,.1,1.2,.8,.7);
 const g=A.clone().sub(M0).setY(0).normalize(),GOLD=[0xe0b854,0xd8ac48,0xf0cc68];
 TJswing(K,me,[[0,{}],[.4,{aR:-1.15,aRz:-.25,aRf:-.9,look:-.05,lean:-.02}],[2.2,{aR:-1.25,aRz:-.2,aRf:-1.0,look:-.05}],[2.45,{aR:-1.3,aRz:-.15,aRf:-1.5,lean:.05},'snap'],[3.4,{aR:-.3,aRz:-.1,aRf:-.4,look:.05,lean:0}],[4.8,{aR:-.3,aRz:-.1,aRf:-.4,look:.08}]],{hold:5.6,rate:16});
 K.at(.4,()=>{const p=K.hand(me,'aR');for(let i=0;i<8;i++)K.at(i*.12,()=>{const s=K.box(.05,.05,.05,GOLD[i%3]);s.castShadow=false;s.position.copy(p).add(K.V((Math.random()-.5)*.3,.05,(Math.random()-.5)*.3));K.add(s,(e)=>{s.position.y+=.004;s.scale.setScalar(Math.max(.01,1-e.t/.6));return e.t<.6})})});
 // the statue on the fountain runs off its plinth
 let st=null;ST().world.traverse(o=>{if(!st&&o.userData&&o.userData.tag==='wstatue')st=o});const src=st?st.getWorldPosition(K.V()).add(K.V(0,.5,0)):A.clone().add(K.V(-5,1.5,-5));
 if(st){st.traverse(o=>o.matrixAutoUpdate=true);K.at(.5,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/1.1);st.scale.set(1+k*.3,Math.max(.01,1-ease(k)),1+k*.3);st.updateMatrix();st.updateMatrixWorld(true);if(k>=1)st.visible=false;return k<1}))}
 const mid=src.clone().lerp(A,.5).setY(1.6),feet=A.clone().setY(.05);const path=new T.QuadraticBezierCurve3(src,mid,feet);
 for(let i=0;i<70;i++)K.at(.55+i*.016,()=>{const s=K.box(.2,.12,.2,GOLD[i%3]);s.castShadow=false;K.add(s,(e)=>{const k=clamp01(e.t/.55);s.position.copy(path.getPoint(k));s.rotation.y=e.t*6;if(k>=1){s.scale.setScalar(Math.max(.01,1-(e.t-.55)/.15))}return e.t<.7})});
 // the coil climbs the hero, turn after turn
 const coil=K.group();K.add(coil,()=>!coil.userData.done);const segs=[];const N=54;let R=.42;
 for(let i=0;i<N;i++){const s=K.box(.17,.09,.12,i%2?0xf0cc68:0xc89430);s.castShadow=true;s.visible=false;coil.add(s);segs.push(s)}
 const place=()=>{segs.forEach((s,i)=>{const a=i*.62,y=.08+i/N*(h*.95);s.position.set(A.x+Math.cos(a)*R,y,A.z+Math.sin(a)*R);s.rotation.set(0,-a,.25)})};place();
 for(let i=0;i<N;i++)K.at(1.15+i*.02,()=>{segs[i].visible=true;segs[i].scale.setScalar(.1);K.add(K.group(),(e)=>{segs[i].scale.setScalar(Math.min(1,.1+e.t/.12));return e.t<.12})});
 brace(K,foe,1.1,.15,{lean:-.12,look:.3,aR:-2.3,aRz:.5,aRf:-.7,aL:-2.0,aLz:-.6,aLf:-1.0,lL:-.25,lR:.15},2.0);
 for(let i=0;i<8;i++)K.at(1.3+i*.12,()=>{foe.pose.twist=(i%2?.2:-.2);foe.pose.aR=-2.3+(i%2)*.3});
 // he closes his hand: the coil tightens and sinks in, and the hero is gold
 K.at(2.45,()=>{K.impact(.06,1.4);K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.35));R=.42-k*.2;place();segs.forEach(s=>s.scale.setScalar(Math.max(.01,1-k*.85)));if(k>=1)coil.userData.done=1;return k<1})});
 K.at(2.78,()=>{foe.o.updateMatrixWorld(true);const sc=safeClone(foe.o);const gm=new T.MeshLambertMaterial({color:0xdcb04c,flatShading:true});const glint=new T.MeshLambertMaterial({color:0xfff0b0,flatShading:true});
  sc.traverse(m=>{if(m.isMesh){m.material=gm;m.castShadow=true}});sc.userData.own=1;K.s.scene.add(sc);foe.o.visible=false;foe.flags.gone=1;
  // a glint band runs up the new statue
  const band=K.box(.9,.08,.9,0xfff0b0);band.material=K.BM(0xfff6c8,.55);band.material.userData.own=true;band.castShadow=false;K.add(band,(e)=>{const k=clamp01(e.t/.6);band.position.copy(A).setY(.05+k*h);band.material.opacity=.55*(1-k*.6);return k<1});
  for(let i=0;i<14;i++){const s=K.box(.04,.04,.04,0xfff0b0);s.castShadow=false;s.position.copy(A).add(K.V((Math.random()-.5)*.8,Math.random()*h,(Math.random()-.5)*.8));K.add(s,(e)=>{s.scale.setScalar(Math.max(.01,1-e.t/.5));return e.t<.5})}});
 return 5.0};
// Muzan: the Infinity Castle. He walks in unhurried while eight thorned whips uncoil from his back and thrash in a
// crown overhead, wide enough to cut the cords of the hall's hanging lanterns, which drop to the boards. Then the whips
// come down one after another on the hero's guard; the fourth beats it down to a knee. Muzan steps up and presses a
// fingertip to the hero's forehead and pours his blood in (the way he makes and destroys demons): dark veins spread,
// the body fights it and seizes, and when he lifts his finger away the hero topples back and does not move
FIN.muzan=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),h=foe.h||1.7,MZ=S3.mz;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+12;camZoom(K,.1,1.2,.9,.66);
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),up=K.V(0,1,0),yawM=Math.atan2(g.x,g.z),yawF=Math.atan2(-g.x,-g.z);
 const S=A.clone().addScaledVector(g,-3.3);const turn=(f,y1,d)=>{const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/d));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})};
 // in: an unhurried walk, hands at his sides
 K.at(.05,()=>{const p0=me.pos.clone().setY(0),D=p0.distanceTo(S);turn(me,yawM,.3);carry(K,me,0,Math.max(.35,D*.18),k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*Math.max(2,Math.round(D/.7))))*.025;return p})});
 K.at(.05,()=>turn(foe,yawF,.3));
 TJswing(K,me,[[0,{}],[.6,{lean:-.06,look:-.1,aR:.1,aRz:.12,aL:.1,aLz:-.12}],[1.0,{lean:-.12,look:-.22,aR:.15,aRz:.35,aL:.15,aLz:-.35}],[1.9,{lean:-.1,look:-.2,aR:.15,aRz:.35,aL:.15,aLz:-.35}],
  [2.05,{lean:.1,look:.12,aR:.1,aRz:.2,aL:.1,aLz:-.2}],[2.7,{lean:.05,look:.05,aR:.05,aRz:.12,aL:.05,aLz:-.12}],[3.45,{lean:.12,look:.25,aR:-.3,aRz:.05,aRf:-.1}],[3.75,{lean:.26,look:.4,aR:-1.12,aRz:-.38,aRf:-.12},'out'],
  [4.85,{lean:.26,look:.4,aR:-1.12,aRz:-.38,aRf:-.12}],[5.2,{lean:0,look:.15,aR:.05,aRz:.12,aRf:-.1}]],{hold:6.5,rate:16});
 // eight whips out of the back: up and over (never through his own head), a crown of thrashing flesh
 const N=8,W=[];const back=()=>K.chest(me).addScaledVector(g,-.16).add(K.V(0,.05,0));
 for(let i=0;i<N;i++){const wg=MZ.chainG(K,18,(j,n)=>{const r=.11*(1-j/n*.6);const m=K.box(r,r,1,j%2?0x5a0a14:0x8a1a24,0,0,0);if(j%3===0&&j<n-1){const t=K.box(.022,.1,.022,0xe8dcc8,0,r*.6,0);t.rotation.x=.6;m.add(t)}if(j===n-1){const hk=K.box(.045,.045,.5,0xe8dcc8,0,0,.25);m.add(hk)}return m});wg.visible=false;W.push({g:wg,a0:i/N*Math.PI*2,grow:0,mode:0})}
 let lan=[];const LS=[];ST().world.children.forEach(o=>{if(o.userData.tag==='lantern')LS.push(o)});
 let R=4.4;K.at(.6,()=>{const C=me.pos.clone().setY(0);lan=LS.map(o=>{const p=o.position.clone().setY(0),d=p.distanceTo(C);return {o,d,ph:Math.atan2(p.z-C.z,p.x-C.x),cut:0}}).filter(l=>l.d<10.5).sort((a,b)=>a.d-b.d).slice(0,2);if(lan.length)R=Math.max(4.4,lan[lan.length-1].d+.35)});
 // a lantern whose cord is cut: a stub stays hanging, the lantern drops straight to the boards, rocks and goes out
 const cutLantern=(l)=>{const o=l.o;l.cut=1;o.matrixAutoUpdate=true;const P=o.position.clone();const stub=K.box(.03,.62,.03,0x2a1a10,P.x,3.89,P.z);K.world(stub);
  const kids=o.children;const cord=kids[0];cord.scale.y=.25;cord.position.y=3.15;let gl=null;kids.forEach(c=>{if(c.material&&c.material.transparent){c.material=safeMat(c.material);c.material.userData.own=true;gl=c}});
  for(let i=0;i<5;i++){const s=K.box(.018,.018,.018,0x3a2414);s.position.set(P.x,3.3,P.z);K.add(s,(e)=>{s.position.y-=.03;s.position.x+=Math.cos(i*1.3)*.008;s.position.z+=Math.sin(i*1.3)*.008;return s.position.y>.02})}
  let vy=0,y=0,land=0,tl=0;const ax=Math.random()<.5?'x':'z',sg=Math.random()<.5?1:-1;K.add(K.group(),(e)=>{if(!land){vy-=9.8/60;y+=vy/60;if(y<=-2.47){y=-2.47;land=1;tl=e.t;K.dust(P.clone().setY(.05),6,.3,0x8a6a48,.8);K.impact(.03,1)}}
   o.position.y=y;if(land){const k=e.t-tl;o.rotation[ax]=sg*.06*Math.exp(-k*3)*Math.sin(k*14)}o.updateMatrix();o.updateMatrixWorld(true);if(gl)gl.material.opacity=.35*(1-clamp01((e.t-.3)/1.4));return e.t<4})};
 const tipPos=(w,t)=>{const C=me.pos;if(w.mode===1){const a=w.a0+(t-1.0)*5.2,r=1.2+(R-1.2)*ease(clamp01((t-.95)/.35))+Math.sin(t*9+w.a0*3)*.25;return K.V(C.x+Math.cos(a)*r,3.15+Math.sin(t*7+w.a0)*.25+(w.a0%1.6)*.15,C.z+Math.sin(a)*r)}
  return w.T.clone()};
 const route=(w,tp)=>{const B=back(),C=me.pos,dir=tp.clone().sub(C).setY(0);const L=dir.length();dir.normalize();const W0=B.clone().addScaledVector(g,-.35).add(K.V(0,.95,0)).addScaledVector(dir,.1);
  const W1=C.clone().setY(2.75).addScaledVector(dir,Math.min(.9,L*.35));const W2=C.clone().setY(Math.max(tp.y+.4,3.0)).addScaledVector(dir,L*.62);return L>1.4?[B,W0,W1,W2,tp]:[B,W0,tp]};
 let tPrev=0;K.at(.6,()=>{W.forEach(w=>{w.g.visible=true;K.s.scene.add(w.g)});K.add(K.group(),(e)=>{const t=.6+e.t;
  W.forEach((w,i)=>{if(t<1.0){w.grow=ease(clamp01((t-.6-i*.02)/.38));const C=me.pos,a=w.a0;w.T=C.clone().add(K.V(Math.cos(a)*1.3,3.0+Math.sin(t*6+i)*.2,Math.sin(a)*1.3));w.mode=0}
   else if(w.mode===0&&t<1.95)w.mode=1;
   if(w.mode===1&&t>=1.95&&!w.down){w.mode=2;w.T=tipPos({mode:1,a0:w.a0},t)}
   const tp=w.mode===1?tipPos(w,t):w.T;MZ.layPts(K,w.g,route(w,tp),Math.max(.02,w.grow))});
  // cords cut where a sweeping whip crosses a lantern's bearing at its reach
  if(t>1.2&&t<1.95)lan.forEach(l=>{if(l.cut)return;for(const w of W){const a1=w.a0+(t-1.0)*5.2,a0=w.a0+(tPrev-1.0)*5.2;const d=((l.ph-a0)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);if(d<=a1-a0+1e-4){cutLantern(l);break}}});tPrev=t;
  return t<3.1})});
 // the whips come down one after another on the hero's sword
 const guard={crouch:.2,lean:.08,look:.1,aR:-1.25,aRz:-.4,aRf:-.65,aL:-1.25,aLz:.4,aLf:-.65};brace(K,foe,1.0,.35,guard,1.6);
 let Fp=A.clone();const hitPt=()=>foe.pos.clone().setY(0).add(K.V(0,h*.58,0)).addScaledVector(g,-.42);
 [2.0,2.16,2.32,2.48].forEach((tH,k)=>{const w=W[(k*3)%N];w.down=1;const tS=tH-.16;
  K.at(tS,()=>{const t0=tipPos({mode:1,a0:w.a0},tS);w.mode=2;K.add(K.group(),(e)=>{const u=clamp01(e.t/.16);const top=me.pos.clone().setY(3.6).addScaledVector(g,1.6),hp=hitPt();
    if(u<1){const q=new T.QuadraticBezierCurve3(t0,top,hp);w.T=q.getPoint(ease(u))}else{const r=clamp01((e.t-.16)/.5);w.T=hp.clone().lerp(me.pos.clone().setY(2.9).addScaledVector(g,.8),ease(r));w.grow=1-.0*r}
    return e.t<.7})});
  K.at(tH,()=>{const p=hitPt();for(let i=0;i<5;i++){const s=K.box(.03,.03,.03,i%2?0xfff0c0:0xffc060);s.castShadow=false;s.position.copy(p);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2).addScaledVector(g,-1.2);K.add(s,(e)=>{s.position.addScaledVector(v,1/60);v.y-=.15;return e.t<.3})}
   K.impact(.03+k*.01,1.1);const p0=foe.pos.clone(),p1=p0.clone().addScaledVector(g,.13+k*.03);carry(K,foe,0,.1,u=>p0.clone().lerp(p1,easeOut(u)));K.dust(foe.pos.clone().setY(.04),3,.18,0x8a6a48,.5);
   foe.pose.lean=-.05-k*.06;foe.pose.crouch=.2+k*.06})});
 // the fourth one beats the guard down: one knee to the boards, sword point down, head bowed
 const kneel={crouch:.5,lean:.15,look:-.2,aR:-.55,aRz:-.15,aRf:-.5,aL:-.45,aLz:.2,aLf:-.6,lL:-1.05,lR:.45};brace(K,foe,2.55,.25,kneel,4);
 K.at(2.56,()=>{K.dust(foe.pos.clone().setY(.04),5,.25,0x8a6a48,.7);cracks(K,foe.pos.clone().addScaledVector(g,-.05),3,.5,0x3a2414)});
 // the whips slide back into him; he walks up
 K.at(2.6,()=>W.forEach((w,i)=>{const g0=w.grow;K.add(K.group(),(e)=>{w.grow=g0*(1-ease(clamp01((e.t-i*.02)/.45)));if(w.grow<.03)w.g.visible=false;return e.t<.5})}));
 K.at(3.12,()=>W.forEach(w=>{w.g.visible=false}));
 K.at(2.85,()=>{const p0=me.pos.clone().setY(0),F=foe.pos.clone().setY(0).addScaledVector(g,-.74);carry(K,me,0,.55,k=>{const p=p0.clone().lerp(F,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*3))*.02;return p})});
 // the fingertip on the forehead, and the blood going in
 const hd=()=>{const b=foe.b&&foe.b.head;if(b){b.updateMatrixWorld(true);return b.getWorldPosition(K.V()).add(K.V(0,.06,0))}return foe.pos.clone().add(K.V(0,h*.6,0))};
 K.at(3.78,()=>{const P=hd().addScaledVector(g,-.11);const dot=K.box(.035,.035,.035,0x7a0010);dot.castShadow=false;dot.position.copy(P);K.add(dot,(e)=>{dot.position.copy(hd().addScaledVector(g,-.11));return e.t<1.1})});
 K.at(3.8,()=>{const hb=foe.b&&foe.b.head,bd=foe.b&&foe.b.body||foe.o;const C=hd();
  for(let i=0;i<14;i++)K.at(i*.06,()=>{const par=i<7?hb||bd:bd;const a=(i/7)*Math.PI*2+Math.random()*.4;const c=i<7?hd():K.chest(foe).add(K.V(0,.1,0));const side=K.V(g.z,0,-g.x);
   const p=c.clone().addScaledVector(g,i<7?-.1:-.13).addScaledVector(side,Math.cos(a)*(i<7?.04:.1)).add(K.V(0,Math.sin(a)*(i<7?.05:.12),0));const v=K.box(.012,.012,.012,0x5a0010);v.castShadow=false;v.position.copy(p);K.s.scene.add(v);
   v.lookAt(p.clone().addScaledVector(side,Math.cos(a)).add(K.V(0,Math.sin(a),0)));par.attach(v);K.add(K.group(),(e)=>{v.scale.z=1+(i<7?7:11)*ease(clamp01(e.t/.6));return e.t<.7})});
  // the skin darkens as it spreads
  const mats=[];foe.o.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)&&m.material.color){m.material=safeMat(m.material);m.material.userData.own=true;mats.push([m.material,m.material.color.clone()])}});const dk=new T.Color(0x3a0a12);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.0)*.32;mats.forEach(([m,c])=>m.color.copy(c).lerp(dk,k));return e.t<1.05})});
 for(let i=0;i<12;i++)K.at(3.9+i*.08,()=>{foe.pose.twist=(i%2?.1:-.1)*(1-i/14);foe.pose.lean=.15+(i%3)*.05;foe.pose.aR=-.55+(i%2?.25:-.15);foe.pose.aL=-.45+(i%2?-.2:.2)});
 K.at(4.9,()=>{const p0=me.pos.clone().setY(0),F=p0.clone().addScaledVector(g,-.45);carry(K,me,0,.4,k=>p0.clone().lerp(F,ease(k)))});
 K.at(4.95,()=>{foe.flags.hold=K.now()+30;K.pose(foe,{crouch:.45,lean:-.1,look:.25,aR:-.2,aRz:.2,aRf:-.2,aL:-.2,aLz:-.2,aLf:-.2,twist:0},.15)});
 topple(K,foe,5.1,g.clone(),.6,{ang:Math.PI/2-.08,sink:-.12,dust:6,dcol:0x8a6a48,shake:.05,amp:1.1});
 return 6.6};
// Father: his chamber under Central (the Promised Day). He taps one foot and the great circle in the floor wakes; the
// hero claps and slams both palms down and nothing happens - Father has shut off alchemy in the room. The stone round
// the hero's feet turns soft and climbs their shins, setting hard. Then Father lowers one open hand, slowly, and the
// pressure follows it: the hero is forced to their knees, the floor dishes in a ring round them and cracks, and they
// are pressed flat into the hollow. He lets the hand fall to his side and turns away
FIN.father=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),h=foe.h||1.7,ALC=0x8ad0ff,RED=0xd8202a,STN=[0x524e4a,0x4a4644,0x5a5652];me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.sinkOK=1;foe.flags.hold=K.now()+12;
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),yawM=Math.atan2(g.x,g.z),yawF=Math.atan2(-g.x,-g.z);
 const turn=(f,y1,d)=>{const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/d));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})};
 const S=A.clone().addScaledVector(g,-2.6);
 // he walks to his place, calm, and faces the hero
 K.at(.05,()=>{const p0=me.pos.clone().setY(0),D=p0.distanceTo(S);turn(me,yawM,.3);carry(K,me,0,Math.max(.3,D*.2),k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*Math.max(2,Math.round(D/.7))))*.02;return p})});
 K.at(.05,()=>turn(foe,yawF,.3));
 TJswing(K,me,[[0,{}],[.55,{lean:-.04,look:-.05,aR:.05,aRz:.1,aL:.05,aLz:-.1}],[.7,{lean:-.04,lL:-.35,aR:.05,aRz:.1}],[.85,{lean:-.02,lL:0}],[1.6,{lean:0,look:.05}],
  [2.35,{lean:.02,look:.1,aR:-1.45,aRz:.05,aRf:-.1}],[2.6,{lean:.02,look:.1,aR:-1.5,aRz:.05,aRf:-.15}],[3.9,{lean:.12,look:.2,aR:-.75,aRz:.05,aRf:-.15}],[4.6,{lean:.08,look:.15,aR:-.25,aRz:.08,aRf:-.1}],[5.2,{lean:0,look:0,aR:.05,aRz:.1,aRf:-.1}]],{hold:6.5,rate:16});
 // the foot tap wakes the floor's great circle: a thin crackle runs from his heel, the red lines brighten softly
 const gc=(()=>{const w=ST().world;let r=null;w.traverse(o=>{if(!r&&o.userData.tag==='gcircle')r=o});return r})();
 K.at(.78,()=>{const P=me.pos.clone().setY(.03);S3.ed.zap(K,P,.35,4,RED,.2);K.dust(P,3,.15,0x6a6662,.4);
  if(gc){const ms=[];gc.traverse(m=>{if(m.material&&m.material.opacity!=null){m.material=safeMat(m.material);m.material.userData.own=true;ms.push([m.material,m.material.opacity])}});
   K.add(K.group(),(e)=>{const k=clamp01(e.t/.8)*(1-clamp01((e.t-4.6)/.8));ms.forEach(([m,o])=>m.opacity=o+(.95-o)*k);return e.t<5.5})}});
 // the hero's clap and palms to the floor: a weak blue fizz, then nothing
 const clap={crouch:.1,lean:.05,look:0,aR:-1.25,aRz:-.62,aRf:-.95,aL:-1.25,aLz:.62,aLf:-.95};const slam={crouch:.55,lean:.75,look:-.2,aR:-.35,aRz:-.12,aRf:-.1,aL:-.35,aLz:.12,aLf:-.1,lL:-.7,lR:.35};
 brace(K,foe,.75,.18,clap,.12);brace(K,foe,1.07,.15,slam,.5);
 K.at(1.22,()=>{const P=foe.pos.clone().addScaledVector(g,-.42).setY(.03);S3.ed.zap(K,P,.22,3,ALC,.12);K.dust(P,2,.12,0x6a6662,.3)});
 // nothing happens: they look at their hands and start to rise
 brace(K,foe,1.55,.3,{crouch:.35,lean:.3,look:.1,aR:-.9,aRz:-.2,aRf:-.9,aL:-.9,aLz:.2,aLf:-.9,lL:-.35,lR:.2},.3);
 // the stone round their feet goes soft and climbs their shins, then sets
 const shins=[];K.at(1.75,()=>{const P=foe.pos.clone().setY(0),sd=K.V(g.z,0,-g.x);for(let i=0;i<9;i++){const a=i/9*Math.PI*2,rr=.2+(i%2)*.05;const w=.16+Math.random()*.08,hh=.3+Math.random()*.16;
   const m=K.box(w,hh,w*.9,STN[i%3],0,0,0);m.castShadow=true;m.position.set(P.x+Math.cos(a)*rr,-hh/2,P.z+Math.sin(a)*rr);m.rotation.set((Math.random()-.5)*.25,a,(Math.random()-.5)*.25);const d0=i*.03;shins.push(m);
   K.add(m,(e)=>{const k=easeOut(clamp01((e.t-d0)/.45));m.position.y=-hh/2+hh*.95*k;return true})}
  K.dust(P.clone().setY(.04),5,.25,0x6a6662,.6);cracks(K,P,4,.45,0x1a1816)});
 for(let i=0;i<6;i++)K.at(2.0+i*.07,()=>{foe.pose.twist=(i%2?.12:-.12);foe.pose.lean=.15+(i%2)*.06});
 // the hand comes down and the pressure with it: knees, then flat
 const kneel={crouch:.55,lean:.25,look:-.25,aR:-.4,aRz:-.3,aRf:-.4,aL:-.4,aLz:.3,aLf:-.4,lL:-1.05,lR:.45,twist:0};brace(K,foe,2.75,.35,kneel,1);
 let dish=null;K.at(2.7,()=>{const P=foe.pos.clone().setY(0);K.flatRing(P.clone().setY(.04),0x8a8680,1.2,.5,.4)});
 K.at(3.1,()=>{const P=foe.pos.clone().setY(0);crater(K,P,1.25,0x2a2826,STN,.5,.7);cracks(K,P,8,2.2,0x141210);K.impact(.05,2);K.dust(P.clone().setY(.05),10,.45,0x6a6662,1.2);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const v=K.V(Math.cos(a)*2.2,.1,Math.sin(a)*2.2);const d=K.box(.12,.06,.12,STN[i%3]);d.position.copy(P).add(K.V(Math.cos(a)*.9,.05,Math.sin(a)*.9));debris(K,d,v,K.V(Math.random()*3,0,Math.random()*3),{half:.03,dust:0})}});
 K.at(3.4,()=>{shins.forEach((m,i)=>{m.visible=false;{const k=0;const d=K.box(.07,.05,.07,STN[(i+k)%3]);d.position.copy(m.position).setY(.1);const a=Math.atan2(m.position.z-foe.pos.z,m.position.x-foe.pos.x);debris(K,d,K.V(Math.cos(a)*1.8,.7,Math.sin(a)*1.8),K.V(Math.random()*4,0,Math.random()*4),{half:.03,dust:0})}})});
 K.at(3.2,()=>{foe.flags.gone=1;foe.vel.set(0,0,0);K.pose(foe,{crouch:.6,lean:.95,look:.3,aR:-2.6,aRz:-.4,aRf:-.2,aL:-2.6,aLz:.4,aLf:-.2,lL:-1.1,lR:.4},.2);});
 K.at(3.55,()=>topple(K,foe,0,g.clone().negate(),.35,{ang:Math.PI/2-.02,sink:-.06,dust:7,dcol:0x6a6662,shake:.06,amp:1.4}));
 K.at(3.55,()=>K.pose(foe,{aR:-2.9,aRz:-.5,aRf:-.1,aL:-2.9,aLz:.5,aLf:-.1,lL:-.05,lR:.05,crouch:0,lean:0,look:.5},.35));K.at(4.0,()=>{foe.flags.sinkOK=0});
 // the circle dims, he turns away
 K.at(5.0,()=>turn(me,yawM+Math.PI*.75,.6));
 return 6.4};
// Garou: All Life Eradication Fist (One-Punch Man manga ch.165 - Cosmic Fear Mode Garou builds nuclear fission into his
// fist). If he isn't in Cosmic Fear Mode yet he drops into a crouch and the starry dark rushes up over him. Then he
// sinks into his stance, draws the right fist back to his hip and the fission builds in it - a hot white-gold core
// swelling inside his knuckles, motes of light pulled in. He crosses the ground in one bound and drives the straight
// right into the hero's chest: the fist detonates. A fireball swells out of the impact, a shock ring rolls across the
// floor, the hero is blown away tumbling and lands far off; the fireball lifts off the ground and boils up into a
// mushroom cloud on a pillar of smoke, its underside glowing orange, while Garou stands unmoved in the wash of it,
// white hair streaming. A scorched crater stays where the hero stood; the violet crystals near it shatter.
// Soft warm tints only (no white flash: photosensitivity), and the cloud fades out slowly.
FIN.garou=(K,me,foe)=>{const T=K.T,A0=foe.pos.clone().setY(0),h=foe.h||1.75;me.flags.hold=K.now()+9;foe.flags.fin=1;foe.flags.hold=K.now()+14;
 const cam=ST().cam;cam.updateMatrixWorld();const camR=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize();
 const M0=me.pos.clone().setY(0),d=A0.clone().sub(M0).setY(0).normalize(),yawG=Math.atan2(d.x,d.z);
 // the hero is blown out sideways across the screen (the fight axis runs toward the camera)
 const away=camR.clone().multiplyScalar(-1).addScaledVector(d,.35).normalize();
 // 1. Cosmic Fear Mode
 const first=me.fig!=='garou_cosmic';const T0=first?.95:.1;
 if(first){const o1=me.o;TJswing(K,me,[[0,{}],[.3,{crouch:.42,lean:.35,aR:-.6,aRz:-.5,aRf:-1.2,aL:-.6,aLz:.5,aLf:-1.2,look:-.3}],[.62,{crouch:.45,lean:.4,aR:-.6,aRz:-.5,aRf:-1.2,aL:-.6,aLz:.5,aLf:-1.2,look:-.35}]],{hold:.1,rate:22});
  for(let i=0;i<24;i++)K.at(.05+i*.022,()=>{if(me.o!==o1)return;const sp=K.glow(.05,i%3?0x2a2a6a:0x8a7aff,.85);sp.material=sp.material.clone();sp.material.userData.own=true;sp.castShadow=false;const a=Math.random()*6.28,r=.6+Math.random()*.5;sp.position.copy(me.pos).add(K.V(Math.cos(a)*r,.05,Math.sin(a)*r));
   K.add(sp,(e,dt)=>{sp.position.lerp(K.chest(me),dt*4);sp.position.y+=dt*.8;sp.material.opacity=.85*(1-e.t/.5);return e.t<.5})});
  K.at(.62,()=>{K.setFig(me,'garou_cosmic');me.o.rotation.y=yawG;const c=K.chest(me);K.ring(c,0x6a5ad8,1.2,.4,.7);K.impact(.1,2);K.dust(me.pos,8,.4,0x2a2440,1.1)})}
 else K.at(.02,()=>{me.o.rotation.y=yawG});
 // 2. the stance and the fission building in the right fist
 TJswing(K,me,[[0,{}],[T0+.25,{crouch:.4,lean:.1,twist:.35,aR:-.35,aRz:.35,aRf:-1.6,aL:-1.2,aLz:-.05,aLf:-.25,lL:-.6,lR:.45,look:.05}],[T0+1.05,{crouch:.42,lean:.12,twist:.42,aR:-.3,aRz:.4,aRf:-1.7,aL:-1.25,aLz:-.05,aLf:-.2,lL:-.62,lR:.45,look:.08}],
  // the bound (legs tucked), then the straight right, the whole body behind it
  [T0+1.2,{crouch:.15,lean:.3,twist:.4,lL:-.9,lR:-.3,aR:-.3,aRz:.4,aRf:-1.7,aL:-1.2,aLf:-.3}],[T0+1.42,{crouch:.2,lean:.25,twist:.45,lL:-.5,lR:.35,aR:-.3,aRz:.4,aRf:-1.7}],
  [T0+1.5,{crouch:.25,lean:.35,twist:-.45,aR:-1.6,aRz:-.05,aRf:0,aL:-.3,aLz:-.25,aLf:-1.3,lL:-.6,lR:.5},'snap'],[T0+2.4,{crouch:.25,lean:.3,twist:-.4,aR:-1.55,aRz:-.05,aRf:0,aL:-.3,aLz:-.25,aLf:-1.3,lL:-.6,lR:.5}],
  // he straightens and stands in the wash of the blast, hair streaming
  [T0+3.2,{crouch:.05,lean:-.05,twist:0,aR:-.15,aRz:.15,aRf:-.3,aL:-.15,aLz:-.15,aLf:-.3,lL:0,lR:0,look:.15}],[T0+6,{crouch:.05,lean:-.05,look:.15}]],{hold:T0+6.2,rate:18});
 let core=null,halo=null;const fist=()=>K.hand(me,'aR',.04);
 K.at(T0+.3,()=>{core=K.glow(.06,0xfff2c8,.95);halo=K.glow(.14,0xffa040,.45);halo.material=halo.material.clone();halo.material.userData.own=true;core.castShadow=halo.castShadow=false;core.scale.setScalar(.2);halo.scale.setScalar(.2);
  K.add(core,(e)=>{if(core.userData.done)return false;const k=clamp01(e.t/1.1);const P=fist();core.position.copy(P);halo.position.copy(P);core.scale.setScalar(.2+.9*k+Math.sin(e.t*30)*.04);halo.scale.setScalar(.3+1.3*k+Math.sin(e.t*17)*.08);halo.material.opacity=.3+.2*k;return true});K.add(halo,()=>!core.userData.done);
  K.lamp(0xffa850,(e)=>!core.userData.done&&e.t<3&&[fist(),.15+.35*clamp01(e.t/1.1)],2.5)});
 for(let i=0;i<16;i++)K.at(T0+.35+i*.05,()=>{const P=fist(),a=Math.random()*6.28,b=Math.random()*3,r=.6+Math.random()*.4;const m=K.glow(.025,i%2?0xffe0a0:0xffb060,.9);m.material=m.material.clone();m.material.userData.own=true;m.castShadow=false;m.position.copy(P).add(K.V(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r*.6,Math.sin(a)*Math.cos(b)*r));
  K.add(m,(e,dt)=>{m.position.lerp(fist(),Math.min(1,dt*7));m.material.opacity=.9*(1-e.t/.35);return e.t<.35})});
 // the hero sees it coming: brace, guard up
 brace(K,foe,T0+.6,.3,{crouch:.2,lean:-.05,look:.1,aR:-1.5,aRz:-.45,aRf:-1.4,aL:-1.5,aLz:.45,aLf:-1.4,lL:-.35,lR:.3},.8);
 // 3. the bound in
 const S=A0.clone().addScaledVector(d,-.95);
 K.at(T0+1.1,()=>{const p0=me.pos.clone().setY(0);carry(K,me,0,.34,k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.sin(k*Math.PI)*.5;return p})});
 // 4. impact: the fist detonates
 const HIT=T0+1.5,C=A0.clone().setY(1.0);
 K.at(HIT,()=>{if(core)core.userData.done=1;K.impact(.3,4.6);
  // fireball: layered shells, white-gold core inside orange inside a dark smoky skin, swelling and slowing
  const FB=K.group();FB.position.copy(C);K.add(FB,()=>true);const sh=[[0xfff0c0,.85,1.0],[0xffa040,.7,1.25],[0xd8502a,.55,1.5],[0x3a2a26,.45,1.75]].map(([c,o,s])=>{const m=new T.Mesh(new T.IcosahedronGeometry(1,2),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.material.userData.own=true;m.castShadow=false;m.userData.o=o;m.userData.s=s;m.scale.setScalar(.05);FB.add(m);return m});
  FB.userData.shells=sh;
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.7)),R=.2+2.4*k;sh.forEach((m,i)=>{const w=Math.sin(e.t*9+i)*.04;m.scale.set(R*m.userData.s*(1+w),R*m.userData.s*(.92-w),R*m.userData.s*(1+w));m.rotation.y+=.01*(i+1)});
   // the hot core cools as it grows: white-gold fades into the orange
   sh[0].material.opacity=sh[0].userData.o*(1-clamp01((e.t-.3)/1.2));return e.t<1.6});
  K.lamp(0xff9a40,(e)=>e.t<3.5&&[C.clone().setY(2),e.t<.25?e.t/.25*.7:.7*(1-(e.t-.25)/3.25)],7);
  // the shock ring along the floor, dust thrown out in a ring
  K.flatRing(A0.clone().setY(.05),0xffd8a0,7,.7,.8);K.flatRing(A0.clone().setY(.04),0x6a5048,9,1.1,.6);
  for(let i=0;i<14;i++){const a=i/14*6.28;K.at(.05+i*.01,()=>K.dust(A0.clone().add(K.V(Math.cos(a)*2.4,.08,Math.sin(a)*2.4)),2,.4,0x5a4a44,1))}
  crater(K,A0,1.9,0x2a1e1a,[0x3a3238,0x4a4048,0x2e262a],1.2,.35);cracks(K,A0,10,3.2,0x120e0c);
  // crystal clusters caught in the blast burst apart
  ST().world.children.forEach(o=>{if(o.userData.tag!=='crystal'||o.userData.gone)return;const dd=o.position.clone().setY(0).distanceTo(A0);if(dd>5.5)return;o.userData.gone=1;K.at(dd*.06,()=>{o.matrixAutoUpdate=true;o.updateMatrixWorld(true);
   o.children.slice().forEach((c,i)=>{const wp=c.getWorldPosition(K.V());c.visible=false;for(let k=0;k<3;k++){const col=i%2?0x9a6aff:0xc8a8ff;const sp=K.box(.07+Math.random()*.06,.12+Math.random()*.12,.07,col);sp.material=K.BM(col,.92);sp.material.userData.own=true;sp.position.copy(wp).add(K.V(0,(k-1)*.12,0));
    const out=wp.clone().sub(A0).setY(0).normalize();debris(K,sp,out.multiplyScalar(2.4).add(K.V(0,1.4+Math.random(),0)),K.V(Math.random()*8,Math.random()*8,0),{half:.05,dust:0})}})})});
  blastWorld&&blastWorld(K,A0,4.5,9)});
 // 5. the hero is blown away, tumbling, and comes down far off on their back
 const LAND=A0.clone().addScaledVector(away,5.2);
 K.at(HIT+.02,()=>{const p0=foe.pos.clone();fly(K,foe,0,.75,arc(p0.clone().setY(1),LAND.clone().setY(.12),1.6),{spin:-7,lie:1,land:(p)=>{K.impact(.08,1.6);K.dust(p.clone().setY(.06),6,.3,0x4a4048,.9);K.scorch(p.clone().setY(.03),.7,0x2a201c,.5)}})});
 K.at(HIT+.02,()=>{foe.o.rotation.y=Math.atan2(-away.x,-away.z)});
 K.at(HIT+1.0,()=>K.add(K.group(),(e)=>{Object.assign(foe.pose,{crouch:0,lean:0,look:.2,aR:-.25,aRz:.7,aRf:-.3,aL:-.3,aLz:-.8,aLf:-.4,lL:-.2,lR:.15});return e.t<8}));
 // 6. the mushroom cloud: the fireball lifts on a pillar of smoke and spreads into a rolling cap with an orange underside
 K.at(HIT+.9,()=>{const T2=K.T,base=A0.clone();const cap=K.group(),stem=K.group();cap.position.copy(C);K.add(cap,()=>true);K.add(stem,()=>true);stem.position.copy(base);
  const puff=(r,c,o)=>{const m=new T2.Mesh(new T2.IcosahedronGeometry(1,1),new T2.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.material.userData.own=true;m.castShadow=false;m.scale.setScalar(r);m.userData.o=o;return m};
  // cap: a torus of rolling puffs (the doughnut), darker on top, glowing orange beneath, with a dome in the middle
  const P=[];for(let i=0;i<16;i++){const a=i/16*6.28;const top=puff(.7,0x5a4a46,.8),und=puff(.55,0xff8a3a,.6);top.userData.a=a;und.userData.a=a;cap.add(top,und);P.push([top,und])}
  const dome=puff(1.1,0x6a5652,.8);cap.add(dome);
  // stem: a column of puffs, wider at the foot, a skirt ring of dust round the base
  const ST2=[];for(let i=0;i<9;i++){const m=puff(.5,i<2?0x6a5048:0x7a6660,.75);stem.add(m);ST2.push(m)}const skirt=[];for(let i=0;i<12;i++){const m=puff(.6,0x6a5a54,.6);m.userData.a=i/12*6.28;stem.add(m);skirt.push(m)}
  const FB=cap.parent?null:null;
  K.add(K.group(),(e)=>{const t=e.t,rise=easeOut(clamp01(t/3)),Hc=1.0+9*rise,R=1.2+2.4*easeOut(clamp01(t/2.6)),fade=1-clamp01((t-4.5)/3);
   cap.position.set(base.x,Hc,base.z);cap.rotation.y+=.004;
   P.forEach(([top,und],i)=>{const a=top.userData.a,roll=t*1.6+i;top.position.set(Math.cos(a)*R,.25+Math.sin(roll)*.12,Math.sin(a)*R);top.scale.setScalar((.6+.5*rise)*(1+Math.sin(roll)*.08));top.material.opacity=.8*fade;
    und.position.set(Math.cos(a)*R*.85,-.35,Math.sin(a)*R*.85);und.scale.setScalar(.5+.35*rise);und.material.opacity=.6*fade*(1-clamp01((t-1.5)/3))});
   dome.position.y=.5;dome.scale.set(R*.85,R*.6,R*.85);dome.material.opacity=.8*fade;
   ST2.forEach((m,i)=>{const u=i/8;m.position.set(Math.sin(t*1.3+i)*.08,u*(Hc-.6),Math.cos(t*1.1+i)*.08);m.scale.setScalar((.75-.35*u)*(.6+.4*rise));m.material.opacity=.75*fade*(u*Hc<Hc?1:0)});
   skirt.forEach((m)=>{const a=m.userData.a,r=1.2+2.6*easeOut(clamp01(t/2));m.position.set(Math.cos(a)*r,.3,Math.sin(a)*r);m.scale.setScalar(.6+.3*rise);m.material.opacity=.6*fade*(1-clamp01(t/5))});
   return t<7.5});
  // the old fireball shells fade as the cloud takes over
  K.add(K.group(),(e)=>{ST().fxRoot.children.forEach(o=>{if(o.userData.shells)o.userData.shells.forEach(m=>{m.material.opacity=Math.max(0,m.material.opacity-.03)})});return e.t<1.2})});
 // the camera pulls back to take in the cloud
 camZoom(K,HIT+.6,1.9,1.8,.85);
 // the blast front shoves Garou back too: he skids two metres on his heels, leaving grooves, arm up across his face,
 // then straightens in the wash of it (he doesn't stand inside the cloud's stem)
 K.at(HIT+.06,()=>{const p0=me.pos.clone().setY(0),p1=p0.clone().addScaledVector(d,-2.2);carry(K,me,0,.55,k=>p0.clone().lerp(p1,easeOut(k)));
  for(let i=0;i<6;i++)K.at(i*.08,()=>{for(const sg of [-1,1]){const g=K.box(.07,.012,.22,0x1a1416);g.castShadow=false;g.position.copy(me.pos).addScaledVector(K.V(d.z,0,-d.x),sg*.12).setY(.045);g.rotation.y=yawG;K.add(g,()=>true)}K.dust(me.pos.clone().setY(.05),1,.15,0x4a4048,.5)})});
 brace(K,me,HIT+.06,.12,{crouch:.35,lean:.25,twist:0,aR:-1.6,aRz:-.7,aRf:-1.5,aL:-.4,aLz:-.2,aLf:-.6,lL:-.7,lR:.5,look:-.1},.6);
 // Garou's white hair streams in the blast wind
 K.at(HIT+.05,()=>{const hd=me.b&&me.b.head;if(!hd)return;const hr=hd.children.filter(c=>c.isMesh&&c.material&&c.material.color&&c.material.color.getHex()>0xd0d0d0);K.add(K.group(),(e)=>{hr.forEach((c,i)=>{c.rotation.x=Math.sin(e.t*22+i)*.08*(1-clamp01(e.t/2.5))});return e.t<2.5})});
 return HIT+6.2};
// Makima: the shrine courtyard. Denji revs up and charges her across the flagstones; she lifts one finger and says
// sit, and the order takes his body away from him mid-stride. He skids, his knees slam down and crack the stones, his
// saw-arms are forced down and grind grooves into the paving, and then his head is pressed down into a bow at her
// feet. She walks up, pats his head like a good dog, and when she lets go he tips over on his side and stays there
FIN.makima=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),h=foe.h||1.75,STN=[0x76726a,0x6e6a62,0x7c786e];me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+12;
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),sd=K.V(g.z,0,-g.x),yawM=Math.atan2(g.x,g.z),yawF=Math.atan2(-g.x,-g.z);
 const turn=(f,y1,dd)=>{const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/dd));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})};
 const S=A.clone().addScaledVector(g,-4.2);
 K.at(.05,()=>{const p0=me.pos.clone().setY(0),D=p0.distanceTo(S);turn(me,yawM,.3);carry(K,me,0,Math.max(.3,D*.2),k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*Math.max(2,Math.round(D/.7))))*.02;return p})});
 K.at(.05,()=>turn(foe,yawF,.25));
 // the cord: Chainsaw Man
 K.at(.32,()=>{if(foe.fig!=='csm'&&K.setFig){K.setFig(foe,'csm');foe.o.rotation.y=yawF}const c=K.chest(foe);for(let i=0;i<8;i++)S3.tj.spray(K,c.clone().add(K.V(0,(Math.random()-.3)*.5,0)),i%2?0x9a1020:0x6a0a14,1);K.impact(.04,1.2)});
 // the charge, saws up
 const C=S.clone().addScaledVector(g,1.75);
 K.at(.62,()=>{foe.o.rotation.y=yawF;K.pose(foe,{lean:.35,crouch:.15,aR:-1.5,aRz:.2,aRf:-.5,aL:-1.5,aLz:-.2,aLf:-.5,look:.15},.12);const p0=foe.pos.clone().setY(0);
  carry(K,foe,0,.55,k=>{const p=p0.clone().lerp(C,k);p.y=Math.abs(Math.sin(k*Math.PI*4))*.08;return p},{tick:k=>{foe.pose.lL=Math.sin(k*Math.PI*4)*.7;foe.pose.lR=-Math.sin(k*Math.PI*4)*.7}})});
 for(let i=0;i<4;i++)K.at(.7+i*.14,()=>K.dust(foe.pos.clone().setY(.04),2,.12,0x9a968a,.35));
 // Makima: one finger raised - sit
 TJswing(K,me,[[0,{}],[.9,{look:.05}],[1.05,{look:.1,aR:-.9,aRz:.1,aRf:-.9}],[1.17,{look:.12,aR:-1.0,aRz:.1,aRf:-1.25},'out'],[2.6,{look:.12,aR:-1.0,aRz:.1,aRf:-1.25}],[2.9,{look:.2,aR:.05,aRz:.1,aRf:-.1}],
  [3.5,{look:.4,lean:.3,crouch:.1,aR:-1.35,aRz:-.4,aRf:-.35}],[4.3,{look:.4,lean:.3,crouch:.1,aR:-1.35,aRz:-.4,aRf:-.35}],[4.7,{look:.25,lean:.1,crouch:0,aR:.05,aRz:.1,aRf:-.1}],[5.2,{look:.2}]],{hold:6.5,rate:16});
 K.at(1.17,()=>{const P=K.hand(me,'aR',.12);const r=K.ring(P,0xf0c8a0,.18,.18,.25)});
 // the order lands: he skids, his body stops obeying him
 K.at(1.18,()=>{foe.flags.gone=1;const p0=foe.pos.clone().setY(0),p1=p0.clone().addScaledVector(g,.35);carry(K,foe,0,.22,k=>p0.clone().lerp(p1,easeOut(k)));K.pose(foe,{lean:-.15,crouch:.2,look:-.1,aR:-1.2,aRz:.3,aRf:-.3,aL:-1.2,aLz:-.3,aLf:-.3,lL:-.5,lR:.4},.1);
  for(let k=0;k<2;k++){const L=K.box(.06,.012,.4,0x5a564e);L.castShadow=false;L.position.copy(p0).addScaledVector(g,.2).addScaledVector(sd,(k-.5)*.22).setY(.042);L.rotation.y=yawM;K.add(L,()=>true)}});
 for(let i=0;i<5;i++)K.at(1.4+i*.06,()=>{foe.pose.twist=(i%2?.1:-.1);foe.pose.aR=-1.2+i*.06;foe.pose.aL=-1.2+i*.06});
 // knees down onto the stones: they crack
 const kneel={crouch:.55,lean:.2,look:-.1,aR:-.55,aRz:.25,aRf:-.3,aL:-.55,aLz:-.25,aLf:-.3,lL:-1.05,lR:.45,twist:0};brace(K,foe,1.72,.16,kneel,.4);
 K.at(1.88,()=>{const P=foe.pos.clone().setY(0);K.impact(.05,1.6);K.dust(P.clone().setY(.05),6,.3,0x9a968a,.7);cracks(K,P.clone().addScaledVector(g,.05),5,.8,0x3a3630);
  for(let i=0;i<4;i++){const s=K.box(.08,.03,.06,STN[i%3]);s.position.copy(P).add(K.V((Math.random()-.5)*.4,.06,(Math.random()-.5)*.4));const a=Math.random()*6.28;debris(K,s,K.V(Math.cos(a)*.7,.9,Math.sin(a)*.7),K.V(Math.random()*5,0,Math.random()*5),{half:.015,dust:0})}});
 // the saw-arms forced down into the paving: sparks and two grooves cut forward
 brace(K,foe,2.05,.2,{crouch:.55,lean:.45,look:-.3,aR:-.75,aRz:.15,aRf:-.1,aL:-.75,aLz:-.15,aLf:-.1,lL:-1.05,lR:.45},.3);
 for(let i=0;i<8;i++)K.at(2.25+i*.05,()=>{for(const sg of [-1,1]){const P=foe.pos.clone().addScaledVector(g,.45+i*.025).addScaledVector(sd,sg*.2).setY(.05);for(let k=0;k<2;k++){const s=K.box(.025,.025,.025,k?0xffd080:0xfff0c0);s.castShadow=false;s.position.copy(P);const v=K.V((Math.random()-.5)*1.2,1+Math.random(),(Math.random()-.5)*1.2).addScaledVector(g,-.8);K.add(s,(e)=>{s.position.addScaledVector(v,1/60);v.y-=.15;return e.t<.25})}
   if(i%2===0){const gr=K.box(.05,.012,.09,0x2a2620);gr.castShadow=false;gr.position.copy(P).setY(.052);gr.rotation.y=yawM;K.add(gr,()=>true)}}});
 // the bow: head pressed down to the stones at her feet
 brace(K,foe,2.75,.4,{crouch:.6,lean:1.15,look:-.2,aR:-.45,aRz:.25,aRf:-.2,aL:-.45,aLz:-.25,aLf:-.2,lL:-1.1,lR:.5},2);
 // she walks up to him
 K.at(2.85,()=>{const p0=me.pos.clone().setY(0),F=foe.pos.clone().setY(0).addScaledVector(g,-.55).addScaledVector(sd,-.85);const CQ=p0.clone().addScaledVector(sd,-1.4).addScaledVector(g,-.2);const HD=foe.pos.clone().setY(0).addScaledVector(g,-.55);const y1=Math.atan2(HD.x-F.x,HD.z-F.z),y0=me.o.rotation.y;
  const QC=new T.QuadraticBezierCurve3(p0.clone(),CQ,F.clone());carry(K,me,0,.7,k=>{const p=QC.getPoint(ease(k));p.y=Math.abs(Math.sin(k*Math.PI*2))*.02;return p},{tick:k=>{me.o.rotation.y=y0+(((y1-y0+3*Math.PI)%(2*Math.PI))-Math.PI)*ease(k)}})});
 // the pats
 for(let i=0;i<3;i++)K.at(3.6+i*.22,()=>{me.pose.aRf=-.25;K.at(.1,()=>{me.pose.aRf=-.35})});
 // kneeling and bowing, his knees are on the stones and the saws are dug into the paving: the ground clamp must not
 // lift him up onto his saw tips (the owner 12-11: Denji floated during this finisher)
 K.at(1.7,()=>{foe.flags.sinkOK=1;const y0=foe.pos.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/.2));foe.pos.y=lerp(y0,0,k);foe.o.position.y=foe.pos.y;return k<1})});
 // as he tips over the saw-arms go slack along his sides (not propping him up), and he lies on the stones
 K.at(4.8,()=>{K.pose(foe,{crouch:.5,lean:.9,look:-.1,aR:-1.3,aRz:.1,aRf:-.1,aL:-1.3,aLz:-.1,aLf:-.1},.2)});
 K.at(5.05,()=>{foe.flags.sinkOK=0;topple(K,foe,0,sd.clone(),.5,{ang:Math.PI/2-.1,sink:-.12,dust:5,dcol:0x9a968a,shake:.04,amp:1})});
 K.at(5.6,()=>K.add(K.group(),(e)=>{Object.assign(foe.pose,{crouch:.15,lean:.2,aR:-1.45,aRz:.1,aRf:-.1,aL:-1.45,aLz:-.1,aLf:-.1,lL:-.3,lR:.2});return e.t<6}));
 return 6.6};
// Aizen: Fake Karakura Town. Ichigo raises his Bankai overhead, the black reiatsu of a Getsuga gathering on the blade,
// flash-steps in and brings it down with everything he has - and Aizen stops it on one raised fingertip. The force
// has to go somewhere: the road cracks under Ichigo's feet and the split Getsuga tears two trenches past either side
// of Aizen. Ichigo strains against the finger; Aizen, unhurried, cuts him once from shoulder to hip with Kyoka
// Suigetsu. The Bankai falls from his hands and he goes down
FIN.aizen=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),h=foe.h||1.8;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+12;
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),sd=K.V(g.z,0,-g.x),yawM=Math.atan2(g.x,g.z),yawF=Math.atan2(-g.x,-g.z);
 const turn=(f,y1,dd)=>{const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/dd));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})};
 const S=A.clone().addScaledVector(g,-2.8),AF=S3.sai&&S3.sai.after;
 K.at(.05,()=>{const p0=me.pos.clone().setY(0),D=p0.distanceTo(S);turn(me,yawM,.3);carry(K,me,0,Math.max(.3,D*.2),k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*Math.max(2,Math.round(D/.7))))*.02;return p})});
 K.at(.05,()=>turn(foe,yawF,.25));
 // Ichigo: blade up overhead in both hands, black reiatsu streaming off it
 const UP={crouch:.15,lean:-.05,aR:-2.7,aRz:-.3,aRf:-.3,aL:-2.7,aLz:.3,aLf:-.3,sw:.2,look:.15};const DOWN={crouch:.25,lean:.2,aR:-1.9,aRz:-0,aRf:-.1,aL:-1.9,aLz:0,aLf:-.1,sw:-.1,look:.2};
 brace(K,foe,.3,.25,UP,.12);
 for(let i=0;i<14;i++)K.at(.35+i*.03,()=>{const tip=foe.b&&foe.b.blade?foe.b.blade.getWorldPosition(K.V()):K.head(foe).add(K.V(0,.6,0));const s=K.box(.05,.22,.05,i%3?0x0a0a0e:0x9a1020);s.castShadow=false;s.position.copy(tip).add(K.V((Math.random()-.5)*.25,0,(Math.random()-.5)*.25));K.add(s,(e)=>{s.position.y+=.025;s.scale.y=1+e.t*2;return e.t<.3})});
 const C=S.clone().addScaledVector(g,2.85);
 K.at(.62,()=>{const p0=foe.pos.clone().setY(0);K.dust(p0.clone().setY(.04),4,.2,0x8a8c92,.5);carry(K,foe,0,.1,k=>p0.clone().lerp(C,k),{tick:()=>{if(AF&&!foe._af2){foe._af2=1;AF(K,foe,.3,.4,.25)}}})});
 brace(K,foe,.72,.08,DOWN,.75);
 // Aizen: left hand up, one finger
 TJswing(K,me,[[0,{}],[.55,{look:.05,aL:-.6,aLz:-.1,aLf:-.4}],[.72,{look:.2,aL:-2.2,aLz:-.15,aLf:-.25},'out'],[1.75,{look:.2,aL:-2.2,aLz:-.15,aLf:-.25}],
  [1.95,{look:.15,twist:.3,aL:-1.85,aLz:-.15,aLf:-.25,aR:-2.3,aRz:.45,aRf:-.4,sw:-1.2}],[2.12,{look:.1,twist:-.35,lean:.12,aL:-1.5,aLz:-.15,aLf:-.3,aR:-.55,aRz:-.55,aRf:-.25,sw:.25},'snap'],
  [2.8,{look:.1,twist:-.25,lean:.08,aL:-.2,aLz:-.1,aLf:-.25,aR:-.5,aRz:-.4,aRf:-.3,sw:.2}],[3.2,{look:.08,twist:0,lean:0,aL:-.05,aLz:-.1,aLf:-.25,aR:-.25,aRz:.25,aRf:-.4,sw:.55}],[3.45,{aR:-.12,aRz:.1,aRf:-.35,sw:-.55}]],{hold:6.5,rate:20});
 // the stop
 K.at(.8,()=>{const P=K.hand(me,'aL',.12);K.impact(.08,2.8);K.ring(P,0xe8ecf4,.5,.3,.35);const B=foe.pos.clone().setY(0);cracks(K,B,7,1.6,0x2a2a30);K.dust(B.clone().setY(.05),8,.35,0x8a8c92,1.0);
  // the split Getsuga: two trenches torn past either side of Aizen, along the road behind him
  for(const sg of [-1,1]){for(let i=0;i<12;i++)K.at(i*.025,()=>{const p=S.clone().addScaledVector(sd,sg*(.75+i*.06)).addScaledVector(g,-(.3+i*.42));if(!onGround(K,p))return;const fu=K.box(.42-i*.012,.03,.5,0x18181c);fu.castShadow=false;fu.position.copy(p).setY(.016+i*.0003);fu.rotation.y=Math.atan2(g.x,g.z)+sg*.08;K.add(fu,()=>true);
    for(let k=0;k<3;k++){const t=K.box(.06,.3+Math.random()*.3,.06,k%2?0x0a0a0e:0x9a1020);t.castShadow=false;t.position.copy(p).setY(.15);K.add(t,(e)=>{t.position.y+=.02;t.scale.y=Math.max(.05,1-e.t*2.5);return e.t<.4})}
    if(i%3===0){chunks(K,p.clone().setY(.1),3,[0x5a5c62,0x4a4c52],2.2,.14,g.clone().negate());K.dust(p.clone().setY(.05),2,.2,0x8a8c92,.5)}})}});
 // straining against it
 for(let i=0;i<8;i++)K.at(.95+i*.08,()=>{foe.pose.twist=(i%2?.06:-.06);foe.pose.lean=.3+(i%2)*.04;foe.pose.crouch=.3+(i%3)*.02});
 // a flick of the finger: the blade is thrown up and back, Ichigo's guard wide open
 K.at(1.58,()=>{K.ring(K.hand(me,'aL',.12),0xe8ecf4,.3,.2,.25);});brace(K,foe,1.58,.1,{crouch:.15,lean:-.25,look:.3,aR:-2.75,aRz:-.15,aRf:-.4,aL:-2.75,aLz:.15,aLf:-.4,sw:.3},.4);
 // a flash step in, inside the long blade's reach
 K.at(1.8,()=>{const p0=me.pos.clone().setY(0),F=foe.pos.clone().setY(0).addScaledVector(g,-.95).addScaledVector(sd,.35);K.dust(p0.clone().setY(.04),3,.18,0x8a8c92,.4);carry(K,me,0,.12,k=>p0.clone().lerp(F,ease(k)),{tick:()=>{if(AF&&!me._af2){me._af2=1;AF(K,me,.3,.4,.25)}}})});
 // the cut: one stroke, shoulder to hip
 K.at(2.05,()=>{const c=K.chest(foe).addScaledVector(g,-.12);const arc=new T.Mesh(new T.TorusGeometry(.55,.02,3,18,Math.PI*.55),K.BM(0xf0f4ff,.8));arc.material.userData.own=true;arc.castShadow=false;arc.position.copy(c);arc.lookAt(c.clone().add(g));arc.rotateZ(-.4);
  K.add(arc,(e)=>{arc.material.opacity=.8*(1-clamp01(e.t/.3));return e.t<.3});K.impact(.05,1.6)});
 K.at(2.12,()=>{const c=K.chest(foe);for(let i=0;i<14;i++){const u=i/13;S3.tj.spray(K,c.clone().addScaledVector(sd,(u-.5)*.4).add(K.V(0,(.5-u)*.5,0)).addScaledVector(g,-.12),i%2?0x9a1020:0x7a0a18,1)}
  K.pose(foe,{crouch:.2,lean:-.2,look:.35,aR:-.9,aRz:.2,aRf:-.6,aL:-.5,aLz:.3,aLf:-.5,sw:.6},.12)});
 // his Bankai falls from his hands
 K.at(2.4,()=>{const b=foe.b;if(!b||!b.grip)return;b.grip.updateMatrixWorld(true);const cl=safeClone(b.grip);b.grip.matrixWorld.decompose(cl.position,cl.quaternion,cl.scale);b.grip.parent.remove(b.grip);b.grip=null;K.s.scene.add(cl);cl.traverse(m=>{m.matrixAutoUpdate=true});
  let vy=0,land=0;const q0=cl.quaternion.clone(),q1=new T.Quaternion().setFromEuler(new T.Euler(0,Math.atan2(sd.x,sd.z),Math.PI/2));K.add(cl,(e)=>{if(!land){vy-=9.8/60;cl.position.y+=vy/60;cl.position.addScaledVector(sd,.01);cl.quaternion.slerpQuaternions(q0,q1,clamp01(e.t/.45));if(cl.position.y<=.05){cl.position.y=.05;land=1;cl.quaternion.copy(q1);K.dust(cl.position.clone().setY(.04),3,.15,0x8a8c92,.4)}}return true})});
 kneelFall(K,foe,2.45,sd.clone().negate(),{kneel:.45,wait:.5});
 return 5.6};
// Shigaraki: the ruins of Deika City. Deku charges up One For All and throws a Smash; Shigaraki slips half a step
// aside and the punch's wind pressure tears off down the empty street. Inside the guard now, he takes Deku by the
// throat with four fingers, the little finger held off - the mall, but this time he lowers it. Decay runs out of the
// touch: grey cracks spread across Deku's skin and costume, flakes peel and fall, and the decay runs on through his
// feet into the ground in a crumbling ring. Shigaraki lets go and Deku folds to the dust
FIN.shig=(K,me,foe)=>{const T=K.T,A=foe.pos.clone().setY(0),h=foe.h||1.66,GRN=0x6aff8a;me.flags.hold=K.now()+8;foe.flags.fin=1;foe.flags.hold=K.now()+12;
 const cam=ST().cam;cam.updateMatrixWorld();const g=K.V().setFromMatrixColumn(cam.matrixWorld,0).setY(0).normalize().negate(),sd=K.V(g.z,0,-g.x),yawM=Math.atan2(g.x,g.z),yawF=Math.atan2(-g.x,-g.z);
 const turn=(f,y1,dd)=>{const r0=f.o.rotation.y;K.add(K.group(),(e)=>{const k=ease(clamp01(e.t/dd));f.o.rotation.y=r0+(((y1-r0+3*Math.PI)%(2*Math.PI))-Math.PI)*k;return k<1})};
 const S=A.clone().addScaledVector(g,-3.2);
 K.at(.05,()=>{const p0=me.pos.clone().setY(0),D=p0.distanceTo(S);turn(me,yawM,.3);carry(K,me,0,Math.max(.25,D*.18),k=>{const p=p0.clone().lerp(S,ease(k));p.y=Math.abs(Math.sin(k*Math.PI*Math.max(2,Math.round(D/.7))))*.02;return p})});
 K.at(.05,()=>turn(foe,yawF,.25));
 // Deku: One For All charging through him, right fist drawn back
 brace(K,foe,.22,.2,{crouch:.35,lean:.25,twist:.45,aR:.3,aRz:.2,aRf:-1.4,aL:-1.0,aLz:-.2,aLf:-.6,lL:-.5,lR:.35,look:.1},.15);
 for(let i=0;i<6;i++)K.at(.25+i*.06,()=>S3.ed.zap(K,K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.3)*.6,(Math.random()-.5)*.3)),.3,2,i%3?GRN:0xd83a2a,.14));
 // the dash and the Smash
 const C=S.clone().addScaledVector(g,.72);
 K.at(.55,()=>{const p0=foe.pos.clone().setY(0);K.dust(p0.clone().setY(.04),4,.2,0x9a948a,.5);carry(K,foe,0,.22,k=>{const p=p0.clone().lerp(C,easeOut(k));p.y=Math.sin(k*Math.PI)*.1;return p})});
 brace(K,foe,.66,.1,{crouch:.25,lean:.35,twist:-.4,aR:-1.6,aRz:-.05,aRf:0,aL:-.2,aLz:-.2,aLf:-.6,lL:-.6,lR:.45,look:.05},.5);
 // Shigaraki slips aside, unhurried
 K.at(.56,()=>{const p0=me.pos.clone().setY(0),p1=S.clone().addScaledVector(sd,-.5).addScaledVector(g,.15);carry(K,me,0,.2,k=>p0.clone().lerp(p1,easeOut(k)))});
 TJswing(K,me,[[0,{}],[.56,{lean:.2,crouch:.12,look:.1}],[.72,{lean:-.15,crouch:.15,twist:.35,look:.3}],[.95,{lean:.05,crouch:.08,twist:0,look:.2,aR:-.6,aRz:.1,aRf:-.4}],
  [1.08,{lean:.1,look:.15,aR:-1.45,aRz:-.4,aRf:-.12},'out'],[2.95,{lean:.1,look:.15,aR:-1.45,aRz:-.4,aRf:-.12}],[3.25,{lean:-.02,look:.3,aR:-.4,aRz:.1,aRf:-.5}],[3.8,{lean:.12,look:.2,aR:-.1,aRz:.1,aRf:-.3}]],{hold:6.5,rate:18});
 K.at(.8,()=>{const P=S.clone().addScaledVector(sd,-.5).addScaledVector(g,.15),D=C.clone().sub(P);turn(me,Math.atan2(D.x,D.z),.25)});
 // the missed Smash: its wind pressure rips on down the street
 K.at(.78,()=>{K.impact(.08,2.6);const P=foe.pos.clone().setY(0).addScaledVector(g,-.9);for(let i=0;i<10;i++)K.at(i*.035,()=>{const q=P.clone().addScaledVector(g,-i*.55);K.dust(q.clone().setY(.15+i*.03),3,.25+i*.03,0xb8b0a4,.6);if(i%2===0)pebbles(K,q.clone().setY(.05),3,[0x8a847a,0x7a746a],g.clone().negate(),2.2)});
  const r=K.ring(K.hand(foe,'aR',.1),0xd8f0e0,.4,.25,.3)});
 // four fingers at the throat
 const neck=()=>{const b=foe.b&&foe.b.head;if(b){b.updateMatrixWorld(true);return b.getWorldPosition(K.V()).add(K.V(0,-.16,0))}return foe.pos.clone().add(K.V(0,h*.82,0))};
 brace(K,foe,1.05,.15,{crouch:.1,lean:-.12,twist:-.5,look:.35,aR:-1.2,aRz:-.5,aRf:-.9,aL:-1.15,aLz:.55,aLf:-.9,lL:-.2,lR:.15},2);
 for(let i=0;i<8;i++)K.at(1.3+i*.09,()=>{foe.pose.twist=-.5+(i%2?.06:-.06);foe.pose.lean=-.12-(i%3)*.03});
 // the fifth finger: the decay runs out of the touch
 K.at(1.95,()=>{K.impact(.03,1);const hb=foe.b&&foe.b.head,bd=foe.b&&foe.b.body||foe.o;
  for(let i=0;i<22;i++)K.at(i*.04,()=>{const onHead=i<6,par=onHead?(hb||bd):bd;const c=onHead?neck().add(K.V(0,.12,0)):K.chest(foe).add(K.V(0,.2-i*.03,0));const a=Math.random()*6.28,rr=onHead?.1:.17;
   const p=c.clone().add(K.V(Math.cos(a)*rr,(Math.random()-.5)*.1,Math.sin(a)*rr));const v=K.box(.016,.016,.016,0x4a4640);v.castShadow=false;v.position.copy(p);K.s.scene.add(v);v.lookAt(p.clone().add(K.V((Math.random()-.5),-1,(Math.random()-.5))));par.attach(v);
   K.add(K.group(),(e)=>{v.scale.z=1+14*ease(clamp01(e.t/.5));return e.t<.55})});
  const mats=[];foe.o.traverse(m=>{if(m.isMesh&&m.material&&!Array.isArray(m.material)&&m.material.color){m.material=safeMat(m.material);m.material.userData.own=true;mats.push([m.material,m.material.color.clone()])}});const gr=new T.Color(0x8a847a);
  K.add(K.group(),(e)=>{const k=clamp01(e.t/1.0)*.55;mats.forEach(([m,c])=>m.color.copy(c).lerp(gr,k));return e.t<1.05})});
 // flakes peel off and fall
 for(let i=0;i<20;i++)K.at(2.1+i*.05,()=>{const c=K.chest(foe).add(K.V((Math.random()-.5)*.35,(Math.random()-.3)*.9,(Math.random()-.5)*.35));const f=K.box(.04,.008,.03,i%2?0x8a847a:0x2a3a2a);f.castShadow=false;f.position.copy(c);let vy=0;const dx=(Math.random()-.5)*.01;
  K.add(f,(e)=>{if(f.position.y>.02){vy-=.002;f.position.y+=vy;f.position.x+=dx;f.rotation.x+=.2;f.rotation.z+=.15}else f.position.y=.012;return e.t<4})});
 // and on through his feet into the ground: a crumbling ring spreading out
 K.at(2.35,()=>{const P=foe.pos.clone().setY(0);cracks(K,P,8,2.4,0x3a3630);K.scorch&&K.scorch(P.clone().setY(.02),1.6,0x5a554e,.7,40);
  for(let i=0;i<14;i++)K.at(.1+i*.05,()=>{const a=i/14*Math.PI*2,r=.5+i*.07;const q=P.clone().add(K.V(Math.cos(a)*r,0,Math.sin(a)*r));if(!onGround(K,q))return;K.dust(q.clone().setY(.05),2,.18,0xb8b0a4,.5);const s=K.box(.18,.06,.14,0x7a746a);s.position.copy(q).setY(.04);s.rotation.y=a;K.add(s,(e)=>{s.position.y=.04-.06*ease(clamp01(e.t/.8));return true})})});
 // released: he folds to the dust
 K.at(2.95,()=>{K.pose(foe,{twist:.2,lean:.1,aR:-.3,aRz:.2,aRf:-.4,aL:-.3,aLz:-.2,aLf:-.4,look:-.2},.2)});
 kneelFall(K,foe,3.05,sd.clone(),{kneel:.4,wait:.4,dcol:0x9a948a});
 return 5.6};
// Female Titan: the bite out of the air (the forest, Levi's squad). The hero fires their gear and swings up round her
// side for the nape; she twists, her head snaps round and her jaws close on them in mid-air. She shakes them once,
// then tosses her head and flings them away across the field, where they tumble and lie still; steam rolls off her.
FIN.ftitan=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),H=me.h||5.3;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.2,1.2,.9,.66);
 const LV=S3.lev,side=-1,mouthAt=()=>K.head(me).addScaledVector(f,.12*H/5).add(K.V(0,-.06*H,0));
 // where the hero will be when she bites: up beside her shoulder, a body-length out from her face
 const T=M0.clone().addScaledVector(sd,side*.12*H).addScaledVector(f,.3*H).setY(H*.74),off=K.V(0,(foe.h||1.8)*.55,0);
 if(LV){LV.zip(K,foe,T.clone().sub(off),.25,.8,{anchor:()=>M0.clone().addScaledVector(sd,side*.5).addScaledVector(f,.15*H).setY(H*.92),two:true,h:.5,extra:.05})}
 else carry(K,foe,.25,.8,k=>A.clone().lerp(T.clone().sub(off),ease(k)));
 K.at(.25,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:.35,crouch:.15,aR:-1.4,aRz:.3,aRf:-.6,aL:-1.4,aLz:-.3,aLf:-.6,lL:-.6,lR:.3,look:.2});return e.t<.8})});
 // she reads it: drops her weight, twists toward him and the head lunges round with the mouth open
 TJswing(K,me,[[0,{}],[.5,{crouch:.12,twist:side*-.15,look:.1}],[.85,{crouch:.22,twist:side*-.15,lean:.42,look:.45,aR:-1.1,aRz:.35,aRf:-.7,aL:-1.1,aLz:-.35,aLf:-.7}],[1.05,{crouch:.24,twist:side*-.18,lean:.5,look:.3,aR:-.9,aRz:.4,aRf:-.5,aL:-.9,aLz:-.4,aLf:-.5},'snap'],
  [1.6,{crouch:.2,twist:side*-.2,lean:.42,look:.32,aR:-.7,aRz:.4,aL:-.7,aLz:-.4}],[1.85,{crouch:.12,twist:side*.6,lean:.15,look:-.1,aR:-.3,aRz:.4,aL:-.5,aLz:-.5},'snap'],[2.6,{crouch:0,twist:0,lean:0,look:0,aR:.06,aRz:.3,aL:.06,aLz:-.3}]],{hold:2.6,rate:16});
 K.at(.8,()=>{if(me.b.jaw)me.b.jaw.visible=true});K.at(1.05,()=>{if(me.b.jaw)me.b.jaw.visible=false});K.at(1.9,()=>{if(me.b.jaw)me.b.jaw.visible=true});K.at(2.3,()=>{if(me.b.jaw)me.b.jaw.visible=false});
 // caught: held across the jaws, legs kicking, blood running
 let rel=null;K.at(1.05,()=>{K.impact(.12,2.2);K.add(K.group(),(e)=>{if(e.t>.82)return false;const m=mouthAt();const yw=Math.atan2(f.x,f.z)+Math.PI/2,ax=K.V(-Math.cos(yw),0,Math.sin(yw));foe.o.rotation.order='YXZ';foe.o.rotation.set(0,yw,Math.PI/2);const p=m.addScaledVector(ax,-(foe.h||1.6)*.55);p.y+=Math.sin(e.t*30)*.03*(e.t<.35?1:0);foe.pos.copy(p);foe.o.position.copy(p);foe.vel.set(0,0,0);
   Object.assign(foe.pose,{lean:.45,look:-.3,aR:-.6,aRz:.6,aRf:-.6,aL:-.6,aLz:-.6,aLf:-.6,lL:-.3+Math.sin(e.t*18)*.45,lR:.3-Math.sin(e.t*18)*.45});
   if(Math.random()<.25)S3.tj.spray(K,K.chest(foe),0x9a1020,1);rel=p.clone();return true})});
 // flung: the head whips round and lets go; a long tumbling arc out across the grass
 const L=M0.clone().addScaledVector(sd,-side*.55*H).addScaledVector(f,.32*H);
 K.at(1.87,()=>{foe.o.rotation.set(0,foe.o.rotation.y,0);const P0=rel||foe.pos.clone();toss(K,foe,0,.95,()=>[P0.clone(),P0.clone().lerp(L,.35).add(K.V(0,1.2,0)),P0.clone().lerp(L,.75).setY(H*.35),L.clone().setY(.12)],{roll:2.6,spin:.8,tick:()=>Object.assign(foe.pose,{lean:-.3,aR:-2.2,aRz:.9,aL:-2.0,aLz:-.9,lL:-.5,lR:.5})})});
 K.at(2.84,()=>{foe.o.rotation.order='YXZ';foe.o.rotation.set(Math.PI/2-.04,Math.atan2(sd.x,sd.z),0);foe.pos.copy(L).setY(.12);foe.o.position.copy(foe.pos);K.impact(.07,1.3);K.dust(L,7,.28,0x8a7a5a,.9);
  // a short skid on the grass, then still
  K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:0,look:-.2,aR:-2.3,aRz:.4,aL:-.5,aLz:-.5,lL:-.2,lR:.3});return e.t<6})});
 K.at(2.4,()=>{if(LV&&LV.steam)for(let i=0;i<3;i++)K.at(i*.35,()=>LV.steam(K,K.head(me).add(K.V(0,-.4*H/5,0)),4,.3))});
 return 4.4};

// Pure Titan: the abnormal's dive. It breaks into a lurching sprint, arms flapping, then throws itself full length at
// the hero; its hands slam the hero flat on their back and it skids on its belly to a stop beside them. It pushes
// itself up on its arms, grinning, steam curling off it, one hand still pinning the hero to the dirt.
FIN.ptitan_a=(K,me,foe)=>{const f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),H=me.h||4.5;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.2,1.35,.9,.7);
 const reach=H*.86,S=A.clone().addScaledVector(f,-reach).addScaledVector(sd,1.3),run=Math.max(.6,M0.distanceTo(S)/4.2);
 // the sprint: big loose strides, arms swinging wildly
 const keys=[[0,{lean:.25,look:.2}]];for(let i=0;i<6;i++){const t=.15+i*run/6;keys.push([t,{lean:.35,look:.25,lL:i%2?-.9:.6,lR:i%2?.6:-.9,aR:i%2?-1.8:.6,aRz:.4,aL:i%2?.6:-1.8,aLz:-.4,crouch:.1}])}
 keys.push([run+.15,{lean:.5,look:.4,crouch:.3,lL:-.6,lR:-.6,aR:-1.0,aL:-1.0}],[run+.45,{lean:0,look:.6,crouch:0,lL:.2,lR:.2,aR:-2.95,aRz:.25,aRf:0,aL:-2.95,aLz:-.25,aLf:0},'snap'],[run+1.6,{lean:0,look:.6,aR:-2.95,aRz:.25,aL:-2.95,aLz:-.25}],
  [run+2.3,{lean:0,look:.3,aR:-1.6,aRz:.2,aRf:-.2,aL:-2.9,aLz:-.25,crouch:.2}],[run+3.4,{lean:0,look:.2,aR:-1.6,aRz:.2,aL:-2.9,aLz:-.25,crouch:.2}]);
 TJswing(K,me,keys,{hold:run+3.4,rate:14});
 carry(K,me,.15,run,k=>{const p=M0.clone().lerp(S,k);p.y=Math.abs(Math.sin(k*Math.PI*3))*.12;return p});
 K.at(.15,()=>{for(let i=0;i<6;i++)K.at(i*run/6,()=>{K.dust(me.pos.clone().setY(.05),2,.25,0x8a7a5a,.8);K.impact(.03,.8)})});
 brace(K,foe,.4,.4,{crouch:.25,lean:-.1,look:.25,aR:-1.5,aRz:-.5,aRf:-1.2,aL:-1.5,aLz:.5,aLf:-1.2},.5);
 // the dive: it pitches forward about its feet and the whole body comes down flat, skidding a little
 const t1=.15+run+.1,dd=.42;K.at(t1,()=>{const o=me.o;o.rotation.order='YXZ';const y0=o.rotation.y;const p0=me.pos.clone();
  K.add(K.group(),(e)=>{const t=e.t;let a,sl=0;if(t<dd){const k=t/dd;a=(Math.PI/2-.06)*k*k;sl=.3*k}else if(t<dd+1.4){a=Math.PI/2-.06;sl=.3+.45*easeOut(clamp01((t-dd)/.35))}else{const k=ease(clamp01((t-dd-1.4)/1.0));a=(Math.PI/2-.06)*(1-k);sl=.75}
   o.rotation.set(a,y0,0);const p=p0.clone().addScaledVector(f,sl);p.y=t<dd?Math.sin((t/dd)*Math.PI)*.25:0;me.pos.copy(p);o.position.copy(p);me.vel.set(0,0,0);if(t>=dd+2.4){o.rotation.set(0,y0,0);return false}return true})});
 const tSlam=t1+dd;
 K.at(tSlam,()=>{K.impact(.2,3.2);K.dust(A,10,.35,0x8a7a5a,1.3);K.dust(S.clone().addScaledVector(f,reach*.5),8,.35,0x8a7a5a,1.1);K.flatRing(A.clone().setY(.06),0xd8ccb0,2.2,.45,.5);
  // the skid furrow it ploughs, and the dent the hero is pressed into
  for(let i=0;i<5;i++){const m=K.box(.5,.02,.35,0x5a4a34);m.position.copy(S).addScaledVector(f,reach*.35+i*.3).setY(.012);m.rotation.y=Math.atan2(f.x,f.z);m.castShadow=false;K.add(m,()=>true)}K.scorch(A.clone().setY(.03),.75,0x3a3024,.5,60)});
 // the hero is slammed down on their back under the hands
 K.at(tSlam-.04,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);const o=foe.o;o.rotation.order='YXZ';const y0=Math.atan2(-f.x,-f.z);const q0=o.rotation.x;
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.12));o.rotation.set(-(Math.PI/2-.04)*k,y0,0);foe.pos.copy(A).addScaledVector(f,.25*k).setY(.12*k);o.position.copy(foe.pos);Object.assign(foe.pose,{lean:0,look:.3,aR:-.4,aRz:1.0,aL:-.4,aLz:-1.0,lL:-.4*(1-k)+.1,lR:.3});return e.t<6})});
 K.at(tSlam+1.6,()=>{const ST2=S3.lev&&S3.lev.steam;if(ST2)for(let i=0;i<4;i++)K.at(i*.3,()=>ST2(K,K.chest(me),3,.3))});
 return tSlam+3.0};

// UMA Autumn: the claw that turns things into books (Autumn quest). It rears one pincer high and brings it down on the
// hero, closing on them; where it touched, the hero stiffens, pales to paper and folds in on themselves into a heavy
// bound book, loose pages whirling off; the book drops to the cobbles. Autumn lowers its skull over it and the book
// falls open, its pages turning on their own: it is reading.
FIN.umabeast=(K,me,foe)=>{const U=S3.uma,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),T=K.T;me.flags.hold=K.now()+7;foe.flags.fin=1;camZoom(K,.1,1.4,.9,.75);
 const AK=U?U.AK:(o=>o);
 TJswing(K,me,[[0,AK({})],[.45,AK({aR:-2.7,aRz:.85,aRf:-1.1,look:-.2,lean:-.08})],[.7,AK({aR:-2.75,aRz:.8,aRf:-1.25,look:-.22,lean:-.1})],[.9,AK({aR:-1.35,aRz:.3,aRf:-.75,lean:.16,look:.2}),'snap'],
  [2.3,AK({aR:-1.3,aRz:.3,aRf:-.8,lean:.14,look:.2})],[2.7,AK({lean:.25,look:.45})],[5.0,AK({lean:.25,look:.45})]],{hold:5.2,rate:12});
 const M0=me.pos.clone().setY(0);carry(K,me,.05,.5,k=>M0.clone().addScaledVector(f,1.0*ease(k)));K.at(.25,()=>{if(U)U.bigDust(K,me.pos.clone().addScaledVector(f,.6),2)});
 K.at(.4,()=>{me.pin=1});K.at(.92,()=>{me.pin=0});K.at(2.3,()=>{me.pin=.35});K.at(2.6,()=>{me.neckOut=.55});
 brace(K,foe,.35,.4,{crouch:.2,lean:-.15,look:.4,aR:-1.9,aRz:-.4,aRf:-1.0,aL:-1.9,aLz:.4,aLf:-1.0},.3);
 // touched: the hero goes rigid, the colour drains to paper, and the body folds down into the book
 const c0=foe.pos.clone().add(K.V(0,(foe.h||1.9)*.5,0)),PAPER=new T.Color(0xeee4cc);
 K.at(.92,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.14,2.4);if(U)U.bigDust(K,A,3);const ms=[];foe.o.traverse(m=>{if(m.isMesh&&m.visible&&m.material&&m.material.color){m.material=m.material.clone();ms.push([m,m.material.color.clone()])}});
  K.add(K.group(),(e)=>{const t=e.t;const k=clamp01(t/.55);for(const [m,c] of ms)m.material.color.copy(c).lerp(PAPER,k);Object.assign(foe.pose,{lean:-.05,look:.3,aR:-.2,aRz:.2,aL:-.2,aLz:-.2,lL:0,lR:0});
   const q=clamp01((t-.5)/.55),s=1-q*.92;foe.o.scale.set(s,s*(1-q*.3),s);foe.o.position.copy(A).setY(c0.y*q*.6);if(q>=1){foe.o.visible=false;return false}return true})});
 // the book: dark red-brown boards, cream page block, gilt bands on the spine; it grows out of the folding body
 const bk=K.group(),cov=0x6a2a1e;const back=K.box(.62,.04,.46,cov);back.position.y=-.06;bk.add(back);const pages=K.box(.58,.1,.43,0xf2ead6);bk.add(pages);const spine=K.box(.05,.16,.46,cov);spine.position.set(-.31,-.01,0);bk.add(spine);
 for(const z of [-.15,.15]){const b2=K.box(.055,.02,.02,0xc8a040);b2.position.set(-.31,0,z);bk.add(b2)}const lid=K.group();lid.position.set(-.31,.05,0);bk.add(lid);const front=K.box(.62,.04,.46,cov);front.position.set(.31,0,0);lid.add(front);const em=K.box(.18,.005,.18,0xc8a040);em.position.set(.31,.022,0);lid.add(em);
 const leaves=[];for(let i=0;i<5;i++){const lf=K.group();lf.position.set(0,.055,0);const pg=K.box(.29,.004,.41,0xfaf4e4);pg.position.x=.145;lf.add(pg);lf.visible=false;bk.add(lf);leaves.push(lf)}
 bk.traverse(m=>{if(m.isMesh)m.castShadow=true});const BS=1.35;bk.scale.setScalar(.05);bk.position.copy(c0);bk.rotation.y=Math.atan2(f.x,f.z)+.4;
 K.at(1.35,()=>{let vy=0,landed=0;K.add(bk,(e,dt)=>{const t=e.t;if(t<.5){const k=ease(t/.5);bk.scale.setScalar((.05+.95*k)*BS);bk.rotation.x=Math.sin(t*10)*.3*(1-k);bk.position.copy(c0)}
   else if(!landed){vy-=9.8*dt;bk.position.y+=vy*dt;bk.rotation.x*=.9;if(bk.position.y<=.1*BS){bk.position.y=.1*BS;bk.rotation.x=0;landed=1;K.dust(A,4,.2,0x8a8070,.7);K.impact(.05,1)}}
   // it falls open and the pages turn by themselves
   if(t>1.6){const k=ease(clamp01((t-1.6)/.5));lid.rotation.z=Math.PI*.97*k;}if(t>2.2){const n=Math.floor((t-2.2)/.35);leaves.forEach((lf,i)=>{lf.visible=true;const u=clamp01((t-2.2-i*.35)/.35);lf.rotation.z=Math.PI*.95*ease(u)})}return true})});
 // loose pages whirl off as it forms
 K.at(1.1,()=>{for(let i=0;i<14;i++){const pg=K.box(.16,.004,.22,i%3?0xf4ecd8:0xe8dcc0);pg.castShadow=false;pg.position.copy(c0).add(K.V((Math.random()-.5)*.4,(Math.random()-.5)*.6,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*2.4,1+Math.random()*1.8,(Math.random()-.5)*2.4),w=K.V(Math.random()*8,Math.random()*8,Math.random()*8);let rest=false;
  K.add(pg,(e,dt)=>{if(!rest){v.y=Math.max(-.6,v.y-4*dt);v.x*=.98;v.z*=.98;pg.position.addScaledVector(v,dt);pg.rotation.x+=w.x*dt*(v.y<0?.4:1);pg.rotation.z+=w.z*dt*(v.y<0?.4:1);if(pg.position.y<.02){pg.position.y=.02;pg.rotation.set(0,pg.rotation.y,0);rest=true}}return e.t<8})}});
 return 5.4};

// Billy: Unfair. The hero breaks off a finger and fires it at him (Andy's Removal); a pane of light flips up in front of
// Billy and sends the shot straight back into the hero's shoulder. Then both revolvers empty at once, twelve shots fanned
// wide that seem to miss everything, and every one of them glances off the cobbles and the air over the street and comes
// back in on the hero from all sides at the same instant. The hero jerks, sways and goes down; Billy blows the smoke
// off a barrel.
FIN.billy=(K,me,foe)=>{const U=S3.uma,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0),T=K.T;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.1,1.2,.8);
 // the hero's shot: arm up, a bone-white round from the fingertip
 K.at(0,()=>{foe.flags.hold=K.now()+2.2;K.pose(foe,{aR:-1.55,aRz:-.05,aRf:-.05,twist:-.2,lean:.05},.25)});
 const pane=M0.clone().addScaledVector(f,.8).add(K.V(0,1.15,0));
 K.at(.45,()=>{const a=K.hand(foe,'aR'),r=K.box(.05,.05,.1,0xf4ecdc);r.castShadow=false;r.position.copy(a);let back=false;const fr=a.clone();
  K.add(r,(e)=>{const t=e.t;if(t<.22){r.position.lerpVectors(fr,pane,t/.22);r.lookAt(pane)}else{back=true;const k=clamp01((t-.22)/.2);r.position.lerpVectors(pane,K.chest(foe).addScaledVector(sd,-.18).add(K.V(0,.15,0)),k)}if(t>=.42){K.impact(.06,1.4);S3.tj.spray(K,K.chest(foe).addScaledVector(sd,-.18).add(K.V(0,.15,0)),0x9a1020,1);K.pose(foe,{twist:.4,lean:-.15,aR:-.3,aRz:.4,aL:-.9,aLz:-.5,aLf:-1.4},.3);return false}return true})});
 // the Gambit pane flips the shot back
 K.at(.3,()=>{const P=new T.Mesh(new T.BoxGeometry(1.3,1.9,.04),K.BM(0xffe8b0,.35));P.material.userData.own=true;P.castShadow=false;P.position.copy(pane);P.rotation.y=Math.atan2(f.x,f.z);
  K.add(P,(e)=>{const t=e.t;const s=ease(clamp01(t/.2));P.scale.set(s,s,1);if(t>.36&&t<.6)P.rotation.x=ease((t-.36)/.24)*Math.PI;P.material.opacity=.35*(1-clamp01((t-.8)/.3));return t<1.1})});
 const up={aR:-1.55,aRz:-.12,aRf:-.05,aL:-1.55,aLz:.12,aLf:-.05,lean:-.04,look:0};
 TJswing(K,me,[[0,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.85,aLz:.75,aLf:-1.5}],[.9,{aR:-.9,aRz:-.75,aRf:-1.5,aL:-.85,aLz:.75,aLf:-1.5}],[1.25,{...up,aRz:-.5,aLz:.5}],
  ...[...Array(6)].flatMap((_,i)=>[[1.35+i*.09,{...up,aR:-1.85,aRz:-.5+i*.18,aL:-1.85,aLz:.5-i*.18}],[1.39+i*.09,{...up,aRz:-.5+i*.18,aLz:.5-i*.18}]]),
  [2.2,up],[2.9,{aR:-1.2,aRz:-.3,aRf:-1.9,look:.05,aL:-.4,aLz:.2}],[4.0,{aR:-1.2,aRz:-.3,aRf:-1.9,aL:-.4,aLz:.2}]],{hold:4.0,rate:26});
 // twelve rounds: each leaves the muzzle wide, glances off the cobbles or the air over the street and turns back in;
 // they all arrive together
 const tArr=2.05,hits=[];for(let i=0;i<12;i++){const g=i%2?'gL':'gR',t0=1.37+Math.floor(i/2)*.09;K.at(t0,()=>{const gun=me.b&&me.b[g];if(!gun)return;const mz=gun.localToWorld(gun.userData.muzzle.clone());const fl=K.glow(.07,0xffd070,.85);fl.castShadow=false;fl.position.copy(mz);K.add(fl,(e)=>{fl.material.opacity=.85*(1-e.t/.07);return e.t<.07});
  const ang=(i/12-.5)*2.6+(i%2?.15:-.15),dir=f.clone().applyAxisAngle(K.V(0,1,0),ang),b1=M0.clone().addScaledVector(dir,2.2+(i%3)*.6).setY(i%4===0?2.2:.05),end=K.chest(foe).add(K.V((Math.random()-.5)*.3,(Math.random()-.5)*.5,(Math.random()-.5)*.2));
  const b2=A.clone().addScaledVector(dir.clone().applyAxisAngle(K.V(0,1,0),Math.PI*.5*(ang>0?-1:1)),1.6).setY(i%3===1?2.0:.05);const P=[mz,b1,b2,end];hits.push(end);
  const dur=tArr-t0,segT=[0,.38,.72,1].map(x=>x*dur);const bl=K.glow(.06,0xfff0b0,1);bl.castShadow=false;let last=-1;
  K.add(bl,(e)=>{const t=e.t;let s=0;while(s<2&&t>segT[s+1])s++;const k=clamp01((t-segT[s])/(segT[s+1]-segT[s]));bl.position.lerpVectors(P[s],P[s+1],k);
   if(s!==last){last=s;const a=P[s],b=P[s+1];const L=new T.Mesh(new T.BoxGeometry(.03,.03,a.distanceTo(b)),K.BM(0xffa040,.75));L.material.userData.own=true;L.castShadow=false;L.position.copy(a).lerp(b,.5);L.lookAt(b);K.add(L,(e2)=>{L.material.opacity=.75*(1-e2.t/.6);return e2.t<.6});
    if(s>0){for(let j=0;j<4;j++){const sp=K.glow(.025,0xffe0a0,.9);sp.castShadow=false;sp.position.copy(a);const v=K.V((Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2);K.add(sp,(e2,dt)=>{v.y-=6*dt;sp.position.addScaledVector(v,dt);sp.material.opacity=.9*(1-e2.t/.3);return e2.t<.3})}}}
   return t<dur})})}
 // all at once: the body jerks under the twelve hits, sways, and goes over backwards
 K.at(tArr,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.16,3);for(const h of hits)S3.tj.spray(K,h,0x9a1020,1);
  K.add(K.group(),(e)=>{const t=e.t,j=Math.sin(t*40)*Math.max(0,.3-t)*.6;Object.assign(foe.pose,{lean:-.25+j,look:.35,twist:j,aR:-.9+j,aRz:.8,aRf:-.4,aL:-.9-j,aLz:-.8,aLf:-.4,lL:-.1,lR:.15});foe.pos.copy(A).addScaledVector(f,.15*Math.min(1,t/.3));foe.o.position.copy(foe.pos);return t<.9})});
 topple(K,foe,tArr+.85,f.clone(),.6,{ang:Math.PI/2-.06,sink:-.12,dust:6,dcol:0x5a5048,shake:.07,amp:1.3});
 // smoke curling off a barrel, blown away
 K.at(tArr+1.3,()=>{const gun=me.b&&me.b.gR;if(!gun)return;for(let i=0;i<6;i++)K.at(i*.08,()=>{const m=S3.nin.puff(K,0xd8d4cc,.5);m.position.copy(gun.localToWorld(gun.userData.muzzle.clone()));K.add(m,(e,dt)=>{m.position.y+=.4*dt;m.position.addScaledVector(f,-.2*dt);m.scale.setScalar(.03+e.t*.08);m.material.opacity=.5*(1-e.t/.8);return e.t<.8})})});
 return tArr+2.6};
// Saibaman: the pack. It slaps its claws to the soil and five more Saibamen burst up out of the ground round the hero
// (they grow from seeds planted in the earth). They spring at the hero one after another from every side, each raking
// across as it flies past and landing on the far side; the hero spins and staggers from blow to blow, and the first
// Saibaman finishes it with a head-first ram into the stomach. The hero folds and goes down; the pack cackles round
// them, then burrows back into the ground.
FIN.saibaman=(K,me,foe)=>{const D=S3.dbm,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),M0=me.pos.clone().setY(0);me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.1,1.15,.8);
 TJswing(K,me,[[0,{}],[.25,{crouch:.5,lean:.5,aR:-.3,aRz:.3,aRf:-.2,aL:-.3,aLz:-.3,aLf:-.2,look:-.2}],[.75,{crouch:.5,lean:.5,aR:-.2,aL:-.2}],[1.0,{crouch:.3,lean:.1,aR:-2.0,aRz:.3,aL:-2.0,aLz:-.3,look:.2,open:.3}],[2.6,{crouch:.35,lean:.15,aR:-1.6,aL:-1.6,look:.1}]],{hold:2.6,rate:16});
 K.at(.3,()=>{K.dust(M0.clone().addScaledVector(f,.3),3,.2,0x6a8a5a,.7);K.impact(.04,1)});
 // the pack bursts out of the turf in a ring
 const pack=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.4,P=A.clone().add(K.V(Math.cos(a)*1.9,0,Math.sin(a)*1.9));const g=D.saiBuild(K);if(S3.addNeck)S3.addNeck(K,g);g.traverse(m=>{if(m.isMesh)m.castShadow=true});g.position.copy(P).setY(-1.3);g.rotation.y=Math.atan2(A.x-P.x,A.z-P.z);pack.push({g,b:g.userData.b,P,a})}
 pack.forEach((s,i)=>K.at(.45+i*.07,()=>{K.add(s.g,(e)=>{const t=e.t;if(t<.35){s.g.position.y=-1.3+1.3*easeOut(t/.35);s.b.body&&(s.b.body.rotation.x=-.3*(1-t/.35))}return !s.done});
  for(let j=0;j<6;j++){const c=K.box(.1,.08,.1,j%2?0x4a3a2a:0x5a6a40);c.castShadow=false;c.position.copy(s.P).setY(.1);const v=K.V((Math.random()-.5)*2.4,1.5+Math.random()*1.5,(Math.random()-.5)*2.4);let r=false;K.add(c,(e,dt)=>{if(!r){c.position.addScaledVector(v,dt);v.y-=9.8*dt;if(c.position.y<.04){c.position.y=.04;r=true}}return e.t<5})}
  K.scorch(s.P.clone().setY(.03),.35,0x3a2a1a,.6,60)}));
 brace(K,foe,.5,.35,{crouch:.25,lean:.05,aR:-1.3,aRz:-.4,aRf:-1.3,aL:-1.3,aLz:.4,aLf:-1.3,look:-.1},.5);
 // the relay: each one leaps through past the hero, claw raking, and lands on the far side
 const t0=1.2,gap=.2,legs=pack.map((s,i)=>{const from=s.P.clone(),to=A.clone().add(A.clone().sub(from).setY(0).normalize().multiplyScalar(1.7));return {from,to,t:t0+i*gap}});
 legs.forEach((L,i)=>{const s=pack[i];K.at(L.t,()=>{const yaw=Math.atan2(L.to.x-L.from.x,L.to.z-L.from.z);s.g.rotation.y=yaw;
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.36);const side=K.V(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(.45);const p=L.from.clone().lerp(L.to,ease(k)).addScaledVector(side,Math.sin(k*Math.PI));p.y=Math.sin(k*Math.PI)*.9;s.g.position.copy(p);
   if(s.b.aR){s.b.aR.rotation.x=k<.5?-2.6:-.6;s.b.aL.rotation.x=k<.5?-1.0:-2.2}if(s.b.lL){s.b.lL.rotation.x=k<1?-.7:0;s.b.lR.rotation.x=k<1?.4:0}if(k>=1)s.g.position.y=0;return k<1})});
  K.at(L.t+.18,()=>{K.impact(.06,1.4);S3.tj.spray(K,K.chest(foe),0x9a1020,1);const tw=(i%2?1:-1)*.5;K.pose(foe,{twist:tw,lean:-.12,look:.15,aR:-.4,aRz:.6,aL:-.4,aLz:-.6},.15)})});
 // the ram: the first Saibaman launches head first into the stomach
 const tR=t0+5*gap+.15,Mr=A.clone().addScaledVector(f,-.45);
 carry(K,me,tR,.22,k=>{const p=M0.clone().lerp(Mr,k);p.y=Math.sin(k*Math.PI)*.35+.25*k;return p});
 K.at(tR,()=>K.pose(me,{lean:.9,crouch:.1,aR:.3,aRz:.4,aL:.3,aLz:-.4,look:-.4},.15));
 K.at(tR+.22,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.vel.set(0,0,0);K.impact(.14,2.6);K.ring(K.chest(foe).add(K.V(0,-.3,0)),0xe8f0c0,.7,.25,.5);
  K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.25));foe.pos.copy(A).addScaledVector(f,.35*k);foe.o.position.copy(foe.pos);Object.assign(foe.pose,{lean:.55*k,crouch:.2*k,look:-.35*k,aR:-.7*k,aRz:-.4*k,aRf:-1.3*k,aL:-.7*k,aLz:.4*k,aLf:-1.3*k,twist:0});return e.t<.6})});
 carry(K,me,tR+.24,.35,k=>{const p=Mr.clone().addScaledVector(f,-.7*easeOut(k));p.y=.25*(1-k)+Math.sin(k*Math.PI)*.3;return p});
 K.at(tR+.6,()=>K.pose(me,{lean:0,crouch:.35,aR:-2.0,aRz:.3,aL:-2.0,aLz:-.3,look:.25,open:.3},.25));
 kneelFall(K,foe,tR+.55,f.clone(),{kneel:.35,wait:.3,pose:{lean:.6,crouch:.55,look:-.4,aR:-.7,aRz:-.4,aRf:-1.3,aL:-.7,aLz:.4,aLf:-1.3}});
 // they cackle (bob up and down, arms up) and then sink back into the soil
 pack.forEach((s,i)=>{K.at(tR+.7,()=>{const p0=s.g.position.clone();K.add(K.group(),(e)=>{s.g.position.y=Math.abs(Math.sin(e.t*9+i))*.12;if(s.b.aR){s.b.aR.rotation.x=-2.4;s.b.aL.rotation.x=-2.4}return e.t<1.2})});
  K.at(tR+2.0+i*.06,()=>{const y0=0;K.dust(s.g.position.clone().setY(.05),3,.2,0x5a4a3a,.7);K.add(K.group(),(e)=>{s.g.position.y=-1.3*ease(clamp01(e.t/.45));if(e.t>=.45){s.done=true;return false}return true})})});
 return tR+2.8};

// Ginyu Force: the Purple Comet Attack. Burter and Jeice drop in on either side of the hero and start to circle them,
// faster and faster, Burter's blue and Jeice's red blurring into one ring; blows land from every side out of the blur,
// the hero spinning to meet them and missing every time. They break off and Captain Ginyu, posing, fires a Milky
// Cannon blast that throws the dizzied hero onto their back.
FIN.ginyu=(K,me,foe)=>{const D=S3.dbm,f=fwd(K,me),sd=K.V(f.z,0,-f.x),A=foe.pos.clone().setY(0),T=K.T;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.1,1.2,.8);
 const mk=k=>{const g=D.GF[k](K);if(S3.addNeck)S3.addNeck(K,g);g.traverse(m=>{if(m.isMesh)m.castShadow=true});return g};const B=mk('burter'),J=mk('jeice');const bb=B.userData.b,jb=J.userData.b;
 const sky=[A.clone().addScaledVector(sd,4).add(K.V(0,5,0)),A.clone().addScaledVector(sd,-4).add(K.V(0,5,0))];
 B.position.copy(sky[0]);J.position.copy(sky[1]);B.visible=J.visible=false;
 const R=1.35,c=A.clone();let w=0,ang=0;const trail=[];
 // in from the sky, then round and round, faster and faster
 [[B,bb,0,0x4a6ad8],[J,jb,Math.PI,0xd84a4a]].forEach(([g,b,a0,col],n)=>{K.at(.1,()=>{g.visible=true;K.add(g,(e,dt)=>{const t=e.t;let p;if(t<.5){const k=ease(t/.5);p=sky[n].clone().lerp(c.clone().add(K.V(Math.cos(a0)*R,0,Math.sin(a0)*R)),k)}
   else if(t<2.5){p=c.clone().add(K.V(Math.cos(a0+ang)*R,.15+Math.sin(t*6+n)*.08,Math.sin(a0+ang)*R));if(Math.random()<.9){const s=K.glow(.22,col,.35);s.castShadow=false;s.material.depthWrite=false;s.position.copy(p).add(K.V(0,.9,0));K.add(s,(e2)=>{s.material.opacity=.35*(1-e2.t/.25);s.scale.setScalar(1-e2.t*2);return e2.t<.25})}}
   else{const k=ease(clamp01((t-2.5)/.35));p=c.clone().add(K.V(Math.cos(a0+ang)*R*(1+k*1.4),k*3,Math.sin(a0+ang)*R*(1+k*1.4)))}
   g.position.copy(p);const tan=K.V(-Math.sin(a0+ang),0,Math.cos(a0+ang));g.rotation.y=t<.5?Math.atan2(c.x-p.x,c.z-p.z):Math.atan2(tan.x,tan.z);g.rotation.x=t>.5&&t<2.5?.35:0;
   if(b.aR){b.aR.rotation.x=-1.2;b.aL.rotation.x=-.4}if(b.lL){b.lL.rotation.x=-.6;b.lR.rotation.x=.2}return t<3.2})})});
 K.at(.6,()=>{K.add(K.group(),(e,dt)=>{w=Math.min(18,w+dt*14);ang+=w*dt;return e.t<2.6})});
 // the blows out of the blur: the hero turns and flinches from side to side
 for(let i=0;i<9;i++)K.at(1.0+i*.15,()=>{const a=Math.random()*6.28;const p=K.chest(foe).add(K.V(Math.cos(a)*.25,(Math.random()-.4)*.4,Math.sin(a)*.25));K.impact(.04,1.1);K.ring(p,i%2?0x8aa0ff:0xff8a8a,.35,.18,.6);K.pose(foe,{twist:(i%2?.5:-.5),lean:(Math.random()-.5)*.3,look:.2,aR:-1.0,aRz:.5,aL:-1.0,aLz:-.5},.1)});
 K.at(.5,()=>{foe.flags.hold=K.now()+30});
 // dizzy: the hero sways in a little circle when they break off
 K.at(2.5,()=>{foe.flags.gone=1;K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:Math.sin(e.t*5)*.15,twist:Math.cos(e.t*5)*.2,look:-.2,aR:-.3,aRz:.4,aL:-.3,aLz:-.4,crouch:.1});return e.t<.9})});
 // Ginyu's pose, then the Milky Cannon
 TJswing(K,me,[[0,{}],[.4,{crouch:.45,lL:-1.1,lR:.4,aR:-2.6,aRz:.6,aRf:-.2,aL:-1.2,aLz:-1.0,lean:-.05,twist:.3,look:.15},'out'],[2.4,{crouch:.45,lL:-1.1,lR:.4,aR:-2.6,aRz:.6,aRf:-.2,aL:-1.2,aLz:-1.0,twist:.3,look:.15}],
  [2.7,{crouch:.1,lL:-.3,lR:.3,aR:-1.55,aRz:-.05,aRf:-.05,aL:-1.55,aLz:.05,aLf:-.05,twist:0,look:0,lean:.1}],[3.4,{crouch:.1,aR:-1.55,aL:-1.55,lean:.1}],[3.9,{}]],{hold:3.9,rate:14});
 let bm=null;K.at(2.8,()=>{const h=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);const dir=K.chest(foe).sub(h).normalize();bm=kiBeam(K,h,dir,{r:.2,col:0xff8ae0,core:0xfff0f8});const L=h.distanceTo(K.chest(foe));
  K.add(bm,(e)=>{const k=clamp01(e.t/.15);bm.setLen(Math.max(.05,L*k));bm.setR(e.t<.45?1+Math.sin(e.t*40)*.06:Math.max(.01,1-(e.t-.45)/.2));return e.t<.65})});
 K.at(2.95,()=>{K.impact(.14,2.6);fireBlast(K,K.chest(foe),.55,{air:1,n:6,puffs:4,smoke:3})});
 const L2=A.clone().addScaledVector(f,1.4).addScaledVector(sd,-1.0);
 toss(K,foe,2.95,.6,()=>[A.clone().setY(.15),A.clone().lerp(L2,.5).setY(.9),L2.clone().setY(.12)],{spin:-1.0,tick:()=>Object.assign(foe.pose,{lean:-.4,look:.4,aR:-2.0,aRz:.8,aL:-2.0,aLz:-.8,lL:-.4,lR:.3})});
 K.at(3.56,()=>{foe.o.rotation.order='YXZ';foe.o.rotation.set(-Math.PI/2+.04,Math.atan2(-f.x,-f.z),0);foe.pos.copy(L2).setY(.12);foe.o.position.copy(foe.pos);K.impact(.06,1.2);K.dust(L2,6,.26,0x8ab88a,.9);K.scorch(L2.clone().setY(.03),.6,0x2a3a2a,.4);
  K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:0,twist:0,look:.2,aR:-.5,aRz:.8,aL:-.4,aLz:-.7,lL:-.25,lR:.1});return e.t<6})});
 return 4.2};

// Hand Demon (Final Selection, how it killed Sabito): the hero runs in and cuts at its neck with everything they have;
// the blade stops dead on the hardened neck and snaps clean in two, the broken half spinning away into the grass. A
// huge hand closes round the hero's head, lifts them kicking off their feet and slams them down into the ground.
FIN.handdemon=(K,me,foe)=>{const MZ=S3.mzn,M0=me.pos.clone().setY(0),A=foe.pos.clone().setY(0),d=A.clone().sub(M0).setY(0).normalize(),sd=K.V(d.z,0,-d.x),f=d.clone().negate(),H=me.h||3.2,fh=foe.h||1.6;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.1,1.55,.8,.6);
 const neckY=K.head(me).y-.14*H,J=M0.clone().addScaledVector(d,1.55),L1=M0.clone().addScaledVector(d,2.15);
 K.at(0,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;foe.o.rotation.y=Math.atan2(-d.x,-d.z)});
 // the run in and the leap at the neck
 carry(K,foe,.05,.55,k=>{const p=A.clone().lerp(J,ease(k));p.y=k>.5?Math.sin((k-.5)/.5*Math.PI*.5)*Math.max(.5,neckY-fh*.72):0;return p});
 K.add(K.group(),(e)=>{const t=e.t;if(t<.4)Object.assign(foe.pose,{lean:.35,crouch:.1,lL:Math.sin(t*20)*.7,lR:-Math.sin(t*20)*.7,aR:-.6,aRz:.4,aRf:-1.0,aL:-.6,aLz:-.4,aLf:-1.0,sw:-.2});
  else if(t<.68)Object.assign(foe.pose,{lean:-.1,crouch:0,lL:-.8,lR:.3,aR:-2.9,aRz:.5,aRf:-.4,aL:-2.6,aLz:-.2,aLf:-.6,sw:0,look:.3});return t<.68});
 // the cut lands on the hardened neck and the blade snaps
 K.at(.68,()=>{K.add(K.group(),(e)=>{const k=easeOut(clamp01(e.t/.08));Object.assign(foe.pose,{aR:-2.9+1.6*k,aRz:.5-.7*k,aL:-2.6+1.3*k,aLz:-.2-.3*k,lean:.15*k});return e.t<.3});
  K.impact(.12,2.4);const bl=foe.b&&foe.b.blade,len=(foe.b&&foe.b.bladeLen)||.74;const p=bl?bl.localToWorld(K.V(0,-len*.55,0)):K.head(me);
  for(let i=0;i<8;i++){const sp=K.glow(.03,0xffe8b0,.95);sp.castShadow=false;sp.position.copy(p);const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);K.add(sp,(e,dt)=>{sp.position.addScaledVector(v,dt);v.y-=6*dt;sp.material.opacity=.95*(1-e.t/.3);return e.t<.3})}
  if(bl){bl.traverse(m=>{if(m.isMesh&&m!==bl)m.visible=m.position.y>-len*.5});const L2=len*.48,piece=K.group();const wb=K.box(.075,L2,.035,0x3a3a44);piece.add(wb);const ed=K.box(.024,L2,.045,0xc8d0dc);ed.position.x=.03;piece.add(ed);piece.position.copy(p);
   const v=sd.clone().multiplyScalar(1.4).addScaledVector(d,1.0).add(K.V(0,2.6,0)),w=K.V(9,2,4);let rest=false;K.add(piece,(e,dt)=>{if(!rest){piece.position.addScaledVector(v,dt);v.y-=9.8*dt;piece.rotation.x+=w.x*dt;piece.rotation.z+=w.z*dt;if(piece.position.y<.04&&v.y<0){piece.position.y=.04;piece.rotation.set(Math.PI/2,piece.rotation.y,.1);rest=true;K.dust(piece.position,2,.1,0x4a5a3a,.5)}}return true})}});
 // the hero drops back to the ground, stunned, staring at the broken sword
 K.at(.72,()=>{const p0=foe.pos.clone();K.add(K.group(),(e)=>{const k=clamp01(e.t/.32);foe.pos.copy(p0.clone().lerp(L1,k)).setY(p0.y*(1-k*k)+Math.sin(k*Math.PI)*.2);foe.o.position.copy(foe.pos);if(k>=1)Object.assign(foe.pose,{crouch:.35,lean:.2,look:-.25,aR:-.9,aRz:.2,aRf:-.8,aL:-.4,aLz:-.3,lL:-.3,lR:.2});return k<1})});
 // a new arm bursts out of its body and closes over the hero's head
 const arm=MZ.armG(K,16);arm.visible=false;const Bs=()=>K.chest(me).addScaledVector(sd,.35).addScaledVector(d,.35);let T=null,grow=0;
 K.at(1.1,()=>{arm.visible=true;K.add(arm,(e)=>{const B=Bs();const C=B.clone().lerp(T||K.head(foe),.5).add(K.V(0,.9,0)).addScaledVector(sd,.5);MZ.layArm(arm,B,C,T||K.head(foe).add(K.V(0,.18,0)),Math.max(.02,grow));return !arm.userData.done})});
 K.at(1.1,()=>K.add(K.group(),(e)=>{grow=ease(clamp01(e.t/.3));return e.t<.3}));
 K.at(1.12,()=>K.pose(foe,{crouch:.2,lean:-.15,look:.45,aR:-2.3,aRz:.3,aRf:-1.0,aL:-1.6,aLz:-.4,aLf:-1.2},.15));
 TJswing(K,me,[[0,{}],[1.0,{lean:.05,look:-.1}],[1.4,{lean:.12,look:-.2}],[2.2,{lean:.3,crouch:.2,look:-.35},'snap'],[3.0,{lean:.25,crouch:.15}],[3.6,{}]],{hold:3.6,rate:14});
 // lifted off the ground by the head, kicking
 K.at(1.4,()=>{K.impact(.05,1);const top=L1.clone().add(K.V(0,fh*.92+1.0,0));K.add(K.group(),(e)=>{const t=e.t,k=ease(clamp01(t/.35));const hp=K.V(L1.x,fh*.92+.18,L1.z).lerp(top,k);T=hp;foe.pos.copy(hp).add(K.V(0,-fh*.92-.18,0));foe.o.position.copy(foe.pos);foe.vel.set(0,0,0);
  Object.assign(foe.pose,{crouch:0,lean:0,look:.3,aR:-2.6,aRz:.3,aRf:-1.3,aL:-2.5,aLz:-.3,aLf:-1.3,lL:Math.sin(t*15)*.55,lR:-Math.sin(t*15)*.55});return t<.8})});
 // and slammed face up into the ground
 const S=M0.clone().addScaledVector(d,2.8).addScaledVector(sd,-.25);
 // the hand holds him by the head and drives him over backward: he pivots round his own head, which the hand carries
 // down to the ground at S, so he lands on his back facing the demon, head away from it and feet toward it (the owner 12-12:
 // he used to land the wrong way round)
 const LL=fh*.92,yawF=Math.atan2(-d.x,-d.z),HS=S.clone().setY(.16);
 K.at(2.2,()=>{const H0=K.head(foe);foe.o.rotation.order='YXZ';K.add(K.group(),(e)=>{const k=clamp01(e.t/.13),kk=k*k,a=(Math.PI/2-.04)*kk;const Hh=H0.clone().lerp(HS,kk);
   foe.pos.copy(Hh).addScaledVector(K.V(0,1,0),-Math.cos(a)*LL).addScaledVector(d,-Math.sin(a)*LL);foe.o.position.copy(foe.pos);foe.o.rotation.set(-a,yawF,0);T=Hh.clone().add(K.V(0,.18,0));return k<1})});
 K.at(2.33,()=>{K.impact(.2,3.2);crater(K,S,.8,0x2a3a22,[0x3a4a2a,0x4a3a2a,0x2a3020],.5);foe.o.rotation.order='YXZ';foe.o.rotation.set(-Math.PI/2+.04,yawF,0);foe.pos.copy(S).addScaledVector(d,-LL).setY(.12);foe.o.position.copy(foe.pos);T=K.head(foe).add(K.V(0,.25,0));
  K.add(K.group(),(e)=>{Object.assign(foe.pose,{lean:0,look:.1,aR:-.4,aRz:.9,aL:-.6,aLz:-.8,lL:-.2,lR:.2,sw:0,crouch:0});return e.t<6})});
 // the arm lets go and draws back into the body
 K.at(2.9,()=>K.add(K.group(),(e)=>{grow=1-ease(clamp01(e.t/.45));if(grow<=0)arm.userData.done=1;return grow>0}));
 return 3.6};

// Daki: Obi storage. Her sashes stream out of her back and wind round the hero from the ankles up, layer over layer,
// until the hero is wrapped in a cocoon of obi; the cocoon flattens into one long sash with the hero's shape printed on
// its silk, and it slides back across the ground and winds into her, stored like all the others.
FIN.daki=(K,me,foe)=>{const MZ=S3.mzn,f=fwd(K,me),sd=K.V(f.z,0,-f.x),up=K.V(0,1,0),A=foe.pos.clone().setY(0),T=K.T;me.flags.hold=K.now()+6;foe.flags.fin=1;camZoom(K,.1,1.15,.8);const h=(foe.h||1.8);
 TJswing(K,me,[[0,{}],[.25,{aR:-1.2,aRz:.7,aRf:-.6,aL:-1.2,aLz:-.7,aLf:-.6,look:.15,lean:-.08}],[.5,{aR:-.9,aRz:-.4,aRf:-.1,aL:-.9,aLz:.4,aLf:-.1,lean:.12},'out'],
  [2.0,{aR:-1.6,aRz:.2,aRf:-1.2,aL:-1.6,aLz:-.2,aLf:-1.2,lean:.05,look:.05}],[2.5,{aR:-.9,aRz:-.3,aRf:-.2,aL:-.9,aLz:.3,aLf:-.2,lean:-.05}],[3.6,{aR:-.6,aL:-.6}]],{hold:3.6,rate:16});
 K.at(.05,()=>{if(me.b.obi)me.b.obi.visible=false});
 brace(K,foe,.3,.25,{crouch:.15,lean:-.1,aR:-1.4,aRz:-.3,aRf:-1.0,aL:-1.4,aLz:.3,aLf:-1.0,look:.1},.2);
 // four sashes fly out and wind round the hero, rising
 for(let i=0;i<4;i++){const g=MZ.sashG(K,18,.22);const ph=i*Math.PI/2;const base=()=>K.chest(me).addScaledVector(f,-.15).add(K.V(0,-.1,0));
  K.at(.4+i*.05,()=>{K.add(g,(e)=>{const t=e.t;const B=base();let Tp;if(t<.35){const k=ease(t/.35);Tp=B.clone().lerp(A.clone().addScaledVector(sd,(i%2?1:-1)*.8).setY(.3+i*.1),k)}else if(t<1.5){const k=(t-.35)/1.15;const a=ph+k*Math.PI*4;Tp=A.clone().add(K.V(Math.cos(a)*.34,.15+k*h*.95,Math.sin(a)*.34))}else return false;
   const C=B.clone().lerp(Tp,.5).addScaledVector(sd,(i%2?1:-1)*1.0).add(K.V(0,.4,0));MZ.lay(g,B,C,Tp,t<.3?Math.max(.05,t/.3):1);return true})})}
 // the cocoon: bands of obi stacking up round the body
 const coc=K.group();coc.position.copy(A);K.add(coc,()=>!coc.userData.gone);const bands=[];
 for(let i=0;i<12;i++){const y=.08+i*(h*.92/12);const r=.3-Math.abs(i-6)*.008;const m=new T.Mesh(new T.CylinderGeometry(r,r+.01,h*.92/12+.01,14,1,true),K.M(i%2?0xc860b0:0xe86aa8));m.material=m.material.clone();m.material.side=T.DoubleSide;m.position.y=y;m.scale.setScalar(.01);coc.add(m);bands.push(m)}
 const cap=K.ball(.3,0xe86aa8,0,h*.95,0,1);cap.scale.set(.01,.01,.01);coc.add(cap);
 K.at(.8,()=>{foe.flags.gone=1;foe.flags.hold=K.now()+30;K.add(K.group(),(e)=>{Object.assign(foe.pose,{aR:-.1,aRz:.15,aL:-.1,aLz:-.15,lL:0,lR:0,lean:0,look:.2,crouch:0});return e.t<2});
  K.add(K.group(),(e)=>{const t=e.t;bands.forEach((m,i)=>{const k=clamp01((t-i*.09)/.15);m.scale.setScalar(k<1?Math.max(.01,k):1)});if(t>1.1){const k=clamp01((t-1.1)/.15);cap.scale.set(k,k*.45,k)}if(t>1.2)foe.o.visible=false;return t<1.3})});
 // flatten into a sash with the hero's shape on it, then slide back to her and wind in
 const flat=K.group();const L=h*1.1;const sash=K.box(.5,.02,L,0xe86aa8);sash.position.z=L/2;flat.add(sash);for(let i=0;i<5;i++){const st=K.box(.5,.022,.08,0xc860b0);st.position.z=.1+i*L/5;flat.add(st)}
 const sil=K.group();sil.position.set(0,.013,L*.5);flat.add(sil);sil.add(K.box(.12,.006,.12,0x5a2a48,0,0,-L*.38),K.box(.2,.006,.45,0x5a2a48,0,0,-L*.1),K.box(.06,.006,.4,0x5a2a48,-.05,0,L*.25),K.box(.06,.006,.4,0x5a2a48,.05,0,L*.25),K.box(.05,.006,.36,0x5a2a48,-.15,0,-L*.12),K.box(.05,.006,.36,0x5a2a48,.15,0,-L*.12));
 flat.visible=false;flat.position.copy(A).setY(.02);const dd=me.pos.clone().sub(A).setY(0).normalize();flat.rotation.order='YXZ';flat.rotation.y=Math.atan2(dd.x,dd.z);
 K.at(2.15,()=>{K.add(coc,(e)=>{const k=ease(clamp01(e.t/.35));coc.scale.set(1+k*.6,1-k*.97,1+k*.6);if(k>=1){coc.visible=false;coc.userData.gone=1;return false}return true});
  K.at(.3,()=>{flat.visible=true;K.dust(A,4,.2,0x5a4a5a,.6);const M=me.pos.clone().setY(.02),P0=A.clone().setY(.02);K.add(flat,(e)=>{const t=e.t;if(t<.5)return true;const k=ease(clamp01((t-.5)/.8));flat.position.lerpVectors(P0,M.clone().addScaledVector(dd,-(L*.15+.3)),k);flat.scale.z=1-k*.85;flat.position.y=.02+k*.9;flat.rotation.x=-k*.9;
   if(k>=1){if(me.b.obi)me.b.obi.visible=true;return false}return true})})});
 return 3.9};
// the toolkit for the calamity finishers (calamity.js)
S3.finKit={fly,chunks,debris,restOn,pebbles,haze,onGround,crater,cracks,wreck,bloom,space,camZoom,toss,planetBoom,kiBeam,blastWorld,tearApart,topple,brace,hold,sever,clothesBurst,bigFist,smash,dissolve,steam,faceOf,sliceWorld,meteorBurst,safeClone,safeMat,splitBody,turnE,carry,kneelFall,waveMesh,fireBlast,embersOn,domainArm,akDir,mvRun,sideOf,glowStrip,sceneTag,sceneNear,fwd,TJswing};
})();
