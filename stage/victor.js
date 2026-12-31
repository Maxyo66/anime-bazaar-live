// Victor (Undead Unluck), Andy's story boss: the Undead's original, older personality, fought inside Andy's oldest
// memory - Washington, D.C., the night of 15 April 1865 - and that night street is his ground.
// Look (anime, the cards): Andy's huge body, but long wild black hair falling past his shoulders, green-tinged eyes and a
// sharp grin; an open white shirt hanging off him, black hakama-like trousers, bare feet. Will Not Die: perfect
// regeneration; severed limbs flung like blades (Victor Unleashed); a glare of ancient will; Division Bullet - his fingertips
// fired off as bullets that each become a whole copy of him. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.uu||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.fr||!S3.dn||!S3.jw)return;const F=S3.figs,G=S3.grounds,MV=S3.moves;
const {clamp01,ease,kiBall}=S3.fx;const {swing,spray,fxBox}=S3.tj;const {fwd}=S3.ed;const {strand}=S3.fr;const {streaks,REST}=S3.dk;const {after,person,cap,healGlow,sparkle}=S3.sai;const {glowBox,slash,burnAt}=S3.jw;
const {regrow,blood,redMoon,threads}=S3.uu;const {bloodBurst,runTo}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const SK=0xe2c0a0,SK2=0xc49c7c,HB=0x141418,HB2=0x22262a,SHIRT=0xf0f0ea,PANTS=0x16161c,BLD=0xc8102e,GEYE=0x6ad89a,WHITE=0xffffff;

F.victor={height:1.94,build:K=>{const {g,b}=person(K,{top:SK,pants:PANTS,sleeve:SK,cuff:SK,hand:SK,skin:SK,shoe:SK,hip:.92,legH:.88,neck:.74,eye:GEYE,eh:.028,brow:HB,browTilt:-.24,mouth:0x7a4a3a,mw:.09,bw:.46,bd:.27});
 b.body.add(K.box(.5,.34,.29,SK,0,.42,0),K.box(.21,.13,.02,SK2,-.115,.47,.146),K.box(.21,.13,.02,SK2,.115,.47,.146));for(let i=0;i<3;i++)for(const sd of [-1,1])b.body.add(K.box(.09,.07,.02,SK2,sd*.05,.3-i*.08,.136));
 // bare-chested, as in the anime (the owner 12-11): no shirt at all, the muscle shaded in (pecs, abs above, collarbones and
 // shoulder blades here); loose dark trousers held with a sash
 b.body.add(K.box(.48,.08,.3,0x2a2a30,0,.07,0));for(const sd of [-1,1]){const c=K.box(.17,.022,.02,SK2,sd*.1,.6,.146);c.rotation.z=sd*.18;b.body.add(c);b.body.add(K.box(.15,.16,.02,SK2,sd*.1,.46,-.146))}b.body.add(K.box(.02,.3,.02,SK2,0,.2,.138));
 for(const k of ['lLk','lRk'])if(b[k])b[k].add(K.box(.2,.5,.22,PANTS,0,-.25,0));for(const l of [b.lL,b.lR])if(l)l.add(K.box(.22,.4,.24,PANTS,0,-.2,0));
 // the wild black mane: spiky locks bursting up and back and falling past the shoulders, a ragged fringe
 const H=K.group(cap(K,HB,1.07,.28));for(let i=0;i<9;i++){const x=-.13+i*.033;H.add(strand(K,i%2?HB:HB2,[[x,.34,.1],[x*1.4,.3,.17],[x*1.6+(i%3-1)*.03,.18,.18],[x*1.8,.06,.17]],.045,.015))}
 for(let i=0;i<15;i++){const a=-1.8+i/14*3.6;H.add(strand(K,i%2?HB:HB2,[[Math.sin(a)*.16,.32,-Math.cos(a)*.1],[Math.sin(a)*.26,.36,-Math.cos(a)*.24],[Math.sin(a)*.3,.15,-Math.cos(a)*.34],[Math.sin(a)*.32,-.15,-Math.cos(a)*.36],[Math.sin(a)*.3,-.4,-Math.cos(a)*.34]],.065,.02))}
 for(let i=0;i<6;i++){const a=i/6*6.28;H.add(strand(K,HB,[[Math.cos(a)*.08,.38,Math.sin(a)*.07-.03],[Math.cos(a)*.2,.52,Math.sin(a)*.16-.08]],.05,.015))}b.hair=H;b.head.add(H);
 b.head.add(K.box(.12,.02,.012,0xe8e4dc,0,.075,.138));g.userData.b=b;return g}};

