// Vegeta on the pixel stage: his figure (base and his four forms), the friends who come in for their cards (Future
// Trunks, Bulma, Nappa, Cabba), and one staged move per card. Every move is its own animation.
// Look checked against the anime (dragonball.fandom.com appearance notes): Android/Cell-arc outfit, navy bodysuit under
// white armor with yellow shoulder straps, white gloves, white boots with yellow-striped tips; black hair spiking
// straight up with a sharp widow's peak. Cabba: dark blue undersuit, silver and yellow chest armor, dark hair swept to
// the side. No text, no full-screen flashes; energy moves light the stage in their colour.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx)return;const F=S3.figs,MV=S3.moves,human=S3.human;
const {side,summon,legs,friend,kiBall,beam,aimAt,ghost,spike,ADD,lerp,clamp01,ease}=S3.fx;
const SKIN=0xf1d1b4,NAVY=0x1f2a6b,WH=0xf2f2ee,YEL=0xe6c03a;
// fx boxes that glow (no shadows: a lit shape casting a dark shadow reads as a stick on the ground)
const fxBox=(K,w,h,d,c,o=1)=>S3.kit.bit(K,w,h,d,c,o);

// ---------- figures ----------
// arms with elbows: upper arm, forearm (pose keys aLf/aRf), glove
function elbowArms(K,b,skin,glove,len=.56){const up=len*.5;for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,up+.02,.16,skin,0,-up/2,0));
 const fo=K.group();fo.position.y=-up;fo.add(K.box(.135,up,.155,skin,0,-up/2,0),K.box(.155,up*.5,.17,glove,0,-up*.72,0),K.box(.13,.12,.15,glove,0,-up-.06,0));fo.userData.len=up+.08;a.add(fo);b[k]=fo}}
// Vegeta's hair: a dense flame of spikes standing straight up and back, with a sharp widow's peak at the front
const HAIR_V=[[0,.36,-.02,0,1,-.08,.52,.12],[-.1,.35,-.02,-.22,1,-.12,.46,.1],[.1,.35,-.02,.22,1,-.12,.46,.1],[-.15,.3,-.04,-.45,1,-.2,.38,.09],[.15,.3,-.04,.45,1,-.2,.38,.09],
 [0,.33,-.12,0,1,-.55,.44,.11],[-.08,.3,-.13,-.28,1,-.6,.36,.09],[.08,.3,-.13,.28,1,-.6,.36,.09],[0,.34,.15,0,-1,.3,.12,.05]];
function vegBuild(K,hairCol,eye,o={}){const bulk=o.bulk||1;const {g,b}=human(K,{hip:.78,leg:NAVY,shoe:WH,lw:.16,ld:.19,lx:.1,arm:SKIN,aw:.14*bulk,al:.54,sx:.31*bulk,sy:.6,neck:.8});
 for(const l of [b.lL,b.lR])l.add(K.box(.19,.24,.22,WH,0,-.62,.01),K.box(.19,.06,.1,YEL,0,-.7,.09));
 // torso built so no two faces share a plane (coplanar faces flicker): navy suit at the waist and over the shoulders,
 // white chest plate (narrower than the shoulders so the arms never cut into it), grey ab band, yellow straps running
 // over each shoulder from the front of the plate to the back
 const GR=0xcfcfc8,bw=bulk;
 b.body.add(K.box(.4*bw,.38,.24,NAVY,0,.19,0),K.box(.42*bw,.1,.27,GR,0,.33,0),K.box(.45*bw,.3,.29,WH,0,.52,0),K.box(.43*bw,.1,.22,NAVY,0,.685,0),K.box(.15,.1,.15,NAVY,0,.77,0),
  K.box(.02,.15,.012,0xdadad3,0,.53,.15),K.box(.15*bw,.05,.012,GR,-.08*bw,.405,.141),K.box(.15*bw,.05,.012,GR,.08*bw,.405,.141));
 for(const x of [-.13*bw,.13*bw])b.body.add(K.box(.075,.04,.33,YEL,x,.752,0),K.box(.075,.11,.02,YEL,x,.665,.158),K.box(.075,.11,.02,YEL,x,.665,-.158));
 elbowArms(K,b,SKIN,WH);if(bulk>1)for(const a of [b.aL,b.aR])a.scale.set(bulk,1,bulk);
 b.head.add(K.box(.29,.31,.28,SKIN,0,.15,0),K.box(.065,.03,.02,eye,-.065,.18,.145),K.box(.065,.03,.02,eye,.065,.18,.145),K.box(.08,.02,.02,0x3a2a22,-.065,.215,.146),K.box(.08,.02,.02,0x3a2a22,.065,.215,.146),K.box(.07,.015,.02,0x6a3b20,0,.07,.145),K.box(.03,.07,.05,SKIN,-.155,.16,0),K.box(.03,.07,.05,SKIN,.155,.16,0),K.box(.03,.04,.03,0xe2bfa0,0,.13,.15));
 b.hair=K.group(K.box(.31,.12,.31,hairCol,0,.35,-.01),K.box(.31,.22,.1,hairCol,0,.24,-.12),K.box(.04,.14,.26,hairCol,-.15,.28,-.03),K.box(.04,.14,.26,hairCol,.15,.28,-.03),K.box(.3,.05,.05,hairCol,0,.315,.135));
 for(const h of HAIR_V)b.hair.add(spike(K,hairCol,h));if(o.hairScale)b.hair.scale.setScalar(o.hairScale);b.head.add(b.hair);
 // the scouter he clips over his left eye for the Scouter card (hidden otherwise)
 b.scouter=K.group(K.box(.14,.11,.02,0x3cff7a,.075,.19,.16),K.box(.04,.12,.06,0xd8d8d0,.16,.17,.05),K.box(.02,.02,.12,0xd8d8d0,.14,.22,.1));b.scouter.children[0].material=K.BM(0x3cff7a,.75);b.scouter.visible=false;b.head.add(b.scouter);
 if(o.majin){const M=0x14080c;for(const [x,y,h,r] of [[-.045,.255,.06,0],[.045,.255,.06,0],[-.022,.262,.05,.5],[.022,.262,.05,-.5]]){const m=K.box(.014,h,.01,M,x,y,.146);m.rotation.z=r;b.head.add(m)}}
 if(o.aura){b.halo=K.glow(.45,o.aura,.12);b.halo.scale.set(.78,1.35,.78);b.halo.position.y=.05;b.body.add(b.halo)}if(o.bulk>1)b.body.scale.set(1,1.03,1.08);return g}
const flick=(op,sp=9)=>(f,t)=>{if(f.b.halo)f.b.halo.material.opacity=op+Math.sin(t*sp)*.03};
F.vegeta={height:1.64,build:K=>vegBuild(K,0x141418,0x16161c)};
F.vegeta_super={height:1.7,idle:flick(.1),build:K=>vegBuild(K,0xf6d33c,0x2fb7a8,{bulk:1.14,aura:0xffe27a,hairScale:1.08})};
F.vegeta_blue={height:1.68,idle:flick(.13,12),build:K=>vegBuild(K,0x2a5fe8,0x3a7aff,{aura:0x3a7aff,hairScale:1.05})};
F.vegeta_majin={height:1.68,idle:flick(.1,7),build:K=>vegBuild(K,0xf6d33c,0x2fb7a8,{majin:true,aura:0xffd84a,hairScale:1.06})};
F.vegeta_ego={height:1.7,idle:flick(.14,6),build:K=>vegBuild(K,0x9b3fd0,0xc04ad8,{bulk:1.1,aura:0x9b3fd0,hairScale:1.06})};
// Future Trunks on arrival: center-parted lavender hair, cropped blue jacket, charcoal pants and ochre boots.
function trLoft(K,rows,col,N=12){const P=[],I=[];for(const [y,rx,rz,cx=0,cz=0] of rows)for(let j=0;j<N;j++){const a=j/N*2*Math.PI;P.push(cx+rx*Math.cos(a),y,cz+rz*Math.sin(a));}
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;I.push(a,a+N,b,b,a+N,b+N);}
 const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return new K.T.Mesh(g,K.M(col));}
F.trunks={height:1.78,build:K=>{
 const J=0x5678b7,CU=0x5678b7,LL=0x42444e,HA=0xa68acb,BOOT=0xc19a45,BLACK=0x30303a;
 const {g,b}=human(K,{hip:.79,leg:LL,shoe:BOOT,lw:.19,ld:.21,lx:.112,arm:J,aw:.16,al:.56,sx:.265,sy:.555,neck:.655});
 b.body.add(trLoft(K,[[-.105,.01,.01],[-.06,.215,.133],[.04,.215,.143],[.112,.184,.117],[.128,.01,.01]],LL),
  trLoft(K,[[.06,.01,.01],[.085,.167,.11],[.3,.195,.132],[.54,.204,.126],[.63,.128,.09],[.661,.016,.016]],BLACK),
  trLoft(K,[[.612,.078,.073],[.71,.076,.064],[.73,.01,.01]],SKIN));
 const jacket=trLoft(K,[[.198,.199,.137],[.23,.215,.141],[.34,.228,.145],[.51,.253,.144],[.577,.248,.129],[.636,.095,.079]],J,20);
 // Open the front without an overlapping black face. The tank top shows through the missing wedge.
 {const idx=jacket.geometry.index.array,I=[];for(let i=0;i<idx.length;i+=6){const j=(i/6)%20;if(j<3||j>6)I.push(...idx.slice(i,i+6));}jacket.geometry.setIndex(I);jacket.geometry.computeVertexNormals();jacket.material=K.M(J).clone();jacket.material.side=K.T.DoubleSide;}
 b.body.add(jacket);
 for(const s of [-1,1]){
  const lap=K.box(.061,.369,.047,CU,s*.121,.432,.136);lap.rotation.z=s*.15;b.body.add(lap);

 }
 b.body.add(K.box(.086,.053,.025,0x736a5e,0,.085,.116));
 for(const [i,l] of [b.lL,b.lR].entries()){
  l.clear();l.add(trLoft(K,[[-.615,.088,.081,0,.018],[-.55,.087,.088,0,.018],[-.425,.102,.103,0,-.009],[-.305,.108,.11,0,.013],[-.192,.117,.122,0,.022],[-.06,.121,.124],[.053,.109,.116],[.083,.009,.009]],LL));
  l.add(trLoft(K,[[-.786,.089,.138,0,.044],[-.748,.096,.145,0,.052],[-.698,.094,.121,0,.038],[-.635,.091,.091,0,.015],[-.564,.093,.088,0,.011],[-.551,.004,.004,0,.011]],BOOT),
  trLoft(K,[[-.79,.005,.005,0,.05],[-.786,.092,.143,0,.049],[-.762,.098,.147,0,.048],[-.747,.094,.141,0,.047]],BOOT));
 }
 for(const [a,key] of [[b.aL,'aLf'],[b.aR,'aRf']]){
  a.clear();a.add(trLoft(K,[[-.294,.075,.076],[-.254,.081,.082],[-.142,.089,.083],[-.045,.106,.099],[.033,.097,.094],[.072,.006,.006]],J));
  const elbow=K.group();elbow.position.y=-.273;elbow.add(trLoft(K,[[-.272,.066,.066],[-.228,.078,.074],[-.145,.076,.073],[-.045,.076,.076],[.032,.078,.077],[.09,.006,.006]],J),
    trLoft(K,[[-.274,.066,.067],[-.253,.072,.071],[-.218,.073,.073]],CU),
    trLoft(K,[[-.377,.034,.038],[-.347,.063,.051],[-.282,.06,.054],[-.254,.048,.04]],SKIN));a.add(elbow);b[key]=elbow;
 }
 const mark=K.cyl(.057,.057,.013,0xa8bbd7,-.092,-.07,.008,12);mark.rotation.z=Math.PI/2;b.aL.add(mark);
 const ink=K.box(.008,.036,.053,0x5575ad,-.101,-.069,.009);
 b.head.add(trLoft(K,[[-.012,.053,.062,0,.017],[.027,.089,.091,0,.017],[.081,.129,.113,0,.013],[.15,.142,.122,0,.007],[.225,.135,.115],[.277,.105,.093],[.288,.008,.008]],SKIN,16));
 for(const s of [-1,1]){
  const ear=K.ball(.046,SKIN,s*.132,.134,-.012,1);ear.scale.set(.46,1,.65);b.head.add(ear);
  const white=K.box(.078,.036,.013,0xb7a0ae,s*.064,.16,.123);white.rotation.z=s*.12;b.head.add(white);
  b.head.add(K.box(.044,.044,.022,0x655371,s*.060,.163,.128));
  const brow=K.box(.090,.023,.015,0x6b4d6a,s*.064,.193,.124);brow.rotation.z=s*.26;b.head.add(brow);
 }
 b.head.add(K.box(.05,.058,.025,0xe6bdab,0,.12,.125));
 b.head.add(trLoft(K,[[.118,.08,.054,0,-.088],[.175,.135,.083,0,-.061],[.25,.157,.132,0,-.024],[.298,.154,.134,0,-.007],[.347,.122,.111,0,-.005],[.38,.073,.079,0,-.006],[.39,.005,.004,0,-.008]],HA,16));
 for(const [s,w,t] of [[-1,.078,.135],[1,.099,.115]]){
  b.head.add(trLoft(K,[[t,.007,.006,s*.119,.105],[t+.071,.034,.035,s*.11,.12],[.275,.065,.061,s*.073,.093],[.335,w,.089,s*.051,.048],[.372,.048,.047,s*.033,.033],[.381,.006,.007,s*.017,.021]],HA,12));
 }
 const strap=K.box(.05,.54,.022,0x775765,-.056,.377,.153);strap.rotation.z=-.54;b.body.add(strap);
 const mouth=K.V(.232,.64,-.213),axis=K.V(-.60,-.80,-.035).normalize(),y=K.V(0,1,0);
 const sheath=K.group(K.box(.086,.636,.082,0x7d5659,0,.356,0),K.box(.096,.069,.094,0x70413b,0,.046,0),K.box(.082,.059,.078,0xa57858,0,.661,0));
 sheath.position.copy(mouth);sheath.quaternion.setFromUnitVectors(y,axis);b.body.add(sheath);
 const blade=trLoft(K,[[.039,.03,.019],[.09,.031,.017],[.59,.027,.015],[.681,.003,.004]],0xb6c4d2,4);
 const sword=K.group(blade,K.box(.159,.052,.082,0xc79d54,0,.015,0),K.box(.059,.148,.055,0x573e43,0,-.081,0),K.box(.069,.035,.062,0xba8a4a,0,-.155,0));
 sword.position.copy(mouth);sword.quaternion.copy(sheath.quaternion);b.body.add(sword);
 b.sword=sword;b.blade=blade;b.mouth=mouth;b.scabbardAxis=axis;b.swordGrip=K.group();b.swordGrip.position.set(0,-.318,0);b.aRf.add(b.swordGrip);blade.visible=false;
 b.aR.rotation.z=.13;b.aL.rotation.z=-.14;return g;
}};

