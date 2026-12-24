// Scar on the pixel stage (Fullmetal Alchemist: Brotherhood), Edward's story rival, and his ground: an East City
// street in the rain, where he waits for Ed after Laboratory Five.
// Look (Brotherhood): a tall, powerfully built Ishvalan, dark brown skin, short white hair swept back, red eyes, the
// X-shaped scar across his forehead, round dark glasses he takes off to fight; a mustard open jacket over a black
// vest, the right sleeve gone so his right arm shows his brother's blue alchemic tattoo from shoulder to wrist, loose
// grey trousers, black boots. Alchemy: only the first two steps, understanding and deconstruction: whatever his right
// hand touches comes apart, with a crackle of alchemic lightning. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar||!S3.ed)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {legs,spike,lerp,clamp01,ease}=S3.fx;const {swing,spray,spotBy,bolt,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;const {zap,fwd}=S3.ed;
const SK=0x7a4a2e,MUS=0xc8a040,MUSD=0x9a7a28,VEST=0x1c1c22,PANT=0x6a6a6e,HAIR=0xeceae4,TAT=0x2a4ab0,RED=0xd8201a,ALC=0x6ab8ff;

// ---------- Scar ----------
F.scar={height:1.92,build:K=>{const {g,b}=shinobi(K,{top:VEST,pants:PANT,sleeve:SK,cuff:SK,shoe:0x1a1a1e,skin:SK,hip:.84,legH:.82,neck:.74});
 b.body.add(K.box(.42,.54,.25,VEST,0,.33,0),K.box(.44,.05,.27,0x3a3a3e,0,.07,0));
 // the open mustard jacket: back, sides, two open fronts, a turned-up collar
 b.body.add(K.box(.46,.66,.04,MUS,0,.28,-.145),K.box(.04,.64,.27,MUS,-.235,.29,0),K.box(.04,.64,.27,MUS,.235,.29,0),K.box(.1,.6,.03,MUS,-.17,.3,.14),K.box(.1,.6,.03,MUS,.17,.3,.14),K.box(.34,.12,.29,MUSD,0,.64,0));
 // left arm in its sleeve; the right arm bare with the tattoo bands and lines
 b.aL.add(K.box(.18,.36,.19,MUS,0,-.16,0));b.aLf.add(K.box(.165,.26,.175,MUS,0,-.12,0),K.box(.17,.04,.18,MUSD,0,-.25,0));
 for(let i=0;i<3;i++)b.aR.add(K.box(.142,.02,.152,TAT,0,-.08-i*.1,0));b.aR.add(K.box(.02,.34,.152,TAT,0,-.18,0));
 for(let i=0;i<3;i++)b.aRf.add(K.box(.132,.02,.142,TAT,0,-.06-i*.1,0));b.aRf.add(K.box(.134,.3,.02,TAT,0,-.16,.0));
 faceOn(K,b,{skin:SK,eye:RED,white:0xf0e0d8,brow:0xd8d4cc,mouth:0x4a2a1a});
 {const x1=K.box(.16,.025,.012,0xb8866a,0,.25,.137),x2=K.box(.16,.025,.012,0xb8866a,0,.25,.138);x1.rotation.z=.6;x2.rotation.z=-.6;b.head.add(x1,x2)}
 b.hair=K.group(K.box(.3,.09,.29,HAIR,0,.32,-.01),K.box(.3,.17,.07,HAIR,0,.23,-.135),K.box(.05,.1,.22,HAIR,-.155,.26,-.02),K.box(.05,.1,.22,HAIR,.155,.26,-.02));
 for(let i=0;i<5;i++){const x=-.1+i*.05;b.hair.add(spike(K,HAIR,[x,.34,.08,x*.5,.5,-1,.18,.05]))}b.head.add(b.hair);
 b.glasses=K.group(K.box(.09,.06,.02,0x101014,-.065,.165,.142),K.box(.09,.06,.02,0x101014,.065,.165,.142),K.box(.05,.015,.02,0x101014,0,.175,.142));b.head.add(b.glasses);b.glasses.visible=false;
 g.userData.b=b;return g}};