// Victor Unleashed (the card: Victor, wild grin): he rips off his own forearms one after another
// and flings them spinning like blades; each one slices the enemy and his arms are already back
MV.victor_cut=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,1.6);
 swing(K,me,[[0,REST],[.15,{aR:-2.4,aRz:-.3,aRf:-1.4,twist:.5,look:-.1}],[.3,{aR:-1.0,aRz:.4,aRf:-.1,twist:-.4,lean:.15},'out'],[.45,{aL:-2.4,aLz:.3,aLf:-1.4,twist:-.5}],[.6,{aL:-1.0,aLz:-.4,aLf:-.1,twist:.4,lean:.15},'out'],[.75,{aR:-2.4,aRz:-.3,aRf:-1.4,twist:.5}],[.9,{aR:-1.0,aRz:.4,aRf:-.1,twist:-.4,lean:.15},'out'],[1.35,REST]],{hold:.05,rate:28});
 [[.3,'aR'],[.6,'aL'],[.9,'aR']].forEach(([t,arm],i)=>K.at(t,()=>{if(me.o!==o0)return;const fa=me.b[arm+'f'];if(fa)fa.visible=false;const a=K.hand(me,arm),tg=K.chest(foe).add(K.V(0,(i-1)*.25,0));const piece=K.group(K.box(.17,.5,.18,SK,0,0,0),K.box(.16,.16,.17,SK,0,-.3,0),K.box(.18,.06,.19,BLD,0,.25,0));piece.traverse(m=>{if(m.isMesh)m.castShadow=false});piece.position.copy(a);
  K.fly(piece,a,tg,.2,.25,()=>{if(piece.parent)piece.parent.remove(piece);slash(K,tg,f,i%2?.7:-.7,0xe8203a,1.4,.3,.08);K.impact(.06,1.4);K.knock(foe,.4,.05);blood(K,tg,6,.6)});K.add(piece,()=>{piece.rotation.z+=.6;return !!piece.parent});blood(K,a,4,.5);
  K.at(.2,()=>{if(me.o===o0&&fa){fa.visible=true;fa.scale.setScalar(.01);K.add(K.group(),(e)=>{if(!fa.parent)return false;fa.scale.setScalar(Math.max(.01,ease(clamp01(e.t/.2))));return e.t<.2})}})}));return .5};

// Perfect Undead Regeneration (the card: Victor standing in a ruined street, wounds smoking shut): torn wide open, he
// spreads his arms and his body pulls itself back together - blood flowing back in from all round, steam rising - and he
// stands up whole
MV.victor_regen=(K,me)=>{const o0=me.o;hold(K,me,1.9);swing(K,me,[[0,REST],[.2,{crouch:.3,lean:.35,look:.3,aR:.2,aL:.2}],[.9,{crouch:.15,lean:.1,look:0,aR:-.4,aRz:.9,aL:-.4,aLz:-.9}],[1.4,{crouch:0,lean:-.1,look:-.2,aR:-.5,aRz:1.1,aL:-.5,aLz:-1.1}],[1.7,REST]],{hold:.05,rate:20});
 K.at(.2,()=>K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++){const s=fxBox(K,.07,.07,.07,j?BLD:0x8a0a1e,.95);const a=me.pos.clone().add(K.V((Math.random()-.5)*3,.05,(Math.random()-.5)*3));K.add(s,(e2)=>{const k=clamp01(e2.t/.4);s.position.lerpVectors(a,K.chest(me).add(K.V(0,(Math.random()-.5)*.6,0)),ease(k));return k<1})}if(Math.random()<.4){const st=fxBox(K,.15,.15,.15,0xe8e4e0,.4);st.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.5,0,(Math.random()-.5)*.5));K.add(st,(e2)=>{st.position.y+=.02;st.scale.setScalar(1+e2.t*2);st.material.opacity=.4*(1-e2.t/.7);return e2.t<.7})}return e.t<1.2}));
 healGlow(K,me,0xff5a6a,.4,1.0);K.at(1.3,()=>{if(me.o===o0)K.aura(me,.5,.3,0xc81e2a,0xffc8d0)});return .6};