function bulmaOval(K,parent,color,x,y,z,rx,ry,rz){
 const m=new K.T.Mesh(new K.T.SphereGeometry(1,12,8),K.M(color));m.position.set(x,y,z);m.scale.set(rx,ry,rz);parent.add(m);return m;
}
function bulmaBadge(K){
 // Mipmapped lettering remains a single detail instead of flickering little geometry strokes.
 const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');
 ctx.font='900 42px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#56354b';ctx.fillText('BULMA',128,33);
 const tex=new K.T.CanvasTexture(c);tex.colorSpace=K.T.SRGBColorSpace;
 const mat=new K.T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,opacity:.56});mat.userData.own=true;
 mat.addEventListener('dispose',()=>tex.dispose());
 const m=new K.T.Mesh(new K.T.PlaneGeometry(.24,.061),mat);m.position.set(0,.365,.143);m.rotation.x=-.065;m.userData.figPart=true;return m;
}
function bulmaArm(K,b,key,target,pole){
 const a=b[key],el=b[key+'f'],d=target.clone().sub(a.position),L1=.236,L2=.25;
 const r=Math.max(.055,Math.min(L1+L2-.003,d.length()));d.normalize();
 const along=(L1*L1-L2*L2+r*r)/(2*r),high=Math.sqrt(Math.max(0,L1*L1-along*along));
 const bend=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),first=d.clone().multiplyScalar(along).addScaledVector(bend,high);
 const next=d.clone().multiplyScalar(r).sub(first),down=K.V(0,-1,0);
 a.quaternion.setFromUnitVectors(down,first.normalize());el.quaternion.setFromUnitVectors(down,next.normalize().applyQuaternion(a.quaternion.clone().invert()));
}
function bulmaFoot(K,l,y,z,knee,x=0){
 const leg=l.userData,skin=leg.skin.geometry,p=skin.attributes.position,base=leg.base;
 for(let i=0;i<p.count;i++){
  const j=i*3,u=clamp01(-base[j+1]/.57),bend=4*u*(1-u);
  p.setXYZ(i,base[j]+x*u,base[j+1]+y*u,base[j+2]+z*u+knee*bend);
 }
 leg.bent=[y,z,knee];p.needsUpdate=true;skin.computeVertexNormals();leg.foot.position.set(x,y,z);
}
function bulmaCapsule(K){
 const C=0xf6f1e8,R=0xe94350,D=0x445464;
 const o=K.group(trLoft(K,[[-.065,0,0],[-.054,.026,.026],[-.035,.034,.034],[.038,.034,.034],[.048,.029,.029],[.051,0,0]],C),
  trLoft(K,[[.032,.028,.028],[.035,.035,.035],[.059,.035,.035],[.069,.027,.027],[.071,0,0]],R),
  trLoft(K,[[.063,.014,.014],[.078,.015,.015],[.079,0,0]],D));
 o.userData.bulmaEffect='capsule';return o;
}
// Original Dragon Ball debut: aqua ponytail, red bow, pink belted tunic,
// mauve scarf, blue glove/cuffs and tall blue-violet shoes.
F.bulma={height:1.61,build:K=>{
 const skin=0xeabda4,hair=0x4aa8a2,pink=0xe694b6,hem=0xdb88af,bow=0xce5363,scarf=0xac82ac,blue=0x60899b,shoe=0x8581ae,sock=0x8ea8ba,ink=0x343050,leather=0xa26d7d;
 const {g,b}=human(K,{hip:.735,leg:skin,shoe,lw:.112,ld:.125,lx:.091,arm:skin,aw:.09,al:.46,sx:.201,sy:.487,neck:.569});
 const dress=trLoft(K,[[-.275,.199,.128,0,.004],[-.253,.206,.138,0,.006],[-.14,.189,.128,0,.002],[-.012,.156,.109],[.12,.149,.105],[.29,.165,.127],[.405,.181,.126],[.492,.174,.111],[.526,.087,.079],[.538,.041,.047]],pink,24);
 dress.geometry.clearGroups();dress.geometry.addGroup(0,24*6,1);dress.geometry.addGroup(24*6,dress.geometry.index.count-24*6,0);dress.material=[K.M(pink),K.M(hem)];
 b.dress=dress;b.body.add(dress,bulmaBadge(K),
  trLoft(K,[[.088,.158,.116],[.126,.158,.115]],leather,20),
  trLoft(K,[[.492,.062,.059],[.59,.059,.057],[.6,.038,.045]],skin));
 const pouch=K.group(K.box(.088,.147,.087,0x9c7396,0,-.045,0),K.box(.099,.055,.095,0xa581a2,0,.025,.005));
 pouch.position.set(-.163,.078,.031);pouch.rotation.z=-.24;pouch.rotation.y=-.45;
 b.body.add(pouch);
 b.body.add(trLoft(K,[[.501,.077,.075],[.521,.091,.081],[.548,.079,.076],[.567,.065,.069]],scarf,16));
 bulmaOval(K,b.body,scarf,.062,.520,.064,.046,.037,.033);
 const tips=K.group(),tail=trLoft(K,[[-.128,.022,.009,.028,.008],[-.087,.033,.014,.017,.009],[0,.038,.014]],scarf,10);
 tips.add(tail);tips.position.set(.074,.516,.079);tips.rotation.z=.42;b.body.add(tips);b.scarf=tips;
 for(const [i,l] of [b.lL,b.lR].entries()){
  l.clear();
  const s=trLoft(K,[[-.593,.047,.049,0,.002],[-.529,.05,.052],[-.443,.057,.061],[-.339,.052,.057,0,.008],[-.265,.065,.073],[-.156,.074,.078],[-.033,.076,.079],[.03,.067,.068]],skin,12);
  s.material=[K.M(skin),K.M(0xa35880)];s.geometry.clearGroups();s.geometry.addGroup(0,5*72,0);s.geometry.addGroup(5*72,s.geometry.index.count-5*72,1);
  const foot=K.group(trLoft(K,[[-.735,.007,.008,0,.049],[-.732,.058,.115,0,.054],[-.707,.062,.115,0,.055],[-.687,.061,.108,0,.057]],0xc6bbcc),
   trLoft(K,[[-.697,.059,.106,0,.052],[-.658,.062,.112,0,.054],[-.62,.055,.087,0,.035],[-.599,.051,.056,0,.008],[-.565,.052,.055,0,.006]],shoe),
   trLoft(K,[[-.598,.052,.056,0,.005],[-.544,.053,.055,0,.004]],sock));

  for(const m of foot.children)m.userData.figPart=true;
  l.add(s,foot);l.userData={skin:s,foot,base:new Float32Array(s.geometry.attributes.position.array)};
 }
 for(const [a,key,sg] of [[b.aL,'aLf',-1],[b.aR,'aRf',1]]){
  a.clear();
  a.add(trLoft(K,[[-.255,.043,.045],[-.204,.046,.049],[-.121,.052,.054],[-.057,.061,.063],[.013,.052,.052],[.044,.006,.006]],skin));
  const el=K.group(trLoft(K,[[-.202,.038,.040],[-.153,.042,.044],[-.082,.046,.045],[-.018,.049,.048],[.016,.035,.038]],skin));
  el.position.y=-.236;el.userData.len=.25;
  el.add(trLoft(K,[[-.220,.041,.043],[-.192,.044,.046],[-.157,.044,.043]],blue));
  const hand=K.group(trLoft(K,[[-.033,.016,.021],[-.018,.041,.043],[.016,.041,.044]],blue));
  hand.position.y=-.216;bulmaOval(K,hand,skin,sg*.020,-.024,.018,.027,.034,.030);
  el.add(hand);a.add(el);b[key]=el;b[key+'Hand']=hand;
  const sleeve=bulmaOval(K,a,pink,-sg*.004,.013,-.014,.057,.062,.059);
  sleeve.userData.figPart=true;a.rotation.z=sg*.08;
 }
 const head=b.head;
 head.add(trLoft(K,[[.014,.036,.042,0,.035],[.043,.080,.078,0,.03],[.082,.114,.104,0,.014],[.142,.133,.125],[.235,.136,.127],[.29,.112,.114],[.335,.028,.033]],skin,24));
 for(const s of [-1,1]){
  bulmaOval(K,head,skin,s*.129,.13,-.008,.029,.048,.031);
  bulmaOval(K,head,0x577471,s*.059,.156,.124,.028,.026,.012);
 }
 bulmaOval(K,head,0xe7ac91,0,.116,.124,.023,.027,.032);
 // Seamless hair cap with a shaped fringe: the crown blends into the longer nape.
 const P=[],I=[],N=32,J=9;
 for(let j=0;j<=J;j++)for(let i=0;i<N;i++){
  const a=i/N*2*Math.PI,s=Math.sin(a),f=Math.max(0,s),u=j/J,angle=u*(1.94-.26*f+.12*Math.sin(a*2+.66)*f),d=Math.sin(angle);
  P.push(.150*Math.cos(a)*d,.219+.142*Math.cos(angle),-.014+.153*s*d);
  if(j<J){const x=j*N+i,y=j*N+(i+1)%N;I.push(x,y,x+N,y,y+N,x+N);}
 }
 const hg=new K.T.BufferGeometry();hg.setAttribute('position',new K.T.Float32BufferAttribute(P,3));hg.setIndex(I);hg.computeVertexNormals();
 const hm=K.M(hair).clone();hm.side=K.T.DoubleSide;hm.userData.own=true;
 head.add(new K.T.Mesh(hg,hm));
 const pony=K.group(trLoft(K,[[-.277,.016,.028,.038,-.098],[-.235,.041,.052,.025,-.094],[-.166,.059,.062,.014,-.081],[-.074,.063,.06,.005,-.052],[.00,.046,.039],[.035,.014,.014]],0x409c99,16));
 pony.position.set(.014,.267,-.139);pony.rotation.x=-.19;head.add(pony);b.ponytail=pony;
 const ribbon=K.group();
 for(const s of [-1,1]){const loop=bulmaOval(K,ribbon,bow,s*.070,.021,-.009,.075,.050,.031);loop.rotation.z=s*.44;}
 bulmaOval(K,ribbon,0xda6972,0,.008,.004,.037,.037,.032);
 ribbon.position.set(.014,.324,-.112);ribbon.rotation.x=.30;head.add(ribbon);b.bow=ribbon;
 const cap=bulmaCapsule(K);cap.position.set(0,-.029,.049);cap.rotation.z=.09;cap.visible=false;b.aRfHand.add(cap);b.capsule=cap;

 // Bake broad, gentle color on costume surfaces. The stage's sharp moving rim
 // threshold otherwise makes narrow cuffs and intersecting cloth seams sparkle.
 const material=new K.T.MeshBasicMaterial({vertexColors:true});material.userData.own=true;
 const sun=K.V(-.49,.72,.49),normal=K.V(),inv=new K.T.Matrix3();
 g.updateMatrixWorld(true);
 g.traverse(x=>{
  if(!x.isMesh||x.material?.map||!x.geometry.attributes.normal)return;
  const geo=x.geometry,nrm=geo.attributes.normal,C=[],base=Array.isArray(x.material)?x.material:[x.material],slot=new Uint8Array(nrm.count);
  if(base.length>1&&geo.index)for(const group of geo.groups)for(let i=group.start;i<group.start+group.count;i++)slot[geo.index.getX(i)]=group.materialIndex;
  inv.getNormalMatrix(x.matrixWorld);
  for(let i=0;i<nrm.count;i++){
   normal.fromBufferAttribute(nrm,i).applyNormalMatrix(inv);
   const k=.88+.16*normal.dot(sun),c=base[slot[i]].color;
   C.push(c.r*k,c.g*k,c.b*k);
  }
  geo.clearGroups();geo.setAttribute('color',new K.T.Float32BufferAttribute(C,3));
  if(x.material?.userData?.own)x.material.dispose();x.material=material;
 });
 return g;
}};

function nappaLoft(K,p,rows,base,N=18){const P=[],C=[],I=[],T=K.T;for(let j=0;j<rows.length;j++){const [y,rx,rz,z=0,c=base]=rows[j],m=new T.Color(c);for(let i=0;i<N;i++){
 const a=i/N*Math.PI*2,s=Math.sin(a),q=Math.cos(a),x=.91+.080*s-.025*q;P.push(Math.sign(q)*Math.pow(Math.abs(q),.81)*rx,y,Math.sign(s)*Math.pow(Math.abs(s),.86)*rz+z);C.push(m.r*x,m.g*x,m.b*x);
 if(j<rows.length-1){const k=j*N+i,v=j*N+(i+1)%N;I.push(k,k+N,v,v,k+N,v+N);}
 }}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const mat=K.BM(0xffffff);mat.vertexColors=true;mat.side=T.DoubleSide;const o=new T.Mesh(g,mat);p.add(o);return o;}