// ---------- East City in the rain ----------
// a cobbled street between brick buildings, sidewalks with curbs, iron gas lamps glowing through the grey, a canal
// rail on the open side, puddles shivering with rings, rain coming down in sheets
G.eastcity=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x3a4250);K.sun(0xd8e0f0,.7,[-4,7,-3]);K.hemi(0x9aa8c0,0x3a3a40,.95);
 const far=new T.Mesh(new T.PlaneGeometry(90,90),K.M(0x4a4c52));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(9,.6,13.6,0x5a5c62,0,-.3,0));K.world(K.box(5.2,.04,13.4,0x6a6a6e,0,.02,0));
 // cobbles: rows of slightly varied flat stones over the whole street
 {const c=[];for(let x=-2.5;x<=2.5;x+=.32)for(let z=-6.6;z<=6.6;z+=.26){const o=((Math.round(z/.26))%2)*.16;c.push([.27,.035+r()*.015,.21,[0x7a7a7e,0x6e6e74,0x84828a,0x66666c][Math.floor(r()*4)],x+o,.045,z])}K.scatter(c)}
 // sidewalks and curbs both sides
 for(const s of [-1,1]){K.world(K.box(1.2,.16,13.4,0x8a8a8c,s*3.2,.08,0));K.world(K.box(.12,.18,13.4,0x5a5a5e,s*2.6,.09,0));for(let z=-6.4;z<6.6;z+=.6)K.world(K.box(1.18,.012,.02,0x6a6a6e,s*3.2,.165,z))}
 // brick buildings along the back side and behind: brick walls, cornices, windows with frames and lit panes, doors
 const bld=(x,z,w,d,h,c,ry=0,tag)=>{const g=K.group();g.position.set(x,0,z);g.rotation.y=ry;if(tag)g.userData.tag=tag;g.add(K.box(w,h,d,c,0,h/2,0),K.box(w+.12,.18,d+.12,0x5a3a2a,0,h,0),K.box(w+.06,.12,d+.06,0x8a7a6a,0,.06,0));
  for(let fl=0;fl<Math.floor(h/1.1);fl++)for(let i=0;i<Math.floor(w/.9);i++){const wx=-w/2+.45+i*.9,wy=.9+fl*1.1;g.add(K.box(.42,.6,.03,0x2a2a34,wx,wy,d/2+.012),K.box(.5,.06,.05,0x8a7a6a,wx,wy-.33,d/2+.02));if(r()<.35)g.add(K.box(.34,.5,.02,0xe8c070,wx,wy,d/2+.03))}
  for(let i=0;i<Math.floor(h/.25);i++)g.add(K.box(w+.012,.015,d+.012,0x6a3a2a,0,.25+i*.25,0));K.world(g)};
 bld(-4.6,-4.5,1.8,4.2,4.2,0x9a5a3e);bld(-4.6,-.2,1.8,4.0,3.4,0x8a4e3a);bld(-4.6,4.1,1.8,4.3,4.6,0xa0603e);
 bld(-1.5,-8.4,4.6,2.0,4.8,0x8e5640,0,'endbld');bld(3.2,-8.4,4.4,2.0,3.8,0x9a6046);
 for(const z of [-5.4,-1.2,3.0])K.world(K.box(.06,1.0,.6,0x3a2a22,-3.69,.6,z));
 // the open side: iron railing over the canal, water below
 for(let z=-6.4;z<6.6;z+=.5)K.world(K.box(.06,.6,.06,0x2a2a2e,3.85,.46,z));K.world(K.box(.06,.06,13.2,0x2a2a2e,3.85,.74,0),K.box(.06,.06,13.2,0x2a2a2e,3.85,.46,0));
 {const w=new T.Mesh(new T.PlaneGeometry(3,40),K.M(0x2a3a4a));w.rotation.x=-Math.PI/2;w.position.set(5.6,-.25,0);K.world(w)}
 // gas lamps: iron posts with glowing heads
 const glows=[];for(const [x,z] of [[-2.9,-3.6],[-2.9,2.6],[3.4,-1.0],[3.4,4.8],[-2.9,6.2]]){K.world(K.cyl(.05,.07,2.2,0x1e1e22,x,1.1,z,6));K.world(K.box(.24,.3,.24,0x1e1e22,x,2.3,z));K.world(K.box(.18,.22,.18,0xffd890,x,2.3,z));
  const gl=S3.kit.mesh(new S3.kit.T.SphereGeometry(.32,32,20),S3.kit.bubble(0xffd890,.18));gl.castShadow=false;gl.position.set(x,2.3,z);glows.push(gl)}
 // barrels, crates, a bench by the walls; puddles in the street
 for(const [x,z] of [[-3.5,-2.4],[-3.4,1.9]]){K.world(K.cyl(.22,.22,.5,0x6a4a2a,x,.41,z,8));K.world(K.cyl(.23,.23,.04,0x2a2a2e,x,.5,z,8))}
 K.world(K.box(.5,.4,.5,0x7a5a3a,-3.4,.36,5.1));K.world(K.box(1,.08,.3,0x5a3a2a,3.2,.5,2.0));K.world(K.box(.06,.34,.06,0x2a2a2e,2.8,.32,2.0));K.world(K.box(.06,.34,.06,0x2a2a2e,3.6,.32,2.0));
 const pud=[[-1.6,-3.2,.55],[1.5,2.9,.7],[1.9,-5.2,.45],[-1.9,4.6,.5],[-.3,6.1,.4]];for(const [x,z,s] of pud){const p=new T.Mesh(new T.CircleGeometry(s,16),K.M(0x4a5a72));p.rotation.x=-Math.PI/2;p.scale.y=.7;p.position.set(x,.075,z);K.world(p)}
 // far rooftops and a chimney or two under the low grey sky
 for(let i=0;i<9;i++){const x=-22+i*5.5+r()*2,h=4+r()*4;K.world(K.box(4,h,3,0x4a4448,x,h/2,-14-r()*3));K.world(K.box(.5,1,.5,0x3a3438,x+1,h+.5,-14))}
 for(const [y,c] of [[8,0x2e3440],[4,0x4a5260],[1.6,0x6a7280]]){const p=new T.Mesh(new T.PlaneGeometry(90,y<2?1.6:3.6),K.BM(c));p.position.set(0,y,-22);K.world(p)}
 // ambient: rain, rings opening in the puddles, the lamp glows breathing
 {const rain=K.group();const geo=new T.BoxGeometry(.015,.45,.015),mat=K.BM(0xc8d4e8,.35);for(let c=0;c<2;c++){const m=new T.InstancedMesh(geo,mat,170),o=new T.Object3D();for(let i=0;i<170;i++){o.position.set((r()-.5)*16,r()*10,(r()-.5)*16);o.rotation.z=.08;o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.position.y=c*10;rain.add(m)}
  K.ambient(rain,(t)=>{rain.children.forEach((m,c)=>{m.position.y=((c*10-t*10)%20+20)%20-6})})}
 {const rg=K.group();const R=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.RingGeometry(.06,.09,12),K.BM(0xd8e4f4,.6));m.rotation.x=-Math.PI/2;m.castShadow=false;rg.add(m);R.push({m,o:i/10,p:pud[i%pud.length],a:r()*6,d:r()})}
  K.ambient(rg,(t)=>{for(const q of R){const k=(t*.9+q.o)%1;const [x,z,s]=q.p;q.m.position.set(x+Math.cos(q.a+Math.floor(t*.9+q.o))*s*q.d*.6,.08,z+Math.sin(q.a+Math.floor(t*.9+q.o))*s*q.d*.4);q.m.scale.setScalar(.5+k*2.2);q.m.material.opacity=.6*(1-k)}})}
 {const lg=K.group();glows.forEach(g=>lg.add(g));K.ambient(lg,(t)=>{glows.forEach((g,i)=>{g.material.opacity=.16+Math.sin(t*1.3+i)*.03})})}};