// Ancient Will (the card: Victor's face close up, green-lit, staring): he fixes the enemy with a dead-eyed stare; his
// eyes flare green and the pressure of his will rolls out across the stage in dark rings that weigh the enemy down
MV.victor_will=(K,me,foe)=>{const o0=me.o;hold(K,me,1.6);swing(K,me,[[0,REST],[.3,{look:.2,lean:.08,aR:.15,aL:.15}],[1.2,{look:.22,lean:.08}],[1.45,REST]],{hold:.05,rate:16});
 K.at(.4,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);for(const sd of [-1,1]){const p=me.b.head.localToWorld(K.V(sd*.065,.165,.15));const g=glowBox(K,.06,.03,.02,0x9affc0,0,0,0,.95);g.position.copy(p);g.quaternion.copy(me.o.quaternion);K.add(g,(e)=>{if(me.o!==o0)return false;me.o.updateMatrixWorld(true);g.position.copy(me.b.head.localToWorld(K.V(sd*.065,.165,.15)));g.material.opacity=.95*Math.min(1,e.t/.2,(1-e.t)/.2+.2);return e.t<1})}});
 for(let i=0;i<4;i++)K.at(.5+i*.15,()=>{if(me.o===o0)K.flatRing(me.pos.clone().setY(.08),0x2a6a4a,2.5+i,.6,.5)});K.lamp(0x3aa86a,(e)=>e.t<1.6&&[K.head(me),e.t<.4?0:e.t<1?(e.t-.4)*.6:Math.max(0,.36-(e.t-1)*.6)],.4);
 K.at(.8,()=>{K.pose(foe,{crouch:.25,lean:.3,look:.3,aR:.2,aL:.2},.9);K.flag(foe,'hold',.6);foe.vel.set(0,0,0);for(let i=0;i<6;i++){const s=fxBox(K,.06,.5,.06,0x3aa86a,.5);const p=foe.pos.clone().add(K.V((Math.random()-.5)*.9,2.4,(Math.random()-.5)*.9));K.add(s,(e)=>{s.position.copy(p);s.position.y-=e.t*3;s.material.opacity=.5*(1-e.t/.6);return e.t<.6})}});return .8};