function nappaOval(K,p,c,x,y,z,rx,ry,rz){const v=new K.T.Mesh(new K.T.SphereGeometry(1,16,10),K.BM(c));v.position.set(x,y,z);v.scale.set(rx,ry,rz);p.add(v);return v;}
// Saiyan-saga Nappa: bare limbs, heavy navy vest, plated gold flare and bundled waist tail.
F.nappa={height:2.15,build:K=>{
 const T=K.T,navy=0x364356,gold=0xc79c50,el=0xd3ae64,band=0xaa8247,trim=0x828e98,skin=0xd7a47e,shade=0xb17a59,black=0x50382d,tail=0x6e4636;
 const {g,b}=human(K,{hip:.99,leg:skin,shoe:navy,lw:.28,ld:.28,lx:.169,arm:skin,aw:.24,al:.67,sx:.387,sy:.68,neck:.79});
 b.body.add(K.group());
 nappaLoft(K,b.body,[[-.135,.17,.135],[-.081,.262,.153],[.047,.272,.177],[.14,.287,.165]],navy);
 nappaLoft(K,b.body,[[.04,.271,.164],[.12,.292,.181],[.23,.304,.189],[.37,.343,.214],[.49,.379,.218],[.56,.385,.20],[.647,.356,.179],[.703,.238,.117],[.736,.137,.094]],navy,26);
 nappaLoft(K,b.body,[[.66,.17,.115],[.729,.164,.112],[.788,.108,.098],[.851,.102,.091]],skin);
 // Insert overlapping plate volumes into the cloth, with baked bright bezels and a darker gold groove pattern.
 function shellPlate(p,rows){nappaLoft(K,p,rows.map(([y,x,z,d],i)=>[y,x,z,d,[trim,gold,band,gold,el,gold,band,gold,trim][i%9]]),gold,18);}
 const front=K.group();front.position.set(0,.04,.147);front.rotation.x=-.073;b.body.add(front);
 shellPlate(front,[[-.311,.024,.026,.027],[-.281,.065,.040,.034],[-.210,.091,.049,.032],[-.120,.106,.053,.028],[-.032,.117,.065,.023],[.059,.126,.077,.017],[.130,.115,.071,.010],[.246,.073,.045,0],[.288,.027,.026,-.01]]);
 const belt=nappaLoft(K,b.body,[[.024,.259,.162],[.046,.294,.185],[.085,.294,.186],[.111,.271,.169]],tail,28);
 for(const q of [-1,1]){
  const plate=K.group();plate.position.set(q*.379,.589,0);plate.rotation.z=-q*.81;b.body.add(plate);
  shellPlate(plate,[[-.174,.075,.099],[-.138,.138,.143],[-.070,.164,.166],[.007,.169,.168],[.078,.151,.163],[.146,.132,.141],[.213,.095,.110],[.253,.052,.073],[.274,.018,.036]]);
  const hipPlate=K.group();hipPlate.position.set(q*.238,.051,.006);hipPlate.rotation.z=q*.49;b.body.add(hipPlate);
  shellPlate(hipPlate,[[-.300,.039,.079],[-.252,.076,.132],[-.159,.083,.141],[-.082,.086,.144],[.025,.071,.124],[.076,.058,.091]]);
  const collar=K.group();collar.position.set(q*.153,.625,.118);collar.rotation.z=-q*.65;b.body.add(collar);
  nappaLoft(K,collar,[[-.123,.036,.036],[-.077,.048,.046],[.015,.041,.041],[.113,.038,.038]],trim);
  const edge=K.group();edge.position.set(q*.205,.37,.177);edge.rotation.z=-q*.78;b.body.add(edge);
  nappaLoft(K,edge,[[-.148,.018,.016],[-.100,.042,.025],[.080,.040,.025],[.149,.022,.018]],trim);
  const l=b[q<0?'lL':'lR'];l.clear();
  nappaLoft(K,l,[[-.726,.108,.104],[-.591,.108,.115,-.013],[-.483,.121,.124,-.005],[-.404,.106,.122,.010],[-.308,.140,.149,.018],[-.203,.152,.168,.008],[-.089,.148,.154],[.015,.138,.133],[.069,.102,.102]],skin,22);
  nappaLoft(K,l,[[-.982,.110,.160,.063,trim],[-.967,.123,.171,.065,navy],[-.916,.129,.174,.064,gold],[-.868,.114,.153,.034,navy],[-.812,.108,.129,.003,band],[-.752,.116,.119,-.004,navy],[-.691,.119,.121,-.006,navy],[-.670,.117,.118,-.006,trim]],navy,20);
  const a=b[q<0?'aL':'aR'];a.clear();
  nappaLoft(K,a,[[-.545,.075,.081],[-.475,.096,.104,-.012],[-.370,.104,.112,.006],[-.287,.100,.109,.016],[-.216,.128,.143,.020],[-.123,.146,.142,.003],[-.038,.135,.126],[.025,.121,.111],[.058,.080,.078]],skin,22);
  nappaLoft(K,a,[[-.623,.075,.073,0,trim],[-.604,.087,.085,0,band],[-.558,.089,.091,0,navy],[-.504,.097,.099,-.003,navy],[-.467,.098,.10,-.003,trim]],navy);
  const fist=K.group();fist.position.y=-.637;a.add(fist);
  nappaLoft(K,fist,[[-.075,.036,.039,.021],[-.055,.067,.062,.020],[.005,.073,.065,.012],[.055,.062,.055,.001]],skin);
  nappaOval(K,fist,0xc28e68,-q*.052,.001,.056,.034,.047,.033);
  if(q===1){const fingers=K.group();fist.add(fingers);for(const [x,len] of [[-.027,.135],[.030,.153]]){const f=K.group();f.position.set(x,-.039,.019);fingers.add(f);nappaLoft(K,f,[[-len,.012,.016],[-len+.018,.024,.023],[-.053,.025,.024],[0,.024,.025]],skin,12);}fingers.visible=false;b.nappaFingers=fingers;}
 }
 const h=b.head;
 nappaLoft(K,h,[[-.014,.036,.042,.043],[.014,.076,.070,.029],[.072,.129,.106,.014],[.137,.152,.120],[.213,.157,.127,-.009],[.284,.145,.117,-.011],[.331,.106,.091,-.016],[.356,.056,.052,-.016],[.36,.006,.010,-.016]],skin,26);
 for(const q of [-1,1]){
  nappaOval(K,h,skin,q*.151,.142,-.006,.038,.065,.039);

  const eye=nappaOval(K,h,0xa17e64,q*.059,.171,.111,.054,.030,.023);eye.rotation.z=q*.24;
  const brow=nappaOval(K,h,black,q*.061,.200,.119,.065,.017,.019);brow.rotation.z=q*.37;
  const moust=nappaOval(K,h,black,q*.041,.108,.129,.052,.016,.018);moust.rotation.z=-q*.30;
  const hook=nappaOval(K,h,black,q*.072,.087,.120,.019,.029,.016);hook.rotation.z=q*.24;
 }
 nappaOval(K,h,0xd29b73,0,.141,.129,.027,.056,.035);


 return g;
}};
// Cabba: Universe 6 Sadala Defense Force: dark blue undersuit, silver and yellow chest armor, dark hair swept to one side
F.cabba={height:1.62,build:K=>{const U=0x1c2a5a,SIL=0xc8ccd2,Y=0xe2b83a;const {g,b}=human(K,{hip:.78,leg:U,shoe:SIL,lw:.15,ld:.18,lx:.1,arm:U,aw:.13,al:.52,sx:.3,sy:.58,neck:.8,hand:SKIN});
 b.body.add(K.box(.44,.6,.27,U,0,.32,0),K.box(.48,.32,.3,SIL,0,.46,0),K.box(.5,.08,.31,Y,0,.3,0),K.box(.18,.1,.31,Y,0,.58,0));
 b.head.add(K.box(.28,.3,.27,SKIN,0,.15,0),K.box(.3,.12,.3,0x141418,0,.32,0),K.box(.31,.22,.08,0x141418,0,.2,-.12),K.box(.22,.1,.06,0x141418,-.06,.27,.14),
  K.box(.06,.03,.02,0x16161c,-.065,.18,.14),K.box(.06,.03,.02,0x16161c,.065,.18,.14));
 for(const h of [[-.1,.36,0,-.9,.6,0,.3,.08],[.05,.38,0,-.6,.8,-.2,.28,.08],[.12,.32,-.04,-.2,1,-.4,.24,.07]])b.head.add(spike(K,0x141418,h));return g}};
S3.fighterFor.vegeta='vegeta';

// ---------- moves ----------
// transformation helper: first use swaps the model inside a rising aura; already in that form = a flare in its colour
function transform(K,me,fig,col,rim,flare){if(me.fig!==fig){K.pose(me,{aL:.3,aR:.3,aLz:-.6,aRz:.6,aLf:-.4,aRf:-.4,crouch:.16,lean:-.15},1.3);K.aura(me,1.5,1.4,col,rim);
  K.at(.75,()=>{K.setFig(me,fig);K.impact(.1,1.6);K.flatRing(me.pos.clone().setY(.17),col,3,.6,.55);K.dust(me.pos,10,.26)});return true}
 flare();return false}
// Battle-Worn Armor: Vegeta takes the hit standing, arms crossed in a guard; chips of his white armor crack off and
// tumble to the ground while a pale shimmer hardens over him.
MV.battle_scars=(K,me)=>{S3.tj.body(K,me,[[.2,{lL:-.15,lR:.15}],[1.0,{lL:-.15,lR:.15}],[1.3,{}]],{own:true});K.pose(me,{aL:-1.3,aR:-1.3,aLz:.9,aRz:-.9,aLf:-1.1,aRf:-1.1,crouch:.1,lean:.1},1);
 for(let i=0;i<7;i++){const c=K.box(.13+Math.random()*.07,.1,.07,i%3?WH:0xc9c9c2);const p0=K.chest(me).add(K.V((Math.random()-.5)*.4,(Math.random()-.3)*.4,K.toward(me)*.18));c.position.copy(p0);const v=K.V((Math.random()-.5)*2.4,1+Math.random()*1.6,K.toward(me)*(.6+Math.random()));
  K.add(c,(e,dt)=>{if(e.t<.1)return true;v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*8;if(c.position.y<.05){c.position.y=.05;v.set(0,0,0)}return e.t<1.8})}
 const sh=K.glow(.6,0xe8f0ff,.001);sh.scale.set(.75,1.45,.75);K.add(sh,(e)=>{sh.position.copy(K.chest(me)).add(K.V(0,-.15,0));sh.material.opacity=.32*Math.min(1,e.t/.2)*Math.max(0,1-(e.t-.6)/.4);return e.t<1});K.impact(.05,.8);return 0};
// Final Shine Attack: Vegeta throws both arms forward, palms open with the fingers splayed; a churning green ball swells
// in front of his hands and erupts into a thick green wave that grows wider as it rolls across the stage and swallows
// the enemy in a green blast.
MV.final_shine=(K,me,foe)=>{const tw=K.toward(me);K.pose(me,{aL:-1.4,aR:-1.4,aLz:.35,aRz:-.35,aLf:-.25,aRf:-.25,lLz:-.25,lRz:.25,crouch:.1,lean:.05},2);
 let bp=null;K.lamp(0x3cff6a,(e)=>e.t<2.4&&[bp||K.chest(me),e.t<.9?e.t*.6:e.t<1.7?1:Math.max(0,1-(e.t-1.7)/.6)],2.6);
 const ball=kiBall(K,.06,0x2ee86a,0xeaffee);K.add(ball,(e)=>{const h=K.hand(me,'aL').lerp(K.hand(me,'aR'),.5).add(K.V(0,0,tw*.2));ball.position.copy(h);bp=h;ball.scale.setScalar(1+Math.min(1,e.t/.9)*4*(1+Math.sin(e.t*24)*.08));ball.rotation.y+=.2;return e.t<.95});
 K.at(.95,()=>{const from=K.chest(me).add(K.V(0,0,tw*.6)),to=K.chest(foe);const w=beam(K,.22,0x2ee86a,0xeaffee);aimAt(w,from,to);const L=from.distanceTo(to);
  K.add(w,(e)=>{const k=clamp01(e.t/.35);w.setLen(L*k);const r=(1+k*1.2)*(e.t<.9?1:Math.max(.01,1-(e.t-.9)/.25));w.setR(r);if(e.t>=.35&&!e.hit){e.hit=1;K.impact(.16,2.6);K.knock(foe,2.6,.8);
    const dome=ADD(K.glow(1,0x3cff6a,.45),K);K.add(dome,(e2)=>{dome.position.copy(foe.pos).add(K.V(0,.6,0));dome.scale.setScalar(.6+e2.t*3.2);dome.material.opacity=.45*(1-e2.t/.6);return e2.t<.6});K.dust(foe.pos,10,.26);K.scorch(foe.pos,1,0x1a2a1a,.5,6)}return e.t<1.15})});
 return 1.3};