// ---------- moves ----------
// Deconstruction (Brotherhood: Scar grabs his target with his right hand, the tattoo lights and with a crackle of
// alchemy whatever he holds bursts apart): he closes in two strides, clamps his right hand on the enemy, the tattoo
// burns red, lightning crawls over the enemy, and its guard bursts into fragments
MV.scar_deconstruct=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o,f=fwd(K,me);const a0=K.V();const sp=spotBy(K,me,foe,.62);K.flag(me,'touch',1.2);
 K.at(.05,()=>{a0.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.lerpVectors(a0,sp,ease(clamp01(e.t/.3)));me.vel.set(0,0,0);return e.t<.3})});
 swing(K,me,[[0,{lean:.3,crouch:.15,aR:.5,aRf:-.4,aL:-.6,aLf:-.8,twist:.3}],[.3,{lean:.3,crouch:.15,aR:.5,twist:.3}],[.42,{lean:.25,crouch:.1,aR:-1.6,aRz:-.1,aRf:-.15,aL:-.3,twist:-.3,look:.05}],[1.0,{aR:-1.6,aRf:-.15}],[1.2,{}]],{hold:.05,rate:26});
 const glow=[];K.at(.36,()=>{if(me.o!==o0)return;S3.reach(me,'aR',()=>{if(!foe.b||!foe.b.head)return null;foe.o.updateMatrixWorld(true);return foe.b.head.localToWorld(K.V(0,.12,.08))},.66)});K.at(.42,()=>{if(me.o!==o0)return;me.b.aR.traverse(m=>{if(m.isMesh&&m.material.color&&m.material.color.getHex()===TAT){glow.push([m,m.material]);m.material=K.BM(RED,1)}})});
 K.at(1.05,()=>{for(const [m,mt] of glow)m.material=mt});
 for(let i=0;i<8;i++)K.at(.45+i*.06,()=>{const c=K.chest(foe);const a=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.9,(Math.random()-.5)*.4)),b=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.9,(Math.random()-.5)*.4));const g=bolt(K,a,b,i%2?ALC:0xff5a4a,4,.04);K.add(g,(e)=>{g.visible=Math.sin(e.t*80)>-.2;return e.t<.12})});
 K.at(.6,()=>{K.impact(.14,2.2);K.knock(foe,1.0,.2);const c=K.chest(foe);for(let i=0;i<16;i++){const s=fxBox(K,.08+Math.random()*.06,.08,.04,i%3?0x9a948a:0xbfe4ff,.95);s.position.copy(c);const v=K.V((Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4);
   K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;s.rotation.z+=.2;s.material.opacity=.95*(1-e.t/.6);return e.t<.6})}K.ring(c,0xff5a4a,1.2,.25,.6)});
 K.lamp(RED,(e)=>e.t<1.2&&[K.chest(foe),e.t<.42?0:e.t<.9?.8:Math.max(0,.8-(e.t-.9)*2.6)],.45);return .6};