// Division Bullet (as in his fight with Spoil): Victor levels his hand at the enemy and fires off his own fingertips like
// bullets; each one swells in flight into a whole Victor - a full copy of him - that lands round the enemy and slices
// into it, one after another from every side, before the copies burst back into blood that streams home to him
MV.victor_burst=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);hold(K,me,2.9);
 swing(K,me,[[0,REST],[.25,{aR:-1.2,aRz:.25,aRf:-.9,look:-.05}],[.45,{aR:-1.57,aRz:0,aRf:0,twist:-.25,lean:.05,look:0},'out'],[.85,{aR:-1.5,aRz:0,aRf:-.1,twist:-.25,lean:.05}],[1.0,{aR:-1.4,aRz:.1,aRf:-.4,twist:0}],[2.5,REST]],{hold:.05,rate:24});
 const N=4,cps=[];
 for(let i=0;i<N;i++)K.at(.5+i*.08,()=>{if(me.o!==o0)return;me.o.updateMatrixWorld(true);const a=K.hand(me,'aR');blood(K,a,3,.4);const ang=Math.atan2(-f.x,-f.z)+(i-(N-1)/2)*1.35,land=foe.pos.clone().add(K.V(Math.sin(ang)*1.55,0,Math.cos(ang)*1.55));
  const bu=K.group(K.box(.09,.09,.16,0xe2c0a0,0,0,0),K.box(.1,.1,.06,BLD,0,0,-.09));bu.traverse(m=>{if(m.isMesh)m.castShadow=false});bu.position.copy(a);K.add(bu,(e)=>{const k=clamp01(e.t/.28);const to=land.clone().setY(1.0);bu.position.lerpVectors(a,to,k);bu.lookAt(to);bu.scale.setScalar(1+k*1.5);if(Math.random()<.7){const s=glowBox(K,.06,.06,.06,0xff3a3a,0,0,0,.8);s.position.copy(bu.position);K.add(s,(e2)=>{s.material.opacity=.8*(1-e2.t/.25);return e2.t<.25})}if(k>=1){bu.parent&&bu.parent.remove(bu);return false}return true});
  // the fingertip becomes him: the copy swells out of a splash of blood at full size and goes straight for the enemy
  K.at(.28,()=>{const cg=F.victor.build(K),cb=cg.userData.b;cg.position.copy(land);cg.rotation.y=Math.atan2(foe.pos.x-land.x,foe.pos.z-land.z);cg.scale.setScalar(.15);bloodBurst(K,land.clone().setY(1),8);cps.push(cg);const t0=.15+i*.12;
   K.add(cg,(e)=>{const t=e.t;cg.scale.setScalar(Math.min(1,.15+ease(clamp01(t/.18))*.85));cg.rotation.y=Math.atan2(foe.pos.x-cg.position.x,foe.pos.z-cg.position.z);
    const w=clamp01((t-t0)/.22),c=clamp01((t-t0-.22)/.12),r=clamp01((t-t0-.5)/.3);
    // wind-up: hand-blade high over the shoulder, body coiled; the cut: a hard diagonal chop through, weight forward
    cb.aR.rotation.x=-2.8*ease(w)+(2.2)*ease(c)+(.6*ease(r));cb.aR.rotation.z=.4*ease(w)-.9*ease(c)+.5*ease(r);cb.aRf.rotation.x=-.6*ease(w)+.5*ease(c);cb.body.rotation.y=.5*ease(w)-.9*ease(c)+.4*ease(r);cb.body.rotation.x=.25*ease(c)-.25*ease(r);
    if(c>0&&!cg.userData.hit){cg.userData.hit=1;const p=K.chest(foe),d=K.chest(foe).sub(cg.position.clone().setY(1.1)).normalize();slash(K,p,d,(i%2?.9:-.9),0xe8203a,1.8,.3,.1);K.impact(.08,1.6);K.knock(foe,.25,.05);bloodBurst(K,p,6,d)}
    return t<t0+1.0});
   K.at(t0+.95,()=>{const c=cg.position.clone().setY(1);cg.parent&&cg.parent.remove(cg);bloodBurst(K,c,10);for(let j=0;j<10;j++){const s=fxBox(K,.08,.08,.08,j%2?BLD:0x8a0a1e,.95);s.position.copy(c);const a2=c.clone().add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,(Math.random()-.5)*.6));K.add(s,(e2)=>{const k=clamp01(e2.t/.4);s.position.lerpVectors(a2,K.chest(me),ease(k));return k<1})}})})});
 K.lamp(0xff2a2a,(e)=>e.t<2.6&&[K.chest(foe),e.t<.8?0:e.t<1.4?(e.t-.8)*.7:Math.max(0,.42-(e.t-1.4)*.4)],.6);
 K.at(1.75,()=>{const p=K.chest(foe);K.impact(.18,3.2);K.knock(foe,1.8,.5,.4);bloodBurst(K,p,14,f)});return 1.14};