// Future Trunks: land, draw over his right shoulder, cut across and back, then re-sheath for flight.
function trunksArm(K,b,side,target,pole){
 const a=b[side],el=b[side+'f'],d=target.clone().sub(a.position),L1=.273,L2=.318;
 const r=Math.max(.06,Math.min(L1+L2-.005,d.length()));d.normalize();
 const along=(L1*L1-L2*L2+r*r)/(2*r),high=Math.sqrt(Math.max(0,L1*L1-along*along));
 const bend=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
 const first=d.clone().multiplyScalar(along).addScaledVector(bend,high),next=d.clone().multiplyScalar(r).sub(first),down=K.V(0,-1,0);
 a.quaternion.setFromUnitVectors(down,first.normalize());el.quaternion.setFromUnitVectors(down,next.normalize().applyQuaternion(a.quaternion.clone().invert()));
}
// Shining Sword: a locked-pose dash, delayed slashes on the opponent, then a narrow-to-wide ki beam.
// Visual flurry only: the card retains two original damage events (cut and blast).
function trunksLeg(K,b,key,x,y,z,bend){
 const leg=b[key],pants=leg.children[0],P=pants.geometry.attributes.position;
 const rest=leg.userData.trunksRest||(leg.userData.trunksRest=new Float32Array(P.array));
 for(let j=0;j<P.count;j++){const i=j*3,k=clamp01(-rest[i+1]/.66),m=4*k*(1-k);P.setXYZ(j,rest[i]+x*k,rest[i+1]+y*k,rest[i+2]+z*k+bend*m);}
 P.needsUpdate=true;pants.geometry.computeVertexNormals();
 for(const boot of leg.children.slice(1))boot.position.set(x,y,z);
}
function trunksGold(K,b){
 const c=0xddac3c,bases=[[-.12,.32,.021,-.55,.92,.11,.38,.104],[-.071,.36,-.025,-.30,1,-.18,.49,.095],[0,.37,-.045,-.08,1,-.34,.52,.104],[.075,.34,-.067,.42,1,-.29,.47,.098],[.139,.32,-.054,.68,.94,-.26,.37,.068],[-.067,.32,-.10,-.27,1,-.58,.36,.092],[.085,.31,-.088,.33,1,-.62,.34,.082],[-.067,.29,.094,-.24,-.61,.70,.20,.068]];
 const hair=K.group(trLoft(K,[[.135,.093,.065,0,-.075],[.221,.136,.111,0,-.032],[.307,.143,.133,0,-.003],[.372,.101,.085,0,-.02],[.388,.004,.005]],c,12),...bases.map(([x,y,z,dx,dy,dz,len,r])=>spike(K,c,[x,y,z,dx,dy,dz,len*.78,r*1.10])));
 for(const m of b.head.children)if(m.material?.color?.getHex()===0xa68acb)m.visible=false;
 b.head.add(hair);b.gold=hair;
}
function trunksKey(K,n,t,foe){
 const b=n.b,axis=b.scabbardAxis,holster=b.mouth.clone().addScaledVector(axis,-.083);
 // Each beat drives the whole silhouette: grip, blade, free arm, torso pitch/yaw/roll, crouch and planted feet.
 const F=[
 // t, grip, blade, free hand, torso pitch/yaw/roll, crouch, planted leg offsets, path and facing
 // The same stance is held from spawn through the dash. Only the root moves until he plants.
 [0,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],-.56,.34,0,.015],
 [.24,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],-.56,.34,0,.015],
 [.32,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],-.04,.47,0,.015],
 [.40,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],1.18,.66,0,.015],
 [.49,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],2.02,.75,0,.015],
 [.55,[.42,.47,-.10],[.48,-.10,-.86],[-.27,.44,.36],[.38,-.08,-.05],.13,[-.07,.085,.30,.18],[.08,0,-.28,.10],2.28,.79,0,.015],
 [.61,[.43,.38,-.14],[.48,-.10,-.86],[-.32,.44,.35],[.29,-.08,-.045],.20,[-.11,0,.31,.23],[.10,0,-.23,.14],2.33,.80,0,.015],
 [.735,[.44,.27,-.15],[.48,-.10,-.86],[-.36,.40,.27],[.22,-.08,-.045],.128,[-.10,0,.30,.18],[.11,0,-.22,.13],2.35,.81,0,.015],
 [1.20,[.44,.27,-.15],[.48,-.10,-.86],[-.36,.40,.27],[.22,-.08,-.045],.128,[-.10,0,.30,.18],[.11,0,-.22,.13],2.35,.81,0,.015],
 [1.34,[.46,.24,-.11],[.53,-.72,-.19],[-.41,.47,.05],[.075,-.12,-.045],.105,[-.10,0,.27,.17],[.12,0,-.22,.11],2.36,.81,0,-.32],
 [1.44,[.45,.23,-.13],[.48,-.87,.07],[-.63,.54,-.23],[-.04,-.15,-.04],.09,[-.10,0,.25,.17],[.12,0,-.22,.11],2.31,.79,0,-.69],
 [1.55,[.43,.21,-.16],[.47,-.88,.04],[-.65,.57,-.25],[-.035,-.15,-.04],.085,[-.10,0,.25,.17],[.12,0,-.22,.11],2.37,.81,0,-.71],
 [1.82,[.43,.21,-.16],[.47,-.88,.04],[-.65,.57,-.25],[-.035,-.15,-.04],.085,[-.10,0,.25,.17],[.12,0,-.22,.11],2.37,.81,0,-.71],
 [1.866,[.48,.23,-.13],[.53,-.79,.05],[-.73,.58,-.24],[-.14,-.19,-.09],.10,[-.11,0,.27,.18],[.13,0,-.24,.14],2.40,.82,0,-.69],
 [2.00,[.46,.22,-.10],[.51,-.85,.02],[-.66,.54,-.25],[-.06,-.15,-.055],.08,[-.10,0,.24,.14],[.12,0,-.23,.11],2.41,.82,0,-.70],
 [2.18,[.34,.96,.05],[.12,-.92,-.36],[-.43,.33,-.12],[.05,-.21,-.04],.055,[-.06,0,.15,.11],[.08,0,-.17,.1],2.41,.82,0,-.70],
 [2.33,null,null,[-.37,.21,-.15],[.09,-.14,-.02],.075,[-.04,0,.105,.13],[.06,0,-.11,.10],2.41,.82,0,-.70],
 [2.46,[.32,.21,-.19],null,[-.34,.20,-.20],[.20,0,0],.11,[-.022,0,.11,.135],[.04,0,-.1,.13],2.41,.82,0,-.70],
 ];
 let i=1;while(i<F.length-1&&t>F[i][0])i++;
 const A=F[i-1],B=F[i],u=clamp01((t-A[0])/(B[0]-A[0])),q=u*u*(3-2*u),mix=(a,b)=>a.map((v,j)=>lerp(v,b[j],q));
 const v=x=>K.V(...x),grip=v(mix(A[1]||holster.toArray(),B[1]||holster.toArray())),blade=v(mix(A[2]||axis.toArray(),B[2]||axis.toArray())).normalize(),look=v(mix(A[3],B[3])),pose=mix(A[4],B[4]),dip=lerp(A[5],B[5],q),left=mix(A[6],B[6]),right=mix(A[7],B[7]);
 const flight=t>=2.86,travel=flight?0:lerp(A[8],B[8],u);
 if(!flight){
  n.o.position.copy(n.stage).addScaledVector(n.forward,travel).addScaledVector(n.side,lerp(A[9],B[9],q)).setY(lerp(A[10],B[10],u));
  n.o.rotation.y=n.heading+lerp(A[11],B[11],q);
 }
 b.body.position.y=.79-dip;
 b.body.rotation.set(...pose);b.head.rotation.set(t<.721?.10:t>1.44?-.075:-.10,t>1.43&&t<2.0?.04:-pose[1]*.5,-pose[2]*.3);
 for(const [key,s] of [['lL',left],['lR',right]]){b[key].position.y=.79-dip;trunksLeg(K,b,key,s[0],s[1]+dip,s[2],s[3]);}
 trunksArm(K,b,'aR',grip,K.V(.89,-.37,-.24));
 b.swordGrip.updateWorldMatrix(true,false);
 const handR=b.body.worldToLocal(b.swordGrip.getWorldPosition(K.V(0,0,0)));

 if(t>1.34&&t<2.77){
  const aim=n.holdAim||K.chest(foe);const wanted=b.body.worldToLocal(aim.clone()).sub(b.aL.position).normalize().multiplyScalar(.575).add(b.aL.position);
  look.lerp(wanted,clamp01((t-1.34)/.15)*clamp01((2.77-t)/.19));
 }
 trunksArm(K,b,'aL',look,K.V(-.87,-.2,-.44));
 const drawn=t<2.33;b.sword.position.copy(drawn?handR.clone().addScaledVector(blade,.083):b.mouth);
 b.sword.quaternion.setFromUnitVectors(K.V(0,1,0),drawn?blade:axis);
 b.blade.visible=drawn&&t<2.318;
 const palm=b.aLf.localToWorld(K.V(0,-.331,.024));
 n.o.userData.trunksPose={t,drawn,blade:b.blade.visible,travel,passed:flight?false:n.o.position.clone().sub(n.targetStart).dot(n.forward)>0,phase:t<.24?'ready':t<.55?'dash':t<.765?'plant':t<1.21?'cuts':t<1.55?'turn':t<1.82?'pause':t<2.58?'palm':'recover',
  gripError:drawn?b.sword.position.clone().addScaledVector(blade,-.083).distanceTo(handR):0,legPose:[...left,...right,dip],
  bladeDirection:blade.toArray(),palm:palm.toArray(),yaw:n.o.rotation.y,pitch:pose[0],torso:b.body.position.y,dip};
 return palm;
}
MV.trunks=(K,me,foe)=>{
 const tw=K.toward(foe),spot=foe.pos.clone().add(K.V(.56,0,tw*-.85));
 const n=summon(K,'trunks',spot,K.toward(me)),aim=foe.pos.clone().sub(spot).setY(0).normalize();
 n.stage=spot;n.targetStart=foe.pos.clone();n.forward=aim;n.side=K.V(aim.z,0,-aim.x);n.heading=Math.atan2(aim.x,aim.z);n.o.userData.trunksHeading=n.heading;n.kiForm='ssj';n.o.userData.trunksReview=true;
 n.o.userData.trunksSwings=[];trunksGold(K,n.b);trunksKey(K,n,0,foe);
 const slice=(t,angle,scale=1,y=0)=>{
  const T=K.T,at=K.chest(foe).add(K.V(0,y,0)),width=1.48*scale,P=[],C=[],I=[];
  n.o.userData.trunksSwings.push({t,passed:n.o.position.clone().sub(n.targetStart).dot(n.forward)>.7});
  // Ink-dark rails keep the ivory blade flash legible against light armor and sunny arenas.
  const band=[[-.123,.13,.06,.31,0],[-.093,.15,.06,.34,.96],[-.055,.25,.20,.59,1],[-.036,.68,.81,1,1],[0,1,.99,.96,1],[.036,.68,.81,1,1],[.055,.25,.20,.59,1],[.093,.15,.06,.34,.96],[.123,.13,.06,.31,0]];
  const N=band.length;
  for(let i=0;i<=16;i++){
   const u=i/16,e=Math.pow(Math.sin(Math.PI*u),.55),x=(u-.5)*width,curve=.100*(u-.5)*(u-.5)*3.6;
   for(const [z,r,g,b,alpha] of band){P.push(x,curve+z*e,0);C.push(r,g,b,alpha*Math.min(1,e*2));}
   if(i<16)for(let j=0;j<N-1;j++){const k=i*N+j;I.push(k,k+N,k+1,k+1,k+N,k+N+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("color",new T.Float32BufferAttribute(C,4));g.setIndex(I);
  const m=K.BM(0xffffff,.985);m.vertexColors=true;m.side=T.DoubleSide;m.depthWrite=false;m.toneMapped=false;
  const mark=new T.Mesh(g,m);mark.castShadow=false;mark.frustumCulled=false;mark.position.copy(at);mark.userData.trunksDelayedCut=true;
  const q=new T.Quaternion(),spin=new T.Quaternion().setFromAxisAngle(K.V(0,0,1),angle),toward=K.V(0,0,1),anchor=K.V(0,0,0);
  // Face the active camera (including a replay camera) so side views don’t turn the slash edge-on.
  mark.onBeforeRender=(_r,_s,cam)=>{cam.getWorldQuaternion(q);toward.set(0,0,1).applyQuaternion(q);anchor.copy(mark.position).addScaledVector(toward,.54);q.multiply(spin);mark.matrixWorld.compose(anchor,q,mark.scale);};
  K.add(mark,e=>{const k=e.t/.15;mark.position.copy(K.chest(foe)).add(K.V(0,y,0));mark.scale.x=.86+Math.min(1,k*5)*.19;mark.scale.y=1-.44*k;m.opacity=.985*(1-k*k);return k<1;});
 };
 K.at(.28,()=>{
  const center=n.stage.clone().addScaledVector(n.forward,.73).addScaledVector(n.side,.64);
  for(const [dy,side,len,w] of [[.93,-.19,1.54,.048],[.29,.37,1.19,.035],[1.23,.35,1.01,.033]]){
   const at=center.clone().addScaledVector(n.side,side).setY(dy),a=at.clone().addScaledVector(n.forward,-len*.76),b=at.clone().addScaledVector(n.forward,len*.24);S3.ex.streak(K,a,b,0xffedc2,w,.12);
  }
 });
 const firstCut=.765;
 K.at(firstCut,()=>{slice(firstCut,.07,1.18,.105);K.impact(.06,1.2);K.knock(foe,.5,.2)});
 for(const [t,angle,k,y] of [[.83,-.93,1,.05],[.893,.83,.95,-.05],[.956,-.31,1.04,.18],[1.019,1.18,.89,-.10],[1.082,.21,1,-.18],[1.145,-.98,.91,.135]])K.at(t,()=>slice(t,angle,k,y));
 K.at(1.54,()=>{n.holdAim=K.chest(foe).clone();});
 K.at(1.71,()=>{const flash=K.glow(.08,0xffedac,.58);K.add(flash,e=>{if(e.t>.115||n.gone)return false;flash.position.copy(n.b.aLf.localToWorld(K.V(0,-.331,.024)));flash.scale.setScalar(.37+e.t*4.7);return true;});});
 K.at(1.82,()=>{

  const T=K.T,from=trunksKey(K,n,1.82,foe),target=K.chest(foe),len=from.distanceTo(target);
  const facing=K.V(0,0,1).applyQuaternion(n.o.quaternion),behind=target.clone().sub(n.o.position).setY(0).normalize().dot(facing);
  const small=.061,duration=.99,bloom=K.group(),beam=K.group(),up=K.V(0,1,0);
  const smooth=(a,b,t)=>{const x=clamp01((t-a)/(b-a));return x*x*(3-2*x);};
  const axis=K.V(),point=K.V(),offset=K.V(),center=K.V(),bounds=new T.Box3(),source=foe.o;
  // Bake a temporary silhouette of the real posed opponent rather than swapping the
  // fighter material. One extra draw; weapons, tails and knockback still follow the rig.
  source.updateMatrixWorld(true);
  const parts=[],indices=[];let count=0;
  source.traverseVisible(x=>{
   const g=x.geometry,p=g?.attributes.position,mat=x.material;
   if(!x.isMesh||x.isInstancedMesh||!p||!(Array.isArray(mat)?mat:[mat]).some(m=>m.visible&&(!m.transparent||m.opacity>.6)))return;
   const ix=g.index,groups=Array.isArray(mat)?g.groups:[{start:0,count:ix?ix.count:p.count,materialIndex:0}];
   for(const gr of groups){const m=(Array.isArray(mat)?mat:[mat])[gr.materialIndex];if(!m?.visible||(m.transparent&&m.opacity<=.6))continue;
    for(let j=gr.start;j<gr.start+gr.count;j++)indices.push(count+(ix?ix.getX(j):j));}
   parts.push([x,p,count]);count+=p.count;
  });
  const silhouetteGeo=new T.BufferGeometry(),verts=new Float32Array(count*3);
  const pos=new T.BufferAttribute(verts,3);pos.setUsage(T.DynamicDrawUsage);silhouetteGeo.setAttribute("position",pos);silhouetteGeo.setIndex(indices);
  const dark=K.BM(0x251639,.01);dark.depthWrite=false;dark.polygonOffset=true;dark.polygonOffsetFactor=-1;dark.polygonOffsetUnits=-3;dark.fog=false;dark.toneMapped=false;
  const shadow=new T.Mesh(silhouetteGeo,dark);shadow.renderOrder=15;shadow.frustumCulled=false;
  const rings=30,segments=36;
  const profile=(a,u)=>{for(let j=1;j<a.length;j++){if(u<=a[j][0]){const [x,y]=a[j-1], [z,w]=a[j];return y+(w-y)*smooth(x,z,u);}}return a.at(-1)[1];};
  const layers=[];
  const shell=(colors,opacity,spread,order)=>{
   const P=[],C=[],I=[],steps=colors.map(([y,c])=>[y,new T.Color(c)]);
   for(let j=0;j<=rings;j++){const t=j/rings;
    let k=1;while(k<steps.length-1&&t>steps[k][0])k++;
    const [a,x]=steps[k-1],[b,y]=steps[k],col=x.clone().lerp(y,smooth(a,b,t));
    for(let i=0;i<=segments;i++){P.push(0,0,0);C.push(col.r,col.g,col.b);if(i<segments&&j<rings){const v=j*(segments+1)+i;I.push(v,v+1,v+segments+1,v+1,v+segments+2,v+segments+1);}}}
   const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.attributes.position.setUsage(T.DynamicDrawUsage);g.setAttribute("color",new T.Float32BufferAttribute(C,3));g.setIndex(I);
   const m=K.BM(0xffffff,.01);m.vertexColors=true;m.depthWrite=false;m.side=T.DoubleSide;m.forceSinglePass=true;m.fog=false;m.toneMapped=false;
   const obj=new T.Mesh(g,m);obj.castShadow=false;obj.frustumCulled=false;obj.renderOrder=order;beam.add(obj);layers.push({g,m,opacity,spread,order});
  };
  shell([[0,0xfff5cb],[.32,0xffbb52],[.70,0xffa12d],[1,0xffd06b]],.44,1.14,10);
  shell([[0,0xffffdf],[.21,0xffe38b],[.69,0xffde77],[1,0xffae35]],.83,1,11);
  shell([[0,0xfffff7],[.41,0xfffbc9],[.70,0xfff9d9],[1,0xffe197]],.96,.87,12);
  const fleckGeo=new T.BufferGeometry(),fleckPos=new T.Float32BufferAttribute(new Float32Array(18*12),3),fleckIx=[];
  for(let i=0;i<18;i++){const j=4*i;fleckIx.push(j,j+1,j+2,j,j+2,j+3);}
  fleckGeo.setAttribute('position',fleckPos);fleckGeo.setIndex(fleckIx);
  const fleckMat=K.BM(0xfffcea,.01);fleckMat.depthWrite=false;fleckMat.side=T.DoubleSide;fleckMat.fog=false;
  const flecks=new T.Mesh(fleckGeo,fleckMat);flecks.frustumCulled=false;flecks.renderOrder=13;beam.add(flecks);
  bloom.add(beam,shadow);bloom.userData.trunksEngulf=true;
  n.o.userData.trunksBlast={origin:from.toArray(),target:target.toArray(),length:len,behind,mouthRadius:small,endRadius:0};
  K.add(bloom,e=>{
   if(e.t>=duration)return false;
   if(n.o.parent&&!n.gone)from.copy(n.b.aLf.localToWorld(K.V(0,-.331,.024)));
   const active=foe.o===source&&source.visible;
   bounds.makeEmpty();
   if(active){
    source.updateMatrixWorld(true);
    for(const [x,p,start] of parts)for(let i=0;i<p.count;i++){
     if(x.isSkinnedMesh)x.getVertexPosition(i,point);else point.fromBufferAttribute(p,i);
     point.applyMatrix4(x.matrixWorld);point.toArray(verts,(start+i)*3);bounds.expandByPoint(point);
    }
    pos.needsUpdate=true;
   }
   if(bounds.isEmpty()){center.copy(K.chest(foe));bounds.setFromCenterAndSize(center,K.V(.85,foe.h,.85));}
   bounds.getCenter(center);
   axis.copy(center).sub(from);const length=axis.length();axis.normalize();
   let radial=0,near=Infinity,far=-Infinity;
   const measure=p=>{offset.copy(p).sub(from);const y=offset.dot(axis);near=Math.min(near,y);far=Math.max(far,y);radial=Math.max(radial,offset.addScaledVector(axis,-y).length());};
   if(active&&count)for(let i=0;i<count;i++)measure(point.fromArray(verts,i*3));
   else for(let i=0;i<8;i++)measure(point.set(i&1?bounds.min.x:bounds.max.x,i&2?bounds.min.y:bounds.max.y,i&4?bounds.min.z:bounds.max.z));
   // The target sits inside the beam, not at its end: carry the bright core
   // past the farthest posed part and let it taper in the direction of travel.
   const overrun=Math.max(1.22,Math.min(1.56,foe.h*.79)),extension=Math.max(length+.64,far+overrun);
   const knee=Math.max(.12,Math.min(.60,(near-.23)/extension)),shoulder=Math.min(.82,(far+.14)/extension);
   const taperStart=Math.max(shoulder+.025,Math.min(.90,(far+.37)/extension));
   const bell=Math.max(1.04,radial+.29),on=smooth(0,.105,e.t),off=1-smooth(.765,duration,e.t);
   const opening=.16+.84*on;
   beam.scale.y=.20+.80*smooth(0,.105,e.t);
   const shape=[[0,0],[.36*knee,.30],[.72*knee,.62],[knee,1],[shoulder,1.015],[taperStart,.77],[.91,.36],[.975,.13],[1,0]];
   for(const {g,m,opacity,spread,order} of layers){
    const a=g.attributes.position;
    for(let j=0;j<=rings;j++){
     const t=j/rings,w=profile(shape,t),base=(small*(1-smooth(0,knee,t))+bell*w*spread*opening)*(.85+.15*off);
     for(let i=0;i<=segments;i++){
      const angle=i/segments*Math.PI*2,r=base*(1+(order===10?.071:.025)*Math.sin(angle*7-t*8+e.t*6)+.021*Math.sin(angle*11+t*11-e.t*11));
      const pointStretch=(order===10?.14:.08)*smooth(shoulder,1,t)*Math.sin(angle*5+e.t*7);
      a.setXYZ(j*(segments+1)+i,Math.sin(angle)*r,(t+pointStretch*(1-t)*3)*extension,Math.cos(angle)*r);
     }
    }
    a.needsUpdate=true;m.opacity=opacity*(.34+.66*on)*off;
   }
   for(let i=0;i<18;i++){
    const u=((i*.618033+e.t*(.87+(i%3)*.24))%1),tail=.035+.75*u,tip=Math.min(.99,tail+.18+(i%5)*.037);
    const angle=i*2.39996+.04*Math.sin(e.t*8+i),w=(.010+(i%4)*.007)*Math.sin(Math.PI*u),mid=(tail+tip)*.5;
    const line=[[tail,0],[mid,-w],[tip,0],[mid,w]];
    for(let j=0;j<4;j++){
     const [t,da]=line[j],a=angle+da+.20*t,r=(small*(1-smooth(0,knee,t))+bell*profile(shape,t)*opening)*(.85+.15*off)*(1.01+(i%6)*.021);
     fleckPos.setXYZ(i*4+j,Math.sin(a)*r,t*extension,Math.cos(a)*r);
    }
   }
   fleckPos.needsUpdate=true;fleckMat.opacity=.72*on*off;
   beam.position.copy(from);beam.quaternion.setFromUnitVectors(up,axis);
   shadow.visible=active&&indices.length>0;
   dark.opacity=smooth(.047,.135,e.t)*(1-smooth(.745,.90,e.t));
   bloom.userData.stats={time:e.t,shadow:dark.opacity,radius:bell,outlineRadius:radial,coverage:(bell*.87)*opening*(.85+.15*off),near,far,extent:extension,brightPast:extension*.91-far,beyond:from.clone().addScaledVector(axis,far+.68).toArray()};
   n.o.userData.trunksBlast.endRadius=bell;
   return true;
  });
  K.impact(.06,1.2);K.knock(foe,.5,.2);
 });
 K.add(n.o,(e)=>{
  if(e.t<2.86)trunksKey(K,n,e.t,foe);
  else if(!e.ex){
   e.ex=1;
   S3.ex(K,n,me,0,'kiFly',{h:6,dist:5,d:.9,tilt:false,ki:{id:'trunks'},tick:(n,t,k)=>{
    const u=clamp01(k*3),arc=.14+u*.83;n.o.rotation.x=arc;bFlight(K,n,k);
   }});
  }
  return !!n.o.parent&&!n.gone;
 });
 return firstCut;
};
function bFlight(K,n,k){const b=n.b,m=clamp01(k*3);b.body.position.y=b.lL.position.y=b.lR.position.y=.79;b.body.rotation.set(.1,0,0);b.head.rotation.set(-.19,0,0);
 for(const [a,x] of [['aR',.31],['aL',-.31]])trunksArm(K,b,a,K.V(x,.14,-.21-.24*m),K.V(Math.sign(x),-.3,-.1));
 trunksLeg(K,b,'lL',-.025,.05,.08-.12*m,.12);trunksLeg(K,b,'lR',.035,.12,.08-.31*m,.15);
 b.sword.position.copy(b.mouth);b.sword.quaternion.setFromUnitVectors(K.V(0,1,0),b.scabbardAxis);b.blade.visible=false;
}
// Super Saiyan Blue Evolution: the first time, Vegeta clenches and his hair turns a deep blue inside a sharp blue aura
// crackling with small sparks (model change). After that: a blue aura flare with sparks.
MV.ssb_evo=(K,me)=>{const sparks=(n,d)=>{for(let i=0;i<n;i++)K.at(d+i*.08,()=>{const p=K.chest(me).add(K.V((Math.random()-.5)*.7,(Math.random()-.2)*1.1,(Math.random()-.5)*.7));const s=fxBox(K,.03,.03,.3,0xbfe0ff,.9);s.position.copy(p);s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e)=>e.t<.07)})};
 sparks(12,.1);transform(K,me,'vegeta_blue',0x3a7aff,0xbfe0ff,()=>{K.pose(me,{aL:.2,aR:.2,aLz:-.45,aRz:.45,crouch:.08},.7);K.aura(me,.9,1.3,0x3a7aff,0xbfe0ff);K.at(.15,()=>{K.flatRing(me.pos.clone().setY(.17),0x6aa0ff,2.2,.5,.5)})});return 0};
// Continuous Energy Bullet: Vegeta fires a storm of yellow ki blasts from alternating palms, standing his ground, and the
// impacts pile up into a growing cloud of smoke that hides the enemy, then thins away.
MV.ki_barrage=(K,me,foe)=>{S3.tj.body(K,me,[[.1,{lL:-.25,lR:.22}],[.25,{twist:.18,lL:-.25,lR:.22}],[.45,{twist:-.18,lL:-.25,lR:.22}],[.65,{twist:.18,lL:-.25,lR:.22}],[.85,{twist:-.18,lL:-.25,lR:.22}],[1.05,{twist:.15,lL:-.25,lR:.22}],[1.3,{lL:-.2,lR:.16}],[1.8,{}]],{own:true});const N=12;K.lamp(0xffd24a,(e)=>e.t<2&&[K.chest(me).lerp(K.chest(foe),.5),e.t<.2?e.t*4:e.t<1.3?.8:Math.max(0,.8-(e.t-1.3))],1.8);
 for(let i=0;i<N;i++)K.at(i*.09,()=>{const arm=i%2?'aR':'aL';K.pose(me,{[arm]:-1.55,[arm+'f']:0,[arm==='aL'?'aR':'aL']:-.6,[arm==='aL'?'aRf':'aLf']:-1.2,lean:.08},.12);const from=K.hand(me,arm),to=K.chest(foe).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.6,0));const b=kiBall(K,.09,0xff5ad0,0xffffff);
  K.fly(b,from,to,.22,0,()=>{K.impact(.01,.5);S3.kit.smokes(K,to,1,.2,.3,.6,{cols:[0x6a5a70,0xa898b0,0xdcd0e0]})})});
 return .32};