// Close Combat (Brotherhood: an Ishvalan warrior monk; he fights hand to hand, fast straight punches and heavy kicks
// even without his alchemy): he steps in with a left jab, a right cross, then a spinning back kick to the chest
MV.scar_strike=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o;const a0=K.V();const sp=spotBy(K,me,foe,.95);
 K.at(.02,()=>{a0.copy(me.pos);K.add(K.group(),(e)=>{if(me.o!==o0)return false;me.pos.lerpVectors(a0,sp,ease(clamp01(e.t/.2)));me.vel.set(0,0,0);return e.t<.2})});
 swing(K,me,[[0,{aL:-1.2,aLf:-1.4,aR:-1.0,aRf:-1.6,crouch:.15,lean:.1}],[.2,{aL:-1.2,aLf:-1.4,aR:-1.0,aRf:-1.6,crouch:.15}],[.28,{aL:-1.6,aLf:0,aLz:-.1,twist:-.4,lean:.25}],[.38,{aL:-1.2,aLf:-1.4,twist:0}],[.46,{aR:-1.6,aRf:0,aRz:-.1,twist:.5,lean:.3}],[.56,{aR:-1.0,aRf:-1.6,twist:0,lean:.1}],
  [.66,{twist:-1.6,lean:-.3,lR:-1.5,crouch:.05}],[.76,{twist:-2.6,lean:-.45,lR:-1.6}],[.95,{twist:0,lean:0,lR:0,aR:-.3,aRf:-.3,aL:-.3,aLf:-.3}],[1.1,{}]],{hold:.05,rate:34});
 K.at(.28,()=>{K.impact(.04,1);K.knock(foe,.15,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.46,()=>{K.impact(.06,1.3);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});
 K.at(.76,()=>{K.impact(.1,2);K.knock(foe,1.1,.25);K.ring(K.chest(foe),0xffffff,1.1,.25,.6)});return .76};
// Pursuit (Brotherhood: the hunter of State Alchemists, walking steadily after his target): Scar draws off his dark
// glasses, his red eyes catch the light, and he advances on the enemy with slow, heavy strides
MV.scar_pressure=(K,me,foe)=>{me.flags.hold=K.now()+1.4;const o0=me.o,f=fwd(K,me);
 K.at(0,()=>{if(me.b.glasses)me.b.glasses.visible=true});
 swing(K,me,[[0,{aR:-1.9,aRz:-.4,aRf:-1.6,look:-.1}],[.3,{aR:-2.1,aRz:-.3,aRf:-1.8,look:.05}],[.45,{aR:-.9,aRz:.2,aRf:-1.0,look:.05}],[.6,{aR:-.2,aRf:-.3,look:.05}],[1.4,{look:.05}],[1.5,{}]],{hold:.05,rate:18});
 K.at(.32,()=>{if(me.o!==o0||!me.b.glasses)return;me.b.glasses.visible=false;const g=K.group(K.box(.09,.06,.02,0x101014,-.065,0,0),K.box(.09,.06,.02,0x101014,.065,0,0),K.box(.05,.015,.02,0x101014,0,.01,0));g.position.copy(K.hand(me,'aR'));K.add(g,(e)=>{g.position.copy(K.hand(me,'aR'));return e.t<.25})});
 K.at(.4,()=>{for(const x of [-.065,.065]){const gl=K.glow(.05,RED,.9);gl.castShadow=false;K.add(gl,(e)=>{if(me.o!==o0)return false;me.b.head.updateMatrixWorld(true);gl.position.copy(me.b.head.localToWorld(K.V(x,.165,.17)));gl.scale.setScalar(1+Math.sin(e.t*8)*.2);gl.material.opacity=.9*(e.t>.8?Math.max(0,1-(e.t-.8)/.3):1);return e.t<1.1})}});
 const a0=K.V();K.at(.6,()=>{a0.copy(me.pos);const to=a0.clone().addScaledVector(f,.9);S3.tj.legsWalk(K,me,0,.7);K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/.7);me.pos.lerpVectors(a0,to,k);me.vel.set(0,0,0);
   if(Math.floor(e.t*3)!==Math.floor((e.t-.016)*3)){K.impact(.01,.4);K.flatRing(me.pos.clone().setY(.1),0x8a2a2a,.6,.25,.4)}return e.t<.7})});
 K.lamp(0x8a1a1a,(e)=>e.t<1.5&&[K.chest(me),e.t<.4?0:e.t<1.2?.5:Math.max(0,.5-(e.t-1.2)*2)],.8);return 0};