// Reattach (the card: Andy's severed arm being pressed back onto his shoulder): his arm hangs half off; he grabs it,
// jams it back onto the stump and it knits on with a crawl of red
MV.victor_stitch=(K,me)=>{const o0=me.o;hold(K,me,1.6);swing(K,me,[[0,REST],[.15,{aR:.4,aRz:.7,aRf:0,look:.2,lean:.05}],[.5,{aR:.3,aRz:.6,aL:-1.2,aLz:-.9,aLf:-1.0,twist:.3,look:.25}],[.8,{aR:0,aRz:.1,aL:-1.3,aLz:-.8,aLf:-1.3,twist:.2,look:.1}],[1.3,REST]],{hold:.05,rate:22});
 K.at(.15,()=>{if(me.o!==o0)return;blood(K,K.chest(me).add(K.V(0,.3,0)),10,.9);me.b.aR.position.y-=.08});K.at(.85,()=>{if(me.o!==o0)return;me.b.aR.position.y+=.08;for(let i=0;i<8;i++)K.at(i*.04,()=>{const s=glowBox(K,.03,.08,.02,BLD,0,0,0,.95);me.o.updateMatrixWorld(true);s.position.copy(me.b.aR.localToWorld(K.V((Math.random()-.5)*.2,.02,(Math.random()-.5)*.2)));K.add(s,(e)=>{s.material.opacity=.95*(1-e.t/.4);return e.t<.4})});healGlow(K,me,0xff5a6a,0,.5)});return .85};

// Will Not Die (story hook, once at 40% health): Victor laughs, his whole body knits back together in a red flood, and
// he grins at the enemy
S3.hooks=S3.hooks||{};S3.hooks.will_not_die=(K,me,foe)=>{if(!me||!me.b)return;MV.victor_regen(K,me,foe);K.at(1.4,()=>{if(me.b)K.pose(me,{look:-.3,aR:-.5,aRz:1.0,aL:-.5,aLz:-1.0},.8)})};
MV.will_not_die=(K,me,foe)=>{S3.hooks.will_not_die(K,me,foe);return .6};
S3.wins=S3.wins||{};S3.wins.victor=(K,me)=>{const o0=me.o;K.pose(me,{aR:-2.6,aRz:-.3,aRf:-.4,aL:-.3,aLz:-.5,look:-.3,lean:-.15,twist:.3});K.add(K.group(),(e)=>{if(me.o!==o0||!me.b)return false;me.b.head.rotation.z=Math.sin(e.t*14)*.05;return e.t<3})};