// Forced Spirit Fission: Vegeta lunges in and drives his open hand into the enemy's chest; a pale ghostly copy of the
// enemy is wrenched out of their back and torn apart into wisps.
MV.spirit_fission=(K,me,foe)=>{const tw=K.toward(me);const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.55));me.flags.hold=K.now()+1.3;K.pose(me,{aR:-1.5,aRf:0,aL:.4,lean:.25},1);
 K.add(K.group(),(e)=>{me.pos.lerpVectors(start,end,ease(clamp01(e.t/.25)));return e.t<.25});
 K.at(.25,()=>{K.impact(.12,1.6);K.flatRing(K.chest(foe),0xe8f0ff,1.2,.3,.6);const sp=ghost(summon(K,foe.fig,foe.pos.clone(),-K.toward(me)).o,K,.7);sp.traverse(m=>{if(m.isMesh)m.material.color.set(0xdfe8ff)});
  K.add(sp,(e)=>{sp.position.copy(foe.pos).add(K.V(0,.15*Math.min(1,e.t/.3),-tw*Math.min(1.1,e.t*2.2)));sp.visible=e.t<.55||Math.floor(e.t*20)%2===0;sp.traverse(m=>{if(m.isMesh)m.material.opacity=.7*Math.max(0,1-(e.t-.4)/.4)});
   if(e.t>.5&&!e.wisp){e.wisp=1;for(let i=0;i<8;i++){const w=fxBox(K,.06,.3,.06,0xdfe8ff,.7);w.position.copy(sp.position).add(K.V((Math.random()-.5)*.6,.6+Math.random()*.8,(Math.random()-.5)*.6));K.add(w,(e2)=>{w.position.y+=.03;w.material.opacity=.7*(1-e2.t/.5);return e2.t<.5})}}return e.t<.8})});
 return .25};
// Galick Gun (researched: Vegeta turns side-on, curls his fingers and puts both hands together at CHEST level facing the
// same way, the palm of one hand on the back of the other, drawn back beside his body; energy gathers on the backs of
// his hands in a purple aura, then he swings round and thrusts both stacked hands forward and the purple beam fires).
// The same wind-up and hand pose every time he fires a Galick Gun.
const galickCharge=(K,me,dur,extra={})=>{const sd=me.home.x>=0?1:-1;K.pose(me,{twist:sd*1.05,lLz:-.4,lRz:.4,crouch:.16,aR:1.35,aRz:-.7,aRf:-2.6,aL:.25,aLz:1.35,aLf:-.1,lean:-.1,...extra},dur)};
const galickFire=(K,me,dur,extra={})=>K.pose(me,{twist:0,lLz:-.35,lRz:.35,aR:-1.25,aRz:-.4,aRf:-.1,aL:-1.3,aLz:.45,aLf:-.1,crouch:.12,lean:.12,...extra},dur);
MV.galick=(K,me,foe)=>{const tw=K.toward(me);galickCharge(K,me,1.05);K.at(.25,()=>K.aura(me,.9,1.3,0x8a2ad8,0xe0b0ff));
 let hp=null;K.lamp(0xa04aff,(e)=>e.t<2&&[hp||K.chest(me),e.t<.95?e.t*.55:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.4)],2.5);
 const orb=kiBall(K,.07,0xa04aff,0xf6e8ff);orb.visible=false;let grow=0;K.add(orb,(e,dt)=>{const a=K.hand(me,'aR'),c=K.hand(me,'aL');const together=e.t>.5&&a.distanceTo(c)<.22;orb.visible=together;if(together){grow+=dt;const h=a.lerp(c,.5);orb.position.copy(h);hp=h;orb.scale.setScalar(1+Math.min(1,grow/.5)*2*(1+Math.sin(e.t*30)*.08))}return e.t<1});
 for(let i=0;i<10;i++)K.at(.15+i*.08,()=>{const p=K.chest(me).add(K.V((Math.random()-.5)*.9,(Math.random()-.3)*1.2,(Math.random()-.5)*.9));const s=fxBox(K,.04,.04,.4,0xe0b0ff,.95);s.position.copy(p);s.rotation.set(Math.random()*3,Math.random()*3,0);K.add(s,(e)=>e.t<.08)});
 K.at(1,()=>{galickFire(K,me,1.1);const from=K.chest(me).add(K.V(0,0,tw*.65)),to=K.chest(foe);const bm=beam(K,.24,0x9a3aff,0xf6e8ff);aimAt(bm,from,to);const L=from.distanceTo(to);
  const bolts=K.group();for(let i=0;i<10;i++)bolts.add(fxBox(K,.05,.05,.38,0xe8c8ff,.9));aimAt(bolts,from,to);
  K.add(bm,(e)=>{const len=L*clamp01(e.t/.25);bm.setLen(len);const r=e.t<.7?1+Math.sin(e.t*28)*.05:Math.max(.01,1-(e.t-.7)/.25);bm.setR(r);bolts.children.forEach(s=>{s.position.set((Math.random()-.5)*.55*r,(Math.random()-.5)*.55*r,Math.random()*len);s.rotation.set(Math.random()*3,Math.random()*3,0);s.visible=r>.2});
   if(e.t>=.25&&!e.hit){e.hit=1;K.impact(.12,2);K.knock(foe,2.2,.6);K.ring(to,0xc890ff,2.2,.45,.6);K.scorch(foe.pos,.9,0x2a1a30,.5,5)}return e.t<.95});K.add(bolts,(e)=>e.t<.95)});
 return 1.25};
// Big Bang Attack: Vegeta thrusts one arm straight out with the palm open; a small blue-white sphere forms at the palm
// in a ring of light, then launches as a big sphere that bursts on the enemy into a wide, slow dome.
MV.big_bang=(K,me,foe)=>{S3.tj.body(K,me,[[.3,{lean:-.1,twist:.35,crouch:.14,lL:.25,lR:-.2}],[.75,{lean:-.12,twist:.4,crouch:.18}],[.9,{lean:.2,twist:-.3,crouch:.16,lL:-.35,lR:.3}],[1.4,{lean:.1,twist:-.15,crouch:.08,lL:-.2,lR:.15}],[1.75,{}]]);const tw=K.toward(me);K.pose(me,{aL:-1.57,aLf:0,aLz:.1,aR:.3,aRz:.3,lLz:-.25,lRz:.25,crouch:.06},1.4);let bp=null;
 K.lamp(0x3a6aff,(e)=>e.t<2.2&&[bp||K.chest(me),e.t<.55?e.t*.9:e.t<1.6?1:Math.max(0,1-(e.t-1.6)/.6)],2.6);
 const s=kiBall(K,.08,0x5a96ff,0xffffff);const ring=new K.T.Mesh(new K.T.RingGeometry(.25,.3,20),K.BM(0xdff0ff,.8));let from;
 K.add(s,(e)=>{const t=e.t;if(t<.55){const h=K.hand(me,'aL',.12);s.position.copy(h);bp=h;s.scale.setScalar(1+t/.55*2.5);ring.position.copy(h);ring.lookAt(K.chest(foe));ring.scale.setScalar(1+t*3);ring.material.opacity=.8*(1-t/.55)}
  else{if(!from)from=s.position.clone();const k=clamp01((t-.55)/.4);s.position.lerpVectors(from,K.chest(foe),k);s.scale.setScalar(3.5+k*2);bp=s.position;
   if(k>=1){if(!e.hit){e.hit=1;K.impact(.16,2.6);K.knock(foe,2.2,1);const dome=K.glow(1,0xa8ccff,.55);dome.material.blending=K.T.NormalBlending;K.add(dome,(e2)=>{dome.position.copy(foe.pos).add(K.V(0,.3,0));dome.scale.setScalar(.8+e2.t*3.6);dome.material.opacity=.55*(1-e2.t/.7);return e2.t<.7});K.dust(foe.pos,10,.28);K.scorch(foe.pos,1.2,0x2a2a3a,.5,6)}return false}}return true});
 K.add(ring,(e)=>e.t<.55);return .95};