// Ground Destruction (Brotherhood: cornered, he slams his right hand into the ground and blows the street apart): he
// drops and drives his palm into the cobbles; cracks race through the street to the enemy and the ground beneath it
// erupts in flying stone
MV.scar_terrain=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);swing(K,me,[[0,{aR:-2.6,aRz:-.1,aRf:-.3,crouch:.1}],[.3,{aR:-2.7,aRf:-.3,crouch:.15,look:-.1}],[.42,{aR:-.7,aRz:-.1,aRf:-.1,crouch:.55,lean:.6,aL:-.3,aLz:.4,look:-.3}],[.95,{crouch:.55,lean:.6,aR:-.7,aRf:-.1}],[1.2,{}]],{hold:.05,rate:28});
 K.at(.42,()=>{const p=me.pos.clone().addScaledVector(f,.55).setY(.07);K.impact(.08,1.4);zap(K,p,.45,6,0xff5a4a);K.dust(p,6,.3,0x8a8a8c,.7);K.flatRing(p,0xff5a4a,.8,.25,.6);
  const b=foe.pos.clone().setY(.07);for(let j=0;j<3;j++){let q=p.clone();const n=7;for(let i=1;i<=n;i++){const t=b.clone().lerp(p,1-i/n).addScaledVector(K.V(f.z,0,-f.x),(j-1)*.3*Math.sin(i/n*Math.PI)+(Math.random()-.5)*.15);const c=fxBox(K,.05,.012,q.distanceTo(t)+.02,0x1a1a1e,.9);c.position.copy(q).lerp(t,.5);c.lookAt(t);const qq=q.clone();K.at(i*.03,()=>K.add(c,(e)=>{c.material.opacity=.9*(e.t>.9?Math.max(0,1-(e.t-.9)/.3):1);return e.t<1.2}));q=t}}});
 K.at(.66,()=>{const c=foe.pos.clone();K.impact(.14,2.4);K.knock(foe,.9,1.0);K.dust(c,14,.4,0x8a8a8c,1.2);K.scorch(c,.9,0x2a2a2e,.6,6);
  for(let i=0;i<16;i++){const s=K.box(.14+Math.random()*.14,.06,.12,[0x7a7a7e,0x6e6e74,0x84828a][i%3]);s.castShadow=false;s.position.copy(c).add(K.V((Math.random()-.5)*.7,.1,(Math.random()-.5)*.7));const v=K.V((Math.random()-.5)*3.5,3+Math.random()*3,(Math.random()-.5)*3.5);
   K.add(s,(e,dt)=>{v.y-=9.8*dt;s.position.addScaledVector(v,dt);s.rotation.x+=dt*6;s.rotation.y+=dt*4;return e.t<1.1&&s.position.y>-.1})}});return .66};

Object.assign(S3.meta,{scar_deconstruct:{d:.6,len:1.4},scar_strike:{d:.76,len:1.3},scar_pressure:{d:0,len:1.6},scar_terrain:{k:'big',d:.66,len:1.5}});
// win pose: he slides his dark glasses back on with his right hand, the left at his side, head lowered
S3.wins=S3.wins||{};S3.wins.scar=(K,me)=>{if(me.b.glasses)me.b.glasses.visible=true;K.pose(me,{aR:-2.0,aRz:-.35,aRf:-1.7,aL:-.1,look:-.15,lean:.03})};
})();