// ---------- ground: Washington, D.C., night of 15 April 1865 (Andy's oldest memory) ----------
// a packed-dirt street with a brick-paved sidewalk and wooden kerbs; three-storey brick terraces with tall sash windows,
// some lit by gaslight; Ford's Theatre's pale front with its five arched doors; cast-iron gas lamps; a horse-drawn
// carriage with its horse; hitching posts, barrels, a water trough; mourning bunting; a dark sky with stars
G.dc1865=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x161a28);K.sun(0xc8d0e8,.7,[-4,10,-3]);K.hemi(0x7a7e98,0x3a2e24,.95);
 const far=new T.Mesh(new T.PlaneGeometry(120,120),K.M(0x3e3428));far.rotation.x=-Math.PI/2;far.position.y=-.3;far.receiveShadow=true;K.world(far);
 K.world(K.box(26,.3,30,0x6a5a46,-4,-.15,0));
 // the street: packed earth with ruts, scattered stones; wheel ruts running its length
 {const c=[];for(let i=0;i<500;i++){const x=-5+r()*11,z=-14+r()*28,s=.1+r()*.2;c.push([s,.03,s,[0x6a5a46,0x5e503e,0x76644e,0x52463a][Math.floor(r()*4)],x,.015,z])}for(const x of [-1.2,1.2,2.8])for(let z=-14;z<14;z+=.5)c.push([.18,.02,.5,0x4e4234,x+(r()-.5)*.1,.012,z]);K.scatter(c)}
 // brick sidewalk and a wooden kerb on the far side
 {const c=[];for(let x=-8.5;x<-5.6;x+=.3)for(let z=-14;z<14;z+=.15)c.push([.28,.08,.13,[0x8a3e2e,0x9a4a36,0x7a3628][Math.floor(r()*3)],x,.04,z]);K.scatter(c);K.world(K.box(.2,.18,28,0x5a4030,-5.55,.09,0))}
 // terraces: brick fronts with stone sills, tall sash windows (some lit), cornices, chimneys
 const BR=[0x8a3e2e,0x7a3a2c,0x96503a,0x6e3428];
 const row=(x,z,w,h,col)=>{const g=K.group();g.position.set(x,0,z);K.world(g);g.add(K.box(3,h,w,col,0,h/2,0),K.box(3.3,.35,w+.1,0xd8ccb4,0,h+.15,0),K.box(.5,1.4,.6,col-0x101010,-.6,h+.7,w*.3));
  const fl=Math.floor(h/3.2);for(let f=0;f<fl;f++)for(let i=0;i<Math.floor(w/1.6);i++){const zz=-w/2+.8+i*1.6,yy=f*3.2+1.7;const lit=r()<.35;g.add(K.box(.06,1.7,.8,f===0&&i===0?0x3a2a1e:(lit?0x2e2418:0x14141c),1.52,yy,zz));if(lit)g.add(glowBox(K,.03,1.5,.62,0xffc870,1.55,yy-.05,zz,.8));g.add(K.box(.12,.08,.95,0xd8ccb4,1.54,yy-.9,zz),K.box(.1,.1,.95,0xd8ccb4,1.54,yy+.92,zz));
   if(f===0&&i===0)g.add(K.box(.3,.2,1.0,0xd8ccb4,1.6,.1,zz))}return g};
 for(let i=0;i<3;i++)row(-10,-12+i*4.6,4.4,9.6+(i%2)*3.2,BR[i%4]);row(-10,8.6,4.4,9.6,BR[3]);
 // Ford's Theatre: a tall pale front, five arched doorways at street level, rows of tall windows, a pediment
 {const g=K.group();g.position.set(-10,0,2.6);K.world(g);g.add(K.box(3,12,8,0xc8bca4,0,6,0),K.box(3.3,.5,8.4,0xe0d6c0,0,12.25,0));const pd=K.cone(5,1.6,0xd8ccb4,0,13.3,0,4);pd.scale.set(.25,1,1);pd.rotation.y=Math.PI/4;g.add(pd);
  for(let i=0;i<5;i++){const z=-3.2+i*1.6;g.add(K.box(.08,2.6,1.1,0x3a2a1e,1.52,1.3,z),K.cyl(.55,.55,.08,0x3a2a1e,1.52,2.6,z,10).rotateZ(Math.PI/2),glowBox(K,.03,2.2,.85,0xffc070,1.56,1.2,z,i%2?.75:.4));for(let f=0;f<2;f++)g.add(K.box(.06,2.0,.7,f?0x14141c:0x2e2418,1.52,5.5+f*3.4,z),K.box(.14,.1,.86,0xe0d6c0,1.55,4.45+f*3.4,z))}
  for(let i=0;i<5;i++)g.add(K.box(.04,.6,1.4,i%2?0x1a1a1e:0x3a3a48,1.53,10.8,-3.2+i*1.6))}
 // gas lamps: cast-iron posts with glass lanterns and their pools of light
 for(const z of [-10,-3.5,3,9.5]){const g=K.group();g.position.set(-5.2,0,z);K.world(g);g.add(K.cyl(.07,.1,3.4,0x1e1e22,0,1.7,0,8),K.box(.36,.05,.36,0x1e1e22,0,3.45,0),glowBox(K,.3,.42,.3,0xffd080,0,3.7,0,.9),K.cone(.26,.26,0x1e1e22,0,4.05,0,4));const pool=new T.Mesh(new T.CircleGeometry(1.8,16),K.BM(0xffd080,.08));pool.rotation.x=-Math.PI/2;pool.position.set(0,.07,0);g.add(pool)}
 // a carriage and its horse at the kerb
 {const g=K.group();g.position.set(-3.9,0,4.4);g.userData.tag='carriage';K.world(g);g.add(K.box(1.5,1.3,2.0,0x1a1a20,0,1.4,0),K.box(1.6,.1,2.2,0x2a2a30,0,2.1,0),K.box(.04,.6,.8,0x3a3a48,.76,1.6,0),K.box(1.4,.12,.8,0x2a2a30,0,1.05,1.5));
  for(const [x,z,rr] of [[-.8,-.8,.6],[.8,-.8,.6],[-.75,1.2,.45],[.75,1.2,.45]]){const w=K.cyl(rr,rr,.08,0x6a4a2a,x,rr,z,12);w.rotation.z=Math.PI/2;g.add(w);g.add(K.box(.09,rr*1.8,.06,0x4a3220,x,rr,z))}
  g.add(K.box(.05,.05,2.0,0x4a3220,-.3,.9,2.6),K.box(.05,.05,2.0,0x4a3220,.3,.9,2.6));const h=K.group();h.position.set(0,0,3.6);h.userData.tag='horse';g.add(h);h.add(K.box(.55,.7,1.6,0x4a2e1e,0,1.35,0),K.box(.3,.7,.35,0x4a2e1e,0,1.85,.75),K.box(.24,.28,.55,0x4a2e1e,0,2.15,1.05),K.box(.08,.5,.4,0x1a120e,0,1.95,.55));for(const [x,z] of [[-.18,-.6],[.18,-.6],[-.18,.6],[.18,.6]])h.add(K.box(.12,1.0,.12,0x3a2418,x,.5,z));h.add(K.box(.08,.6,.08,0x1a120e,0,1.3,-.85))}
 // hitching posts, bales of newspapers, a water trough
 for(const z of [-1,5,12])K.world(K.cyl(.07,.07,1.1,0x3a3a40,-5.0,.55,z,8));for(const [x,z] of [[-7.6,-2],[-7.2,-1.5],[-7.8,6.5]]){const g=K.group();g.position.set(x,0,z);g.rotation.y=x*3;K.world(g);/* bound bales of newsprint */for(let k=0;k<2;k++){g.add(K.box(.62-k*.08,.34,.46,k?0xb0a68c:0xc4baa0,k*.05,.17+k*.35,0),K.box(.64-k*.08,.35,.04,0x4a3826,k*.05,.17+k*.35,.1),K.box(.04,.35,.48,0x4a3826,k*.05-.12,.17+k*.35,0))}}K.world(K.box(.6,.5,1.6,0x5a4030,-6.2,.25,10.8));K.world(K.box(.5,.08,1.5,0x3a4a5a,-6.2,.47,10.8));
 // mourning bunting draped along the terrace fronts
 for(let i=0;i<10;i++){const b=K.box(.06,.25,1.2,0x1a1a1e,-8.45,3.4+Math.sin(i)*.05,-12+i*2.4);b.castShadow=false;K.world(b)}
 /* the near side of the street: a kerb and brick pavement, area railings in front of basement steps, gas lamps, a pillar box, a horse trough and puddles holding the lamplight */
 {const c=[];K.world(K.box(.2,.18,34,0x5a4030,5.7,.09,-3));for(let x=5.9;x<9.6;x+=.3)for(let z=-20;z<14;z+=.15)c.push([.28,.08,.13,[0x8a3e2e,0x9a4a36,0x7a3628][Math.floor(r()*3)],x,.04,z]);K.scatter(c);
  for(let z=-19.5;z<13;z+=.42)K.world(K.box(.04,.9,.04,0x18181c,8.9,.45,z));K.world(K.box(.06,.06,32.6,0x18181c,8.9,.88,-3.3));
  for(const z of [-16,-6.2,12]){const g=K.group();g.position.set(6.1,0,z);K.world(g);g.add(K.cyl(.07,.1,3.4,0x1e1e22,0,1.7,0,8),K.box(.36,.05,.36,0x1e1e22,0,3.45,0),glowBox(K,.3,.42,.3,0xffd080,0,3.7,0,.9),K.cone(.26,.26,0x1e1e22,0,4.05,0,4))}
  {const g=K.group();g.position.set(6.4,0,-10.6);K.world(g);g.add(K.cyl(.26,.28,1.3,0x9a1e1a,0,.65,0,10),K.cyl(.3,.3,.08,0x7a1612,0,1.34,0,10),K.box(.24,.05,.02,0x14141c,0,1.08,.28))}
  K.world(K.box(.7,.55,2.2,0x6a6a70,6.5,.28,-1.5));K.world(K.box(.55,.05,2.0,0x2a3844,6.5,.56,-1.5));
  for(const [x,z,w,l] of [[2.2,-7.5,1.6,2.4],[-2.4,9,1.2,1.8],[3.4,6.6,1.0,1.4],[-1.8,-12,1.4,2.0]])for(let k=0;k<4;k++){const pd=K.cyl(.5,.5,.012,0x302c30,x+(r()-.5)*w*.6,.032+k*.001,z+(r()-.5)*l*.6,9);pd.scale.set(w*(.5+r()*.4),1,l*(.4+r()*.4));pd.rotation.y=r()*3;pd.castShadow=false;pd.receiveShadow=false;K.world(pd);if(k===0){const gl=K.cyl(.5,.5,.006,0xffc070,pd.position.x,.04,pd.position.z,8);gl.material=K.BM(0xa08050,.5);gl.material.transparent=true;gl.material.opacity=.35;gl.scale.set(w*.22,1,l*.12);gl.castShadow=false;K.world(gl)}}
  const c2=[];for(let i=0;i<60;i++){const x=-4+r()*9.5,z=-22+r()*8;c2.push([.1+r()*.2,.03,.1+r()*.2,[0x6a5a46,0x5e503e,0x76644e][Math.floor(r()*3)],x,.015,z])}K.scatter(c2);K.world(K.box(10,.3,8,0x6a5a46,0.5,-.15,-18))}
 // stars and a far skyline of low roofs and a church spire
 {const geo=new T.BoxGeometry(.18,.18,.18),m=new T.InstancedMesh(geo,K.BM(0xe8ecff,.8),80),o=new T.Object3D();for(let i=0;i<80;i++){const a=-Math.PI*.9+r()*Math.PI*.9;o.position.set(Math.cos(a)*55-6,24+r()*22,Math.sin(a)*55);o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.castShadow=false;K.world(m)}
 {const c=[];for(let i=0;i<18;i++){const x=-18-r()*12,z=-26+r()*52,w=3+r()*3,h=6+r()*8;c.push([w,h,w,[0x2a2228,0x302830,0x262028][Math.floor(r()*3)],x,h/2,z]);for(let k=0;k<4;k++)c.push([.4,.6,.1,r()<.4?0xffc870:0x14141c,x+w/2+.06,1.5+r()*(h-2),z+(r()-.5)*(w-.6)])}K.scatter(c)}
 K.world(K.box(2,10,2,0x3a3036,-22,5,-12));K.world(K.cone(1.3,6,0x2a2228,-22,13,-12,4));K.fog(0x161a28,40,90)};
S3.groundFor=Object.assign(S3.groundFor||{},{'Victor':'dc1865'});

S3.meta=Object.assign(S3.meta||{},{victor_cut:{d:.5,len:1.6},victor_regen:{d:.6,len:1.9,k:'quick'},victor_will:{d:.8,len:1.6},victor_burst:{d:1.14,len:2.9,k:'big'},victor_stitch:{d:.85,len:1.6,k:'quick'},will_not_die:{d:.6,len:1.9,k:'big'}});
})();