// Saiyan Armor: a fresh set of Saiyan battle armor snaps onto Vegeta piece by piece (chest plate, then the shoulder
// straps), each piece clicking into place with a white glint.
MV.armor=(K,me)=>{K.pose(me,{aL:-.3,aR:-.3,aLz:-.6,aRz:.6},1);const tw=K.toward(me);
 const pieces=[[K.box(.54,.38,.08,WH),K.V(0,.44,.17),0],[K.box(.54,.38,.08,WH),K.V(0,.44,-.17),.15],[K.box(.07,.13,.34,YEL),K.V(-.18,.66,0),.3],[K.box(.07,.13,.34,YEL),K.V(.18,.66,0),.4]];
 for(const [m,off,d] of pieces){m.visible=false;K.add(m,(e)=>{if(e.t<d)return true;m.visible=true;const k=clamp01((e.t-d)/.25);me.o.updateMatrixWorld(true);const tgt=me.b.body.localToWorld(off.clone());const far=tgt.clone().add(K.V((off.x||(off.z>0?.6:-.6))*5,1.4,off.z*6+tw*.8));m.position.lerpVectors(far,tgt,ease(k));m.quaternion.copy(me.o.quaternion);
  if(k>=1&&!m.done){m.done=1;const g=ADD(K.glow(.18,0xffffff,.8),K);g.position.copy(tgt);K.add(g,(e2)=>{g.scale.setScalar(1+e2.t*6);g.material.opacity=.8*(1-e2.t/.3);return e2.t<.3})}return e.t<d+.45})}
 return 0};
// Saiyan Pride: Vegeta folds his arms, lifts his chin and stares the enemy down; a thin gold aura flickers up around
// him and the dust at his feet is pushed away in a ring.
MV.pride=(K,me)=>{S3.tj.body(K,me,[[.2,{lean:-.2,crouch:.12}],[.9,{lean:-.25,crouch:.16}],[1.4,{lean:-.05}],[1.7,{}]]);K.pose(me,{aL:-1.2,aR:-1.2,aLz:1,aRz:-1,aLf:-1.5,aRf:-1.5,lean:-.12},1.4);K.at(.2,()=>{K.aura(me,1,1.05,0xffe27a,0xfff4c0);K.flatRing(me.pos.clone().setY(.17),0xd8c8a0,1.8,.5,.45)});
 K.at(.35,()=>{const gl=fxBox(K,.05,.05,.01,0xffffff,1);K.add(gl,(e)=>{gl.position.copy(K.head(me)).add(K.V(.07,-.02,K.toward(me)*.16));gl.scale.setScalar(1+Math.sin(Math.min(1,e.t/.3)*Math.PI)*3);return e.t<.3})});return 0};
// Final Flash: Vegeta flings both arms wide to the sides with palms open while yellow energy gathers in both hands, then
// slaps his palms together in front of him and releases a colossal yellow beam, the thickest of all his attacks, that
// bathes the whole stage in yellow light and blasts the enemy back.
MV.final_flash=(K,me,foe)=>{const tw=K.toward(me);K.pose(me,{aL:-1.4,aR:-1.4,aLz:-1.4,aRz:1.4,aLf:0,aRf:0,lLz:-.4,lRz:.4,crouch:.15,lean:-.1},1.2);
 K.lamp(0xffe24a,(e)=>e.t<2.6&&[e.t<1.2?K.chest(me):K.chest(me).lerp(K.chest(foe),.5),e.t<1.2?e.t*.45:e.t<1.4?.55+(e.t-1.2)*2.25:e.t<2.1?1:Math.max(0,1-(e.t-2.1)/.5)],3.2);
 const balls=[kiBall(K,.06,0xffe24a,0xffffff),kiBall(K,.06,0xffe24a,0xffffff)];balls.forEach((b,i)=>K.add(b,(e)=>{b.position.copy(K.hand(me,i?'aR':'aL'));b.scale.setScalar(1+Math.min(1,e.t/1.2)*3);return e.t<1.25}));
 K.at(1.2,()=>{K.pose(me,{aL:-1.5,aR:-1.5,aLz:.4,aRz:-.4,aLf:-.15,aRf:-.15,lLz:-.4,lRz:.4,crouch:.15,lean:.12},1.1);const from=K.chest(me).add(K.V(0,0,tw*.55)),to=K.chest(foe);const bm=beam(K,.45,0xffd83a,0xfffbe8);aimAt(bm,from,to);const L=from.distanceTo(to);
  K.add(bm,(e)=>{bm.setLen(L*clamp01(e.t/.3));bm.setR(e.t<.85?1+Math.sin(e.t*30)*.05:Math.max(.01,1-(e.t-.85)/.3));if(e.t>=.3&&!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,3.2,1.2,2);K.scorch(foe.pos,1.3,0x2a2a1a,.55,6);K.dust(foe.pos,12,.3)}return e.t<1.15})});
 return 1.5};
// Gravity Training: a red gravity-room glow comes down around Vegeta like a column and the ground buckles; he drops to
// one knee under the weight, forces himself back up and the pressure lifts.
MV.gravity=(K,me)=>{const col=new K.T.Mesh(new K.T.CylinderGeometry(.8,.8,3.2,12,1,true),K.BM(0xff4a3a,.001));col.material.side=K.T.DoubleSide;
 K.lamp(0xff3a2a,(e)=>e.t<1.8&&[me.pos.clone().add(K.V(0,2,0)),e.t<.3?e.t/.3*.6:e.t<1.3?.6:Math.max(0,.6-(e.t-1.3)*1.2)],1.8);
 K.add(col,(e)=>{col.position.copy(me.pos).add(K.V(0,1.6,0));col.material.opacity=.2*Math.min(1,e.t/.3)*Math.max(0,1-(e.t-1.3)/.5);return e.t<1.8});
 K.pose(me,{crouch:.3,lL:-1.2,lR:.3,aL:-.6,aR:.2,aLf:-.9,lean:.2},.9);K.at(.2,()=>{K.scorch(me.pos,.8,0x3a2a1a,.5,4);K.flatRing(me.pos.clone().setY(.17),0xb8a888,1.6,.4,.5);K.dust(me.pos,6,.2)});
 K.at(.9,()=>{K.pose(me,{crouch:0,aL:-.2,aR:-.2,aLz:-.5,aRz:.5,aLf:-1.2,aRf:-1.2},.5)});return 0};
// Scouter: Vegeta clicks his green scouter over his left eye and taps it; a green targeting frame closes in around the
// enemy, locks on and pins them for a moment, then he pulls the scouter off.
MV.scouter=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lean:-.05,twist:-.15,lL:.1,lR:-.06}],[1.0,{lean:-.05,twist:-.15,lL:.1,lR:-.06}],[1.3,{}]]);const b=me.b;K.pose(me,{aL:-2.4,aLz:.55,aLf:-1.6},1);K.at(.2,()=>{if(b.scouter)b.scouter.visible=true});K.at(1.6,()=>{if(me.b.scouter)me.b.scouter.visible=false});
 K.at(.4,()=>{const fr=K.group();for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const h=fxBox(K,.3,.07,.04,0x3cff7a,.95),v=fxBox(K,.07,.3,.04,0x3cff7a,.95);h.position.set(x*.5-x*.15,y*.7,0);v.position.set(x*.5,y*.7-y*.15,0);fr.add(h,v)}
  const dot=fxBox(K,.12,.12,.04,0xff3a3a,.95);fr.add(dot);K.add(fr,(e)=>{fr.position.copy(K.chest(foe));fr.quaternion.copy(K.s.cam.quaternion);const k=Math.max(0,1-e.t/.35);fr.scale.setScalar(1+k*1.8);dot.visible=e.t>.35&&Math.floor(e.t*8)%2===0;
   if(e.t>.35&&!e.lock){e.lock=1;K.pose(foe,{aL:.3,aR:.3,lean:-.1},.8);K.flatRing(foe.pos.clone().setY(.17),0x3cff7a,1.4,.4,.5)}return e.t<1.1})});return 0};

function bulmaSupportCase(K){
 const W=0xe3e9e6,B=0x376b99,D=0x29445f,M=0x7da9bd;
 const g=K.group(K.box(.70,.039,.52,D,0,.022,0),K.box(.68,.393,.49,W,0,.228,0));
 const lid=K.group(K.box(.708,.057,.525,B,0,.016,.251),K.box(.662,.025,.45,M,0,.047,.249));
 lid.position.set(0,.419,-.254);g.add(lid);
 for(const x of [-.278,.278]){
  g.add(K.box(.087,.058,.094,B,x,.051,.219),K.box(.087,.058,.094,B,x,.051,-.223),
    K.box(.066,.087,.039,D,x,.386,.249));
 }
 for(const s of [-1,1])g.add(K.box(.04,.102,.21,D,.343*s,.265,.016),
  K.box(.035,.059,.13,B,.366*s,.265,.016));
 const face=K.group();face.position.set(0,.257,.251);
 const letter=new K.T.Mesh(new K.T.RingGeometry(.050,.073,18,1,Math.PI*.24,Math.PI*1.52),K.BM(B));letter.castShadow=false;
 face.add(letter,K.box(.035,.032,.016,B,.012,0,-.004));g.add(face);
 const display=K.box(.121,.035,.019,0x257364,.015,.352,.253),lamp=K.BM(0x93f6b2,.08);lamp.depthWrite=false;
 const glow=new K.T.Mesh(new K.T.PlaneGeometry(.115,.030),lamp);glow.position.set(.015,.352,.263);g.add(display,glow);
 return {g,lid,lamp};
}
// Bulma's Capsule remains a repair/support move. Its visual delivery never knocks back the opponent.
MV.bulma=(K,me)=>{
 const spot=side(K,me,1.25,.35),crateAt=side(K,me,.55,1.15),sign=me.home.x>=0?1:-1;
 const entry=spot.clone().add(K.V(1.72*sign,0,.79*K.toward(me))),leave=spot.clone().add(K.V(2.48*sign,0,.57*K.toward(me)));
 const heading=p=>Math.atan2(p.x,p.z),arrival=heading(spot.clone().sub(entry)),face=heading(crateAt.clone().sub(spot)),out=heading(leave.clone().sub(spot));
 const theta=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
 const smooth=(a,b,t)=>{const x=clamp01((t-a)/(b-a));return x*x*(3-2*x);};
 const n=summon(K,'bulma',entry,K.toward(me));n.o.userData.noSep=true;n.o.userData.bulmaReview=true;
 const b=n.b,rr=[.230,.018,.016],rl=[-.229,.020,.013],pr=[.08,-.10,-1],pl=[-.08,-.10,-1],nr=[.07,0,.02],nl=[.04,0,-.02];
 // Button press, high backswing, release, relaxed watch, then a one-handed cue.
 const keys=[
  [.39,rr,rl,[.038,0,0],-.04,pr,pl,nr,nl],
  [.465,[.162,.275,.269],[-.230,.15,.10],[.09,-.09,-.028],.20,[.20,-.76,-.49],[-.07,-.70,-.70],[-.34,-.10,-.35],nl],
  [.534,[.137,.364,.325],[-.018,.375,.335],[.105,-.055,-.04],.24,[.16,-1,-.27],[-.15,-1,-.33],[-.45,-.10,-.31],[-.18,.20,.42]],
  [.565,[.138,.36,.323],[.062,.355,.351],[.103,-.03,-.033],.24,[.16,-1,-.27],[-.12,-1,-.31],[-.29,-.08,-.31],[-.18,.22,.53]],
  [.634,[.280,.808,-.164],[-.234,.182,.247],[-.194,-.28,-.087],-.10,[.21,.19,-1],[-.05,-.85,-.38],[-.28,-.33,-.20],[.20,.15,-.04]],
  [.685,[.232,.638,.345],[-.306,.137,.128],[.056,.09,.05],-.04,[.12,.64,-.76],[-.12,-.26,-1],[.12,.12,.08],[.10,0,-.01]],
  [.70,[.193,.530,.474],[-.315,.099,.074],[.136,.19,.066],.037,[.17,.62,-.24],[-.14,-.24,-1],[.39,.02,.18],[.06,0,0]],
  [.765,[.035,.251,.396],[-.279,.047,-.094],[.209,.245,.08],.105,[.14,.19,-.94],[-.11,-.20,-1],[.51,.11,.33],[.06,0,0]],
  [.855,[.088,.106,.198],[-.244,.038,-.032],[.092,.088,.033],.11,[.10,-.08,-1],[-.06,-.12,-1],[.29,.08,.20],[.05,0,-.02]],
  [.965,rr,rl,[.01,.016,0],.18,pr,pl,nr,nl],
  [1.18,[.222,.018,-.024],[-.245,.030,.052],[.036,-.065,-.023],.14,pr,pl,nr,nl],
  [1.43,[.225,.02,-.040],[-.351,.250,.237],[-.062,-.21,-.047],-.11,pr,[-.135,-1,-.37],[.08,0,.02],[.42,.25,-.24]],
  [1.55,[.237,.022,-.012],[-.329,.237,.227],[-.043,-.17,-.037],-.09,pr,[-.131,-1,-.40],[.10,0,.02],[.27,.18,-.22]],
  [1.76,rr,rl,[.019,.027,0],-.035,pr,pl,nr,nl],
  [1.94,rr,rl,[.046,0,0],-.036,pr,pl,nr,nl]
 ];
 function pose(t){
  const inWalk=t<.39,outWalk=t>=1.94,walking=inWalk||outWalk;
  let dist=0,m=0,phase='arrive';
  if(inWalk){const u=clamp01(t/.39);n.o.position.lerpVectors(entry,spot,u);n.o.rotation.y=theta(arrival,face,smooth(.205,.39,t));dist=entry.distanceTo(spot)*u+.13;m=1-smooth(.27,.39,t);}
  else if(outWalk){const u=clamp01((t-1.94)/.84);n.o.position.lerpVectors(spot,leave,u);n.o.rotation.y=theta(face,out,smooth(1.80,2.17,t));dist=spot.distanceTo(leave)*u+.24;m=smooth(1.94,2.09,t);phase='leave';}
  else{
   n.o.position.copy(spot);n.o.rotation.y=theta(face,out,smooth(1.77,1.94,t)*.24);
   phase=t<.59?'click':t<.835?'throw':t<1.22?'watch':t<1.75?'repair':'turn';
  }
  const step=dist/.70*Math.PI*2,bob=walking?(1-Math.cos(step*2))*.011*m:0;
  const dip=walking?.037*m:.033*smooth(.39,.585,t)*(1-smooth(.625,.813,t))+.022*smooth(.65,.72,t)*(1-smooth(.82,.94,t));
  b.body.position.y=.735-dip+bob;
  for(const [i,l] of [b.lL,b.lR].entries()){
   const u=((dist/.70+i*.5)%1+1)%1,pivot=.228,stance=(u<.58?pivot*(1-2*u/.58):lerp(-pivot,pivot,smooth(.58,1,u)))*m;
   const swing=u<.58?0:Math.sin((u-.58)/.42*Math.PI)*.113*m;
   const planted=(i===0?.088:-.062)*(1-m);
   l.position.y=b.body.position.y;bulmaFoot(K,l,swing+dip-bob,stance+planted,.018+swing*.62,i===0?-.006:.014);
  }
  if(walking){
   const sw=Math.cos(step-.32)*m,twist=Math.sin(step)*m;
   b.body.rotation.set(.04+.06*m,twist*.10,twist*.028);b.head.rotation.set(-.036-.05*m,-twist*.033,0);
   bulmaArm(K,b,'aR',K.V(.230+Math.abs(sw)*.011,.018+Math.abs(sw)*.036,.016+sw*.168),K.V(.10,-.12,-1));
   bulmaArm(K,b,'aL',K.V(-.229-Math.abs(sw)*.012,.020+Math.abs(sw)*.031,.013-sw*.155),K.V(-.10,-.12,-1));
   b.aRfHand.rotation.set(.07+sw*.19,0,.02);b.aLfHand.rotation.set(.04-sw*.17,0,-.02);
  }else{
   let i=1;while(i<keys.length-1&&t>keys[i][0])i++;
   const A=keys[i-1],B=keys[i],u=smooth(A[0],B[0],t),mix=(j)=>A[j].map((v,k)=>lerp(v,B[j][k],u));
   b.body.rotation.set(...mix(3));b.head.rotation.set(lerp(A[4],B[4],u),t>1.02?-.18*smooth(1.02,1.32,t):.06,-.042);
   bulmaArm(K,b,'aR',K.V(...mix(1)),K.V(...mix(5)));
   bulmaArm(K,b,'aL',K.V(...mix(2)),K.V(...mix(6)));
   b.aRfHand.rotation.set(...mix(7));b.aLfHand.rotation.set(...mix(8));
  }
  b.ponytail.rotation.x=-.19+Math.sin(step-.5)*m*.14-.16*smooth(.625,.75,t)*(1-smooth(.76,.99,t));
  b.ponytail.rotation.z=(Math.sin(step-.54)*m+.6*Math.sin(t*4))*.07;b.scarf.rotation.x=Math.sin(step)*m*.11;
  b.capsule.visible=t>=.40&&t<.70;n.o.updateMatrixWorld(true);
  const capture=key=>{
   const arm=b[key],f=b[key+'f'],e=b.body.worldToLocal(f.getWorldPosition(K.V())),w=b.body.worldToLocal(b[key+'fHand'].getWorldPosition(K.V()));
   return [e.toArray(),w.toArray(),e.clone().sub(arm.position).normalize().dot(w.clone().sub(e).normalize())];
  };
  n.o.userData.bulmaPose={phase,t,armR:capture('aR'),armL:capture('aL'),palm:b.capsule.getWorldPosition(K.V()).toArray(),root:n.o.position.toArray(),
   steps:[b.lL.userData.foot.position.y,b.lR.userData.foot.position.y],held:b.capsule.visible};
 }
 K.add(n.o,e=>{if(e.t>=2.78)return false;pose(e.t);return true;});
 K.at(.70,()=>{
  pose(.70);
  const caps=bulmaCapsule(K),from=b.capsule.getWorldPosition(K.V()),to=crateAt.clone().setY(.12);
  caps.position.copy(from);caps.quaternion.copy(b.capsule.getWorldQuaternion(new K.T.Quaternion()));
  n.o.userData.bulmaRelease={from:from.toArray(),at:K.now(),wrist:b.aRfHand.getWorldPosition(K.V()).toArray()};
  K.fly(caps,from,to,.35,.6,()=>{
   for(let i=0;i<8;i++){
    const a=i*2.39996,p=K.glow(.13+(i%3)*.036,0xf4f1e9,.85);
    p.userData.bulmaEffect='puff';p.castShadow=false;p.material.depthWrite=false;
    K.add(p,e=>{const u=e.t/.45,r=.11+.53*u;p.position.copy(crateAt).add(K.V(Math.cos(a)*r,.18+u*.47+(i%4)*.069,Math.sin(a)*r));
     p.material.opacity=.80*(1-u*u);p.scale.setScalar(.83+u*1.39);return u<1;});
   }
   const {g,lid,lamp}=bulmaSupportCase(K);g.userData.bulmaEffect='case';g.position.copy(crateAt);g.rotation.y=out-.19;
   K.add(g,e=>{
    const t=e.t;g.scale.setScalar(Math.max(.01,smooth(0,.15,t)*(1-smooth(1.1,1.25,t))));
    lid.rotation.x=-.74*smooth(.175,.38,t)*(1-smooth(.91,1.09,t));lamp.opacity=.86*smooth(.18,.32,t)*(1-smooth(.89,1.08,t));
    return t<1.25;
   });
   K.at(.25,()=>{
    const gl=K.glow(.50,0x8aff9a,.25);gl.userData.bulmaEffect='repair';gl.scale.set(.80,1.6,.80);gl.material.depthWrite=false;
    K.add(gl,e=>{gl.position.copy(K.chest(me));gl.material.opacity=.25*(1-e.t/.7);return e.t<.70;});
    for(let i=0;i<5;i++){
     const m=K.glow(.055,0xbdf7c9,.78);m.userData.bulmaEffect='repair';m.castShadow=false;m.material.depthWrite=false;
     K.add(m,e=>{const k=e.t/.60,a=i*1.26+e.t*3;m.position.copy(K.chest(me)).add(K.V(Math.cos(a)*.44,-.30+k*.76,Math.sin(a)*.44));
      m.material.opacity=.67*(1-k);return k<1;});
    }
   });
  });
  K.add(K.group(),e=>{caps.rotation.x+=e.dt*17;caps.rotation.z-=e.dt*6;return e.t<.36;});
 });
 return 0;
};

// Majin Vegeta: the first time, a dark aura with blood-red veins boils up around Vegeta, his hair flares gold and the
// Majin M burns onto his forehead (model change). Then (and on every later use) he snarls, throws one arm out and the
// ground under the enemy erupts in a gold explosion.
MV.majin=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lL:-.18,lR:.18}],[1.1,{lL:-.2,lR:.2}],[1.4,{}]],{own:true});let d=0;if(me.fig!=='vegeta_majin'){d=.95;K.pose(me,{aL:.3,aR:.3,aLz:-.7,aRz:.7,aLf:-.5,aRf:-.5,crouch:.18,lean:-.2},1.1);K.aura(me,1.2,1.35,0x2a0a14,0xd8202a);
  for(let i=0;i<8;i++)K.at(.1+i*.08,()=>{const v=fxBox(K,.03,.35,.03,0xd8202a,.9);v.position.copy(K.chest(me)).add(K.V((Math.random()-.5)*.6,(Math.random()-.3)*.8,(Math.random()-.5)*.6));v.rotation.z=(Math.random()-.5)*2;K.add(v,(e)=>e.t<.15)});
  K.at(.7,()=>{K.setFig(me,'vegeta_majin');K.impact(.1,1.6);K.dust(me.pos,8,.24)})}
 K.at(d,()=>{K.pose(me,{aR:-1.57,aRf:0,aL:.2,lean:.1},.7);const p=foe.pos.clone();K.lamp(0xffc83a,(e)=>e.t<1.1&&[p.clone().add(K.V(0,.8,0)),e.t<.2?e.t*5:Math.max(0,1-(e.t-.2)/.9)],2.4);
  K.at(.25,()=>{K.impact(.14,2.4);K.knock(foe,1.2,2.4,3);const col=ADD(K.glow(1,0xffc83a,.55),K);K.add(col,(e)=>{col.position.copy(p).add(K.V(0,.5+e.t*1.5,0));col.scale.set(.7+e.t*1.4,1.2+e.t*2.5,.7+e.t*1.4);col.material.opacity=.55*(1-e.t/.6);return e.t<.6});K.dust(p,12,.3);K.scorch(p,1.1,0x2a1a10,.55,6)})});
 return d+.25};
// Final Explosion: Vegeta (as Majin Vegeta) pulls everything inward, crouched and shaking, gold light leaking from him,
// then releases it all at once: a huge gold dome swells out from his body across the stage, engulfing the enemy, and
// leaves him swaying on one knee. (A slow swell, never a flash.)
MV.final_explosion=(K,me,foe)=>{K.pose(me,{aL:.4,aR:.4,aLz:-.5,aRz:.5,aLf:-1.4,aRf:-1.4,crouch:.22,lean:.2},1.3);
 K.lamp(0xffc83a,(e)=>e.t<3&&[K.chest(me).add(K.V(0,.5,0)),e.t<1.2?e.t*.4:e.t<2.1?.5+(e.t-1.2)*.55:Math.max(0,1-(e.t-2.1)/.9)],3.4);
 for(let i=0;i<10;i++)K.at(.1+i*.1,()=>{const r=fxBox(K,.04,.04,.6,0xfff0a0,.8);const a=Math.random()*6.28,el=(Math.random()-.3);K.add(r,(e)=>{r.position.copy(K.chest(me));r.rotation.set(el,a,0);r.translateZ(.3+e.t*.8);r.material.opacity=.8*(1-e.t/.25);return e.t<.25})});
 K.at(1.2,()=>{K.pose(me,{aL:-.3,aR:-.3,aLz:-1.3,aRz:1.3,aLf:0,aRf:0,crouch:0,lean:-.2},.8);const dome=S3.kit.mesh(new S3.kit.T.SphereGeometry(1,32,20),S3.kit.bubble(0xffc94a,.5)),core=S3.kit.mesh(new S3.kit.T.SphereGeometry(.85,32,20),S3.kit.bubble(0xfff2c0,.7));dome.castShadow=core.castShadow=false;dome.material.depthWrite=false;dome.add(core);
  K.add(dome,(e)=>{dome.position.copy(me.pos).add(K.V(0,.6,0));const k=ease(clamp01(e.t/.9));dome.scale.set(.4+k*4.2,.4+k*2.6,.4+k*4.2);dome.material.opacity=.5*(e.t<.9?1:Math.max(0,1-(e.t-.9)/.5));core.material.opacity=.7*(e.t<.6?1:Math.max(0,1-(e.t-.6)/.4));
   if(e.t>.45&&!e.hit){e.hit=1;K.impact(.2,3);K.knock(foe,3,1.5,3);K.scorch(me.pos,2.4,0x2a1a10,.5,6)}return e.t<1.4});
  K.at(1,()=>{K.pose(me,{crouch:.3,lL:-1.2,lR:.3,aL:.2,aR:-.4,lean:.25},1.2)})});return 1.65};
// Ultra Ego: the first time, Vegeta's aura burns a deep violet and his hair turns magenta-purple as his body bulks up
// (model change). Later uses: the violet aura swells once with every hit he has taken, a heavy pulse that cracks the
// ground under him.
MV.ultra_ego=(K,me,foe)=>{S3.tj.body(K,me,[[.2,{lL:-.15,lR:.15}],[.8,{lL:-.18,lR:.18}],[1.1,{}]],{own:true});transform(K,me,'vegeta_ego',0x7a2ab8,0xd890ff,()=>{K.pose(me,{aL:.1,aR:.1,aLz:-.5,aRz:.5,aLf:-.8,aRf:-.8,crouch:.1},.8);K.aura(me,1,1.45,0x7a2ab8,0xd890ff);
  K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.17),0xb46aff,2.4,.5,.5);K.scorch(me.pos,.8,0x2a1a30,.45,4);K.impact(.06,1)})});
 K.at(.9,()=>{const p=K.chest(foe);K.pose(me,{aR:-1.57,aRf:0,aL:.3,lean:.1},.6);const s=kiBall(K,.1,0x9b3fd0,0xf0d8ff);s.scale.setScalar(2.6);let sp=K.hand(me,'aR');K.lamp(0x8a2ae0,(e)=>e.t<1&&[sp,e.t<.3?1:Math.max(0,1-(e.t-.3)/.7)],2.2);K.add(K.group(),(e)=>{sp=s.position;return e.t<.3});K.fly(s,K.hand(me,'aR'),p,.3,0,()=>{K.impact(.1,1.8);K.knock(foe,1.4,.3);K.ring(p,0xc890ff,1.8,.4,.6)})});return 1.2};
// Prince's Breakthrough: the enemy throws up a guard, Vegeta rockets in with a gold streak and smashes clean through it;
// the barrier shatters into shards and his fist lands behind it.
MV.pride_break=(K,me,foe)=>{const X=S3.kit,o0=me.o,tw=K.toward(me),fig0=me.fig,gold=/super|blue|ego|majin/.test(fig0)?fig0:'vegeta_super';const wall=new K.T.Mesh(new K.T.BoxGeometry(1.4,1.6,.08),K.BM(0xbfd8ff,.001));wall.castShadow=false;const wp=foe.pos.clone().add(K.V(0,.85,-K.toward(foe)*.55));
 K.add(wall,(e)=>{wall.position.copy(wp);wall.lookAt(me.pos.x,wp.y,me.pos.z);wall.material.opacity=.4*Math.min(1,e.t/.2);return e.t<.6});
 const start=me.pos.clone(),end=foe.pos.clone().add(K.V(0,0,-tw*.6)),f=end.clone().sub(start).setY(0).normalize();me.flags.hold=K.now()+1.5;
 // he roars into Super Saiyan, gold ki tearing up round him like blades, and goes straight through the guard
 if(fig0!==gold)K.setFig(me,gold);const o1=me.o;K.pose(me,{aR:.35,aRz:.55,aRf:-1.5,aL:.35,aLz:-.55,aLf:-1.5,crouch:.22,lean:-.22,look:-.45},.34);
 for(let i=0;i<8;i++){const a=i/8*6.283+.3,p=start.clone().add(K.V(Math.cos(a)*.65,.02,Math.sin(a)*.65)),h=1.5+(i%3)*.55;X.sweep(K,[p,p.clone().add(K.V(Math.cos(a)*.12,h*.5,Math.sin(a)*.12)),p.clone().add(K.V(Math.cos(a)*.35,h,Math.sin(a)*.35))],.11,'rfire',[0xb8a000,0xffe030,0xffffd0],.16,.46)}
 K.at(.4,()=>{if(me.o!==o1)return;K.pose(me,{aR:-1.6,aRf:0,aL:.5,lean:.35},.7);K.dust(start,8,.25);const c=()=>me.pos.clone().add(K.V(0,.85,0));
  K.add(K.group(),(e)=>{const k=clamp01(e.t/.2);me.pos.lerpVectors(start,end,ease(k));return e.t<.2});
  // the rush: gold ki streaming back off his whole body, gone as fast as he passes
  for(let i=0;i<7;i++){const y=.3+i*.2,sd=K.V(f.z,0,-f.x).multiplyScalar(((i*37)%7-3)*.09);const a=start.clone().add(sd).setY(y),b=end.clone().add(sd).setY(y+.05);X.sweep(K,[a,a.clone().lerp(b,.5).add(K.V(0,(i%2?.12:-.08),0)),b],.07+.03*(i%3),'rfire',[0xc89a08,0xffdc38,0xffffe0],.2,.5)}X.streaks(K,c,20,1.4,.35,0xffee90,{dir:f.clone().negate(),cone:.75,w:.05,len:.7});
  K.at(.2,()=>{K.impact(.18,2.8);for(let i=0;i<12;i++){const sh=fxBox(K,.14+Math.random()*.1,.14+Math.random()*.1,.04,0xbfd8ff,.7);sh.position.copy(wp).add(K.V((Math.random()-.5)*1.2,(Math.random()-.5)*1.4,0));const v=K.V((Math.random()-.5)*3,Math.random()*2.5,-tw*(1+Math.random()*2));
    K.add(sh,(e,dt)=>{v.y-=9.8*dt;sh.position.addScaledVector(v,dt);sh.rotation.x+=dt*9;sh.rotation.y+=dt*7;if(sh.position.y<.05){sh.position.y=.05;v.set(0,0,0)}sh.material.opacity=.7*Math.max(0,1-(e.t-.8)/.4);return e.t<1.2})}
   K.knock(foe,3,1.2,2);K.ring(K.chest(foe),0xffe27a,2.2,.4,.6)})});
 if(fig0!==gold)K.at(1.35,()=>{if(me.o===o1&&me.fig===gold)K.setFig(me,fig0)});return .6};
// Super Vegeta: the first time, Vegeta bulks up into his Super Vegeta form, muscles swelling inside a heavy gold aura and
// his hair flaring gold (model change). Later uses: the gold aura flexes out in one heavy pulse.
MV.super_vegeta=(K,me)=>{transform(K,me,'vegeta_super',0xffd84a,0xfff4b0,()=>{K.pose(me,{aL:.4,aR:.4,aLz:-.7,aRz:.7,aLf:-1,aRf:-1,crouch:.12,lean:-.1},.8);K.aura(me,1,1.35,0xffd84a,0xfff4b0);
  K.at(.2,()=>{K.flatRing(me.pos.clone().setY(.17),0xffe27a,2.6,.5,.5);K.dust(me.pos,8,.24);K.impact(.05,1)})});return 0};
function nappaChargeFlight(K,me,spot,act){
 const face=K.toward(me),enter=spot.clone().add(K.V(me.home.x>=0?2.6:-2.6,0,face*.6)),n=summon(K,'nappa',enter,face);
 const {o,b}=n,yaw=face>0?0:Math.PI,dir=spot.clone().sub(me.pos).setY(0).normalize();
 const cy=S3.view?.yaw??Math.PI/4,across=K.V(Math.cos(cy),0,-Math.sin(cy));
 if(dir.dot(across)<0)across.negate();
 dir.multiplyScalar(.55).addScaledVector(across,.45).normalize();
 const dy=Math.atan2(Math.sin(Math.atan2(dir.x,dir.z)-yaw),Math.cos(Math.atan2(dir.x,dir.z)-yaw));
 const wing=K.V(dir.z,0,-dir.x),braceAt=1.69,liftAt=2.075,end=3.13,style={id:'nappa',width:1.19};
 const legs2=[b.lL,b.lR],cached=legs2.map(l=>l.children.filter(m=>m.isMesh).map(m=>({m,g:m.geometry,p:m.geometry.attributes.position,rest:new Float32Array(m.geometry.attributes.position.array)})));
 const smooth=(from,to,t)=>{const u=clamp01((t-from)/(to-from));return u*u*(3-2*u)};
 const knee=.443,ankle=.80,shin=ankle-knee,contact=.99-.982;
 const flightArms=[b.aL,b.aR].map(arm=>({
  meshes:arm.children.filter(m=>m.isMesh).map(m=>({g:m.geometry,p:m.geometry.attributes.position,rest:new Float32Array(m.geometry.attributes.position.array)})),
  fist:arm.children.find(m=>m.isGroup)
 }));
 function flexForearm(a,angle){
  const elbow=-.32;
  for(const {g,p,rest} of a.meshes){
   for(let i=0;i<p.count;i++){
    const y=rest[i*3+1],z=rest[i*3+2],w=angle*smooth(-.255,-.385,y),c=Math.cos(w),s=Math.sin(w);
    p.setXYZ(i,rest[i*3],elbow+(y-elbow)*c-z*s,(y-elbow)*s+z*c);
   }
   p.needsUpdate=true;g.computeVertexNormals();
  }
  const d=-.637-elbow;
  a.fist.position.set(0,elbow+d*Math.cos(angle),d*Math.sin(angle));
  a.fist.rotation.x=angle;
 }
 let braceArm=0;
 function bend(l,items,th,psi,k){
  l.rotation.x=-th;
  const angle=th+psi,C=Math.cos(angle),S=Math.sin(angle),Ay=-knee-shin*C,Az=-shin*S;
  for(const {g,p,rest} of items){
   for(let i=0;i<p.count;i++){
    const x=rest[i*3],y=rest[i*3+1],z=rest[i*3+2],a=angle*smooth(-knee+.10,-knee-.09,y);
    const Y=-knee+(y+knee)*Math.cos(a)-z*Math.sin(a),Z=(y+knee)*Math.sin(a)+z*Math.cos(a);
    const aa=(-psi+k)*smooth(-ankle+.08,-ankle-.07,y),c=Math.cos(aa),s=Math.sin(aa),v=Y-Ay,w=Z-Az;
    p.setXYZ(i,x,Ay+v*c-w*s,Az+v*s+w*c);
   }
   p.needsUpdate=true;g.computeVertexNormals();
  }
 }
 K.add(o,e=>{
  const t=e.t;
  if(t<.4){o.position.lerpVectors(enter,spot,t/.4);o.rotation.y=t<.34?Math.atan2(spot.x-enter.x,spot.z-enter.z):yaw;legs(b,t,1);return true}
  if(t<braceAt){o.userData.nappaPlanted=true;o.position.copy(spot);legs(b,0,0);act(n,t-.4);braceArm=b.aR.rotation.x;return true}
  if(t>=end){n.gone=true;return false}
  const gather=smooth(braceAt,2.038,t),extend=smooth(2.038,2.183,t),load=gather*(1-extend),k=clamp01((t-liftAt)/(end-liftAt));
  const steer=smooth(liftAt,liftAt+.38,t),stream=smooth(.035,.39,k),bank=Math.sin(Math.PI*k)*.18*Math.sign(dy);
  const h=4*(.82*k+.18*Math.pow(k,2.1)),x=8*Math.pow(k,1.57),lean=.82*stream; const drive=smooth(0,.10,k)*(1-smooth(.13,.33,k)), tuck=smooth(.09,.39,k), settle=smooth(.34,.72,k);
  o.rotation.set(lean,yaw+dy*steer,bank,'YXZ');
  o.position.copy(spot).addScaledVector(dir,x).addScaledVector(wing,Math.sin(Math.PI*k)*.21*k);
  b.body.rotation.set(.34*load+.07*extend*(1-stream)+.09*drive,-.12*load+.18*tuck-.07*settle,-.12*stream+.05*settle);
  b.head.rotation.set(-.25*load-.73*stream,.28*dy*gather*(1-steer)-.115*tuck+.07*settle,.05*stream);
  b.aR.rotation.set(lerp(braceArm,-.38,gather)+.97*load+.55*drive+.73*tuck-.25*settle,0,.36*load+.16*tuck);
  b.aL.rotation.set(-.50*gather+1.08*load-.40*drive+.22*tuck-.08*settle,0,-.37*load-.22*tuck+.05*settle);
  b.nappaFingers.visible=false; if(k>0){flexForearm(flightArms[0],-.43*drive-.96*tuck+.13*settle);flexForearm(flightArms[1],-.21*drive-.44*tuck+.08*settle);}
  // Opposing thigh/shin angles keep the boots under the same ground points.
  const th=.55*load,psi=Math.asin(Math.sin(th)*knee/shin);
  bend(b.lL,cached[0],th+.26*drive-.27*tuck+.08*settle,psi-.11*drive+.52*tuck-.07*settle,-.23*drive-.10*tuck);
  bend(b.lR,cached[1],th-.24*drive-.10*tuck+.04*settle,psi+.28*tuck-.08*settle,.11*drive-.16*tuck);
  // Preserve the boot contact height during the crouch; release it into the accelerated path.
  let floor=0;
  if(k<.065){o.updateMatrixWorld(true);const sole=K.V(0,0,0);let low=Infinity;
    for(const parts of cached){const {m,p}=parts[parts.length-1];
      for(let i=0;i<p.count;i++){sole.fromBufferAttribute(p,i);m.localToWorld(sole);low=Math.min(low,sole.y)}
    }
    floor=(spot.y+contact-low)*(1-smooth(0,.065,k));
  }
  o.position.y=spot.y+h+floor;
  // Keep the full ki shell continuous; negative elapsed time keeps the wake off while planted.
  if(S3.ex?.kiFlight&&t>=1.905)S3.ex.kiFlight(K,n,k===0?lerp(-.055,.038,smooth(1.905,liftAt,t)):.038+t-liftAt,k,style);
  if(t>=2.035&&!e.boost){e.boost=true;K.flatRing(spot.clone().setY(.045),0xa9d8f4,1.02,.16,.27)}
  o.userData.nappaFlight={t,load,k,height:h,lean,yaw:o.rotation.y,bank,arm:b.aR.rotation.x,arms:[b.aL.rotation.x,b.aR.rotation.x],elbows:flightArms.map(a=>a.fist.rotation.x),thighs:legs2.map(l=>l.rotation.x),hip:o.position.y};
  return true;
 });
}
// Nappa: the hulking Saiyan stomps in, grins and raises two fingers; the ground under the enemy blows apart in a towering
// pillar of fire and rock.
MV.nappa=(K,me,foe)=>{const spot=side(K,me,1.4,.4);const p=foe.pos.clone();
 nappaChargeFlight(K,me,spot,(n,t)=>{n.b.aR.rotation.x=t<.4?lerp(0,-2.9,t/.4):lerp(-2.9,-.52,Math.max(0,Math.min(1,(t-.77)/.63)));n.b.aR.rotation.z=.16*Math.sin(Math.PI*Math.min(t/.43,1));n.b.nappaFingers.visible=t>=.20&&t<.95});
 K.lamp(0xff8a3a,(e)=>e.t<2.4&&[p.clone().add(K.V(0,1.2,0)),e.t<.9?0:e.t<1.1?(e.t-.9)*5:Math.max(0,1-(e.t-1.1)/1.1)],2.8);
 K.at(.95,()=>{K.impact(.16,2.8);K.knock(foe,.8,3.2,4);K.scorch(p,1.4,0x2a1a10,.6,6);
  const pil=ADD(K.glow(1,0xff8a3a,.6),K);K.add(pil,(e)=>{pil.position.copy(p).add(K.V(0,e.t*3,0));pil.scale.set(.8+e.t*.6,1.5+e.t*5,.8+e.t*.6);pil.material.opacity=.6*(1-e.t/.8);return e.t<.8});
  for(let i=0;i<10;i++){const r=K.box(.16+Math.random()*.14,.14,.16,0x8a7d62);r.position.copy(p).add(K.V((Math.random()-.5)*.6,.2,(Math.random()-.5)*.6));const v=K.V((Math.random()-.5)*4,5+Math.random()*4,(Math.random()-.5)*4);
   K.add(r,(e,dt)=>{v.y-=9.8*dt;r.position.addScaledVector(v,dt);r.rotation.x+=dt*6;if(r.position.y<.08){r.position.y=.08;v.set(0,0,0)}return e.t<2.2})}K.dust(p,12,.3)});return .95};
// Cabba: Vegeta's student from Universe 6 dashes in, his hair flaring gold as he powers up Super Saiyan for a moment,
// and drives a straight punch into the enemy with a gold shock ring, then flies away while still Super Saiyan.
MV.cabba=(K,me,foe)=>{const tw=K.toward(foe);const spot=foe.pos.clone().add(K.V(.55,0,tw*-.75));const enter=spot.clone().add(K.V(3,0,K.toward(me)*.5));const n=summon(K,'cabba',enter,K.toward(me));
 const hair=[];n.o.updateMatrixWorld(true);n.b.head.traverse(m=>{if(m.isMesh&&m.material.color.getHex()===0x141418)hair.push(m)});
 K.add(n.o,(e)=>{const t=e.t;if(t<.3){n.o.position.lerpVectors(enter,spot,t/.3);legs(n.b,t,1);n.o.rotation.y=Math.atan2(foe.pos.x-n.o.position.x,foe.pos.z-n.o.position.z)}
  else if(t<1){legs(n.b,0,0);if(!e.ss){e.ss=1;n.kiForm="ssj";hair.forEach(m=>{m.material=K.M(0xf6d33c)});K.aura({pos:n.o.position,h:1.62},.7,1.25,0xffd84a,0xfff4b0)}
   n.b.aR.rotation.x=t<.5?.6:-1.57;if(t>=.5&&!e.hit){e.hit=1;K.impact(.1,2);K.knock(foe,2,.6);K.ring(K.chest(foe),0xffe27a,2,.4,.6)}}
  else{if(!e.ex){e.ex=1;S3.ex(K,n,me,0,'kiFly',{h:3.5,dist:8,d:1.0,tilt:.5,ki:{id:'cabba'}})}return !!n.o.parent&&!n.gone}return true});return .51};

// How each move uses the stage (see S3.use): d = seconds until it lands, len = seconds Vegeta's body is taken,
// quick = small self effect that can overlap, big = never overlaps another big move.
const Q={k:'quick'};
const form=(fig,len=1.3)=>(K,me)=>me.fig!==fig?{k:'big',d:0,len}:Q;
Object.assign(S3.meta,{battle_scars:Q,pride:Q,armor:Q,gravity:Q,scouter:{d:0,len:1.2},
 final_shine:{k:'big',d:1.3,len:2.2},trunks:{d:.765,len:.4},ki_barrage:{d:.32,len:1.2},spirit_fission:{d:.25,len:1.4},galick:{d:1.25,len:2.1},big_bang:{d:.95,len:1.5},
 final_flash:{k:'big',d:1.5,len:2.4},bulma:{d:0,len:.6},final_explosion:{k:'big',d:1.65,len:2.6},pride_break:{d:.6,len:1.3},nappa:{d:.95,len:.3},cabba:{d:.51,len:.3},
 majin:(K,me)=>me.fig!=='vegeta_majin'?{k:'big',d:1.2,len:1.9}:{d:.25,len:.9},
 ssb_evo:form('vegeta_blue'),super_vegeta:form('vegeta_super'),ultra_ego:(K,me)=>me.fig!=='vegeta_ego'?{k:'big',d:1.2,len:1.6}:{d:1.2,len:1.4}});
// win pose: Vegeta folds his arms across his chest and lifts his chin, the proud prince's stance
S3.wins=S3.wins||{};
S3.wins.vegeta=(K,me)=>{K.pose(me,{aR:-.6,aRz:-.4,aRf:-1.65,aL:-.5,aLz:.4,aLf:-1.75,look:.25,lean:-.06})};
})();
