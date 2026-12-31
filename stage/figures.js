// Stage figures and grounds for the pixel diorama fights. Every figure faces +z; feet at y=0; sizes in metres.
// Colours and outfits checked against the anime (JJK S1/S2 school uniforms, Namek-arc Frieza). Built from simple blocks,
// as in the reference post, but each character keeps their signature details.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3)return;const F=S3.figs,G=S3.grounds;
const SKIN=0xf1d1b4,NAVY=0x1e2236;
// shared humanoid frame: legs, body, arms with hands, head group. o: sizes/colours. Returns {g,b}.
function human(K,o){const g=K.group(),b={};const hip=o.hip,legC=o.leg,shoe=o.shoe;
 b.lL=K.limb(o.lw,hip-.04,o.ld,legC,-o.lx,hip);b.lR=K.limb(o.lw,hip-.04,o.ld,legC,o.lx,hip);
 for(const l of [b.lL,b.lR])l.add(K.box(o.lw+.02,.08,o.ld+.08,shoe,0,-(hip-.04),.04));
 b.body=K.group();b.body.position.y=hip;g.add(b.lL,b.lR,b.body);
 b.aL=K.limb(o.aw,o.al,o.aw+.02,o.arm,-o.sx,o.sy);b.aR=K.limb(o.aw,o.al,o.aw+.02,o.arm,o.sx,o.sy);b.aL.userData.len=b.aR.userData.len=o.al+.08;
 for(const a of [b.aL,b.aR])a.add(K.box(o.aw-.02,.12,o.aw,o.hand||SKIN,0,-o.al-.05,0));b.body.add(b.aL,b.aR);
 b.head=K.group();b.head.position.y=o.neck;b.body.add(b.head);g.userData.b=b;return {g,b}}
// ---------- Satoru Gojo: tall, black high-collar Jujutsu High uniform, white spiky hair, black blindfold ----------
F.gojo={height:1.9,build:K=>{const {g,b}=human(K,{hip:.9,leg:NAVY,shoe:0x0c0c10,lw:.17,ld:.2,lx:.12,arm:NAVY,aw:.14,al:.6,sx:.33,sy:.68,neck:.95});
 b.body.add(K.box(.5,.74,.3,NAVY,0,.37,0),K.box(.38,.16,.33,NAVY,0,.8,0),K.box(.05,.5,.02,0x343a58,0,.4,.16),K.box(.16,.12,.16,SKIN,0,.93,0));
 b.head.add(K.box(.32,.34,.31,SKIN,0,.17,0),K.box(.36,.12,.36,0xeef3fa,0,.37,-.01));
 b.blind=K.box(.345,.1,.335,0x0b0b0e,0,.2,0);b.head.add(b.blind);
 b.eyes=K.group(K.box(.07,.04,.02,0x38b6ff,-.075,.2,.16),K.box(.07,.04,.02,0x38b6ff,.075,.2,.16));b.eyes.visible=false;b.head.add(b.eyes);
 b.shades=K.group(K.box(.11,.08,.02,0x101014,-.075,.2,.165),K.box(.11,.08,.02,0x101014,.075,.2,.165),K.box(.06,.02,.02,0x101014,0,.21,.165));b.shades.visible=false;b.head.add(b.shades);
 // arms with elbows (aLf/aRf): navy sleeves to the wrist, bare hands; two raised fingers on the right hand for his hand
 // signs (pointing for Blue/Red, index and middle crossed for Domain Expansion), hidden until a move shows them
 for(const [a,k] of [[b.aL,'aLf'],[b.aR,'aRf']]){a.clear();a.add(K.box(.14,.32,.16,NAVY,0,-.15,0));const fo=K.group();fo.position.y=-.3;fo.add(K.box(.135,.3,.155,NAVY,0,-.15,0),K.box(.15,.05,.17,0x343a58,0,-.29,0),K.box(.12,.13,.14,SKIN,0,-.37,0));fo.userData.len=.42;a.add(fo);b[k]=fo}
 b.fR=K.group(K.box(.045,.16,.05,SKIN,-.025,-.5,.02),K.box(.045,.16,.05,SKIN,.025,-.5,.02));b.fR.visible=false;b.aRf.add(b.fR);
 for(let i=0;i<11;i++){const a=i/11*Math.PI*2;const c=K.cone(.1,.36,0xf4f7fc,Math.cos(a)*.15,.5,Math.sin(a)*.15-.02);c.rotation.set(Math.sin(a)*.75,0,-Math.cos(a)*.75);b.head.add(c)}
 return g}};
// ---------- Frieza, first form (Namek arc): short, battle armor (pale chest plate, big brass-yellow pauldrons with purple
// trim), black briefs, purple dome on the head with two black horns, purple forearm/shin plates, tail ----------
function tail(K,b,W,n=7,w=.12,step=.16){b.tail=[];let par=b.body;for(let i=0;i<n;i++){const s=K.group();s.position.set(0,i?0:.05,i?-step:-.13);s.add(K.box(w-i*.011,w-i*.011,step+.02,W,0,0,-step/2));par.add(s);b.tail.push(s);par=s}}
function tailIdle(f,t){if(f.b.tail)f.b.tail.forEach((s,i)=>{s.rotation.x=(i?.28:.5)+Math.sin(t*2.2-i*.6)*.08;s.rotation.y=Math.sin(t*1.6-i*.5)*.15})}
F.frieza1={height:1.55,idle:tailIdle,build:K=>{const W=0xf4f1f6,P=0x7a3c9e,BR=0xb8963e,BRD=0x8f7030,AR=0xe9e4ee,BK=0x1a1420,LIP=0x3a1a4a;
 // first form (Namek): white skin, purple dome on the head, black horns, red eyes, dark lips; Frieza Force armor with
 // a white chest plate and tan shoulder pads, black shorts; purple biogems on shoulders, forearms and shins; tail.
 // Parts never share a face plane (coplanar faces flicker at this pixel size).
 const {g,b}=human(K,{hip:.62,leg:W,shoe:W,lw:.14,ld:.16,lx:.1,arm:W,aw:.11,al:.42,sx:.3,sy:.5,neck:.66,hand:W});
 for(const l of [b.lL,b.lR])l.add(K.box(.165,.2,.185,P,0,-.4,.005),K.box(.05,.05,.06,W,-.035,-.6,.13),K.box(.05,.05,.06,W,.035,-.6,.13));
 b.body.add(K.box(.36,.16,.25,BK,0,.07,0),K.box(.32,.2,.22,W,0,.22,0),K.box(.4,.3,.29,AR,0,.42,0),K.box(.42,.05,.31,P,0,.27,0),K.box(.3,.02,.012,0xcfc8d8,0,.47,.151),K.box(.12,.1,.12,W,0,.61,0));
 for(const sd of [-1,1])b.body.add(K.box(.22,.1,.3,BR,sd*.29,.6,0),K.box(.05,.15,.31,BRD,sd*.405,.6,0),K.box(.18,.035,.24,P,sd*.29,.535,0));
 for(const a of [b.aL,b.aR])a.add(K.box(.13,.16,.14,P,0,-.3,0));
 b.head.add(K.box(.27,.28,.26,W,0,.14,0),K.box(.29,.1,.28,P,0,.31,-.01),K.box(.22,.05,.22,P,0,.385,-.01),K.box(.25,.15,.05,P,0,.2,-.15),
  K.box(.055,.04,.02,0xd0102a,-.065,.17,.136),K.box(.055,.04,.02,0xd0102a,.065,.17,.136),K.box(.02,.025,.01,0x200810,-.06,.17,.147),K.box(.02,.025,.01,0x200810,.07,.17,.147),
  K.box(.08,.025,.02,LIP,0,.065,.136),K.box(.07,.015,.012,0xd8d2e0,-.065,.2,.137),K.box(.07,.015,.012,0xd8d2e0,.065,.2,.137));
 for(const sd of [-1,1]){const h1=K.cone(.05,.2,BK,sd*.18,.27,-.02);h1.rotation.z=-sd*1.15;const h2=K.cone(.04,.2,BK,sd*.27,.38,-.02);h2.rotation.z=-sd*.25;b.head.add(h1,h2)}
 tail(K,b,W,7,.11,.15);return g}};
// ---------- Frieza, final form: sleek white body, purple dome head, purple gems on chest, shoulders, forearms and shins ----------
F.frieza={height:1.6,idle:tailIdle,build:K=>{const W=0xf4f1f6,P=0x7a3c9e;
 const {g,b}=human(K,{hip:.78,leg:W,shoe:W,lw:.15,ld:.17,lx:.11,arm:W,aw:.12,al:.48,sx:.29,sy:.55,neck:.78,hand:W});
 for(const l of [b.lL,b.lR])l.add(K.box(.17,.26,.19,P,0,-.5,0));
 b.body.add(K.box(.42,.6,.27,W,0,.3,0),K.box(.18,.12,.04,P,0,.44,.14),K.box(.15,.13,.18,P,-.27,.56,0),K.box(.15,.13,.18,P,.27,.56,0));
 for(const a of [b.aL,b.aR])a.add(K.box(.14,.2,.15,P,0,-.38,0));
 b.head.add(K.box(.3,.32,.29,W,0,.16,0),K.box(.32,.12,.31,P,0,.37,-.01),K.box(.26,.05,.25,P,0,.455,-.01),K.box(.05,.04,.02,0xd0102a,-.07,.2,.15),K.box(.05,.04,.02,0xd0102a,.07,.2,.15),K.box(.08,.02,.02,0x4a2a5a,0,.08,.15));
 tail(K,b,W,7,.13,.17);return g}};
// ---------- Gojo's students and shikigami (they run in for their own cards) ----------
// Yuji Itadori (Jujutsu Kaisen): pink hair spiked up short with a dark brown undercut at the sides and back, brown
// eyes with the small marks beneath them; his custom Jujutsu High uniform: a navy jacket with a high collar, gold
// spiral buttons, the red hood of his hoodie turned out over the collar and hanging behind; navy trousers, red-and-
// white sneakers
F.yuji={height:1.73,build:K=>{const RD=0xc0303a,RD2=0x9a222c,PK=0xe79a9a,PK2=0xd07e80,UC=0x4a2a24,GD=0xd8b048;const {g,b}=human(K,{hip:.84,leg:NAVY,shoe:0xb83a3a,lw:.16,ld:.19,lx:.11,arm:NAVY,aw:.14,al:.56,sx:.31,sy:.62,neck:.86});
 b.body.add(K.box(.47,.68,.29,NAVY,0,.34,0),K.box(.05,.5,.02,0x343a58,0,.36,.15),K.box(.3,.1,.27,NAVY,0,.72,0));
 // gold spiral buttons down the front, the jacket's hem
 for(let i=0;i<4;i++)b.body.add(K.box(.05,.05,.02,GD,.04,.6-i*.13,.152));b.body.add(K.box(.48,.06,.3,0x16182a,0,.02,0));
 // the red hood: a roll round the collar and the hood hanging down his back
 b.body.add(K.box(.42,.14,.24,RD,0,.74,-.08),K.box(.32,.3,.07,RD,0,.64,-.19),K.box(.26,.06,.06,RD2,0,.5,-.21));
 // red cuffs of the hoodie at the wrists, white sneaker soles
 for(const a of [b.aL,b.aR])a.add(K.box(.15,.05,.16,RD,0,-.55,0));for(const l of [b.lL,b.lR])l.add(K.box(.2,.04,.29,0xf2f2f2,0,-.83,.04));
 // face: brown eyes, the marks under them, brows, nose, mouth
 b.head.add(K.box(.3,.32,.29,SKIN,0,.16,0),K.box(.03,.035,.02,0xe0a880,0,.12,.15),K.box(.07,.025,.02,0x8a3a2a,0,.07,.146));
 for(const x of [-.07,.07])b.head.add(K.box(.07,.045,.02,0xffffff,x,.18,.146),K.box(.034,.042,.022,0x6a3b20,x+(x<0?.012:-.012),.178,.149),K.box(.08,.025,.02,0x5a3030,x,.217,.146),K.box(.05,.02,.02,0x7a4a3a,x,.14,.147));
 // hair: dark undercut round the sides and back, pink spiky top
 b.head.add(K.box(.32,.14,.31,UC,0,.25,-.005),K.box(.32,.2,.06,UC,0,.2,-.14));
 b.hair=K.group(K.box(.33,.08,.32,PK,0,.34,0));for(let i=0;i<13;i++){const a=i/13*Math.PI*2,r=.08+(i%3)*.03;const c=K.cone(.065,.17,PK,Math.cos(a)*r,.4,Math.sin(a)*r);c.rotation.set(Math.sin(a)*.55,0,-Math.cos(a)*.55);b.hair.add(c)}
 for(let i=0;i<4;i++){const c=K.cone(.04,.12,PK,-.09+i*.06,.33,.14);c.rotation.x=1.1;b.hair.add(c)}b.head.add(b.hair);return g}};
function nbLoft(K,rows,c,N=16,pleat=0){
 const P=[],I=[];
 for(let i=0;i<rows.length;i++){
  const [y,rx,rz,cx=0,cz=0]=rows[i];
  for(let j=0;j<N;j++){const a=j/N*2*Math.PI,v=1+Math.cos(a*8+.3)*pleat*(1-i/(rows.length-1));P.push(cx+Math.cos(a)*rx*v,y,cz+Math.sin(a)*rz*v);
   if(i<rows.length-1){const k=i*N+j,l=i*N+(j+1)%N;I.push(k,k+N,l,l,k+N,l+N);}}
 }
 const G=new K.T.BufferGeometry();G.setAttribute('position',new K.T.Float32BufferAttribute(P,3));G.setIndex(I);G.computeVertexNormals();return new K.T.Mesh(G,K.M(c));
}
function nbOval(K,p,c,x,y,z,w,h,d){
 const o=new K.T.Mesh(new K.T.SphereGeometry(1,12,8),K.M(c));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);return o;
}
function nbBaked(K,g){
 // Broad baked shading preserves the uniform's seams without dancing pixels.
 const m=new K.T.MeshBasicMaterial({vertexColors:true});m.userData.own=true;
 const sun=K.V(-.34,.79,.49),n=K.V(),M=new K.T.Matrix3();g.updateMatrixWorld(true);
 g.traverse(o=>{
  if(!o.isMesh||!o.geometry.attributes.normal)return;
  const G=o.geometry,N=G.attributes.normal,C=[],col=o.material.color;
  M.getNormalMatrix(o.matrixWorld);
  for(let i=0;i<N.count;i++){n.fromBufferAttribute(N,i).applyNormalMatrix(M);const k=.83+.19*n.dot(sun);C.push(k*col.r,k*col.g,k*col.b);}
  G.setAttribute('color',new K.T.Float32BufferAttribute(C,3));o.material=m;
 });
}
F.nobara={height:1.63,build:K=>{
 const U=0x3a3b57,U2=0x41425e,U3=0x4a4965,H=0xb96c3f,B=0x9a5436,P=0xe5b391,ST=0x34303e,S=0x5f4140,G=0x9c8271;
 const {g,b}=human(K,{hip:.766,leg:ST,shoe:S,lw:.13,ld:.15,lx:.10,arm:U,aw:.115,al:.49,sx:.205,sy:.497,neck:.575});
 const skirt=nbLoft(K,[[-.321,.212,.168,0,.012],[-.306,.215,.169,0,.012],[-.253,.210,.164,0,.010],[-.182,.195,.151,0,.008],[-.106,.177,.131],[-.024,.154,.116],[.047,.149,.112],[.079,.145,.109]],U2,40,.063);
 g.add(skirt);skirt.userData.noDrape=true;skirt.position.y=.766;b.skirt=skirt;b.skirtRest=new Float32Array(skirt.geometry.attributes.position.array);b.body.add(
  nbLoft(K,[[.000,.151,.112],[.029,.153,.114],[.106,.145,.111],[.190,.147,.112],[.258,.156,.126],[.338,.166,.136],[.407,.177,.134],[.467,.175,.118],[.503,.139,.103],[.527,.088,.081],[.552,.063,.071]],U,32),
  nbLoft(K,[[.486,.091,.079],[.512,.088,.084],[.553,.081,.081],[.577,.077,.074],[.586,.069,.067]],U3,24),
  nbLoft(K,[[.521,.058,.061],[.612,.059,.055],[.620,.03,.03]],P,14));
 const placket=nbLoft(K,[[.181,.014,.005,.063,.111],[.235,.021,.006,.050,.116],[.321,.023,.006,.044,.131],[.404,.024,.006,.029,.131],[.458,.020,.006,.021,.120],[.503,.019,.008,.016,.091]],U3,12);
 b.body.add(placket);nbOval(K,b.body,G,.027,.432,.133,.022,.021,.012);nbOval(K,b.body,G,.046,.306,.138,.021,.020,.011);
 for(const q of [-1,1]){
  const seam=nbLoft(K,[[.012,.007,.004,q*.111,.080],[.103,.008,.005,q*.109,.080],[.182,.010,.005,q*.105,.081],[.252,.012,.006,q*.110,.085],[.315,.009,.005,q*.122,.083]],0x464762,10);b.body.add(seam);
 }
 const pouch=K.group(nbLoft(K,[[-.126,.009,.008],[-.113,.052,.035],[-.070,.054,.044],[-.014,.055,.045],[.026,.049,.041],[.033,.012,.009]],0x80624d,16),nbLoft(K,[[-.028,.052,.045],[.006,.056,.048],[.022,.052,.045]],0x947457,16));
 pouch.position.set(-.174,.09,.044);pouch.rotation.z=-.18;b.body.add(pouch);
 for(const l of [b.lL,b.lR]){
  l.clear();const stockings=nbLoft(K,[[-.671,.049,.052],[-.557,.054,.054],[-.459,.065,.067],[-.369,.062,.065,0,.01],[-.28,.062,.062],[-.229,.053,.049],[-.156,.038,.037],[.022,.029,.030]],ST);
  const boot=K.group(nbLoft(K,[[-.765,.006,.007,0,.057],[-.758,.058,.110,0,.060],[-.723,.063,.110,0,.057],[-.706,.061,.103,0,.049]],0x423641),
   nbLoft(K,[[-.724,.060,.103,0,.057],[-.677,.063,.112,0,.059],[-.644,.055,.085,0,.029],[-.623,.053,.052]],S));
  l.add(stockings,boot);l.userData={stockings,boot,rest:new Float32Array(stockings.geometry.attributes.position.array)};
 }
 for(const [a,key] of [[b.aR,'aRf'],[b.aL,'aLf']]){
  a.clear();a.add(nbLoft(K,[[-.273,.049,.050],[-.204,.052,.057],[-.107,.061,.064],[-.043,.065,.069],[.024,.054,.054],[.061,.009,.010]],U));
  const f=K.group(nbLoft(K,[[-.204,.041,.045],[-.185,.043,.046],[-.144,.046,.049],[-.091,.050,.051],[-.048,.049,.052],[-.004,.050,.052],[.023,.045,.046]],U,20),nbLoft(K,[[-.197,.043,.046],[-.168,.046,.049]],U3,18),
   nbLoft(K,[[-.25,.017,.022],[-.234,.039,.043],[-.200,.042,.043],[-.175,.041,.042]],P));
  if(key==='aRf'){const cuff=f.children.pop();f.remove(cuff);f.add(nbLoft(K,[[-.240,.024,.037],[-.215,.034,.052],[-.177,.037,.041]],P));}
  f.position.y=-.253;f.userData.len=.229;a.add(f);b[key]=f;
 }
 b.head.add(nbLoft(K,[[.017,.023,.033,0,.038],[.036,.058,.065,0,.032],[.065,.090,.086,0,.023],[.112,.115,.108,0,.014],[.161,.131,.125],[.208,.133,.131],[.257,.129,.125],[.298,.103,.095],[.322,.020,.025]],P,32));
 for(const q of [-1,1]){
  // A relaxed, warm almond shape: broad irises just under the upper lids, not pinpricks in white discs.
  const liner=nbOval(K,b.head,0x9a6b57,q*.053,.167,.120,.041,.022,.019);liner.rotation.z=q*.048;
  const ivory=nbOval(K,b.head,0xcfad97,q*.054,.164,.136,.031,.014,.009);ivory.rotation.z=q*.046;
  const iris=nbOval(K,b.head,0x77554a,q*.053,.165,.143,.020,.016,.007);iris.rotation.z=q*.043;
  const lid=nbOval(K,b.head,0xa77a62,q*.054,.179,.127,.037,.010,.016);lid.rotation.z=q*.047;
  const brow=nbOval(K,b.head,0xa07156,q*.052,.207,.117,.034,.009,.014);brow.rotation.z=q*.082;
  nbOval(K,b.head,0xdba589,q*.129,.117,.012,.023,.037,.028);
 }
 nbOval(K,b.head,0xd1a086,0,.116,.127,.022,.024,.025);
 nbOval(K,b.head,0xaf786b,.006,.079,.111,.033,.010,.012);
 const Pp=[],Ii=[],N=48,J=13;
 for(let j=0;j<=J;j++)for(let i=0;i<N;i++){
  const a=i/N*2*Math.PI,f=Math.max(0,Math.sin(a)),x=Math.cos(a),u=j/J;
  const edge=2.34-f*(.24+.50*Math.max(0,-x))+.20*f*Math.sin(a*3+.45),th=u*edge,r=Math.sin(th);
  const strand=.0045*Math.sin(a*11+u*2.7)*Math.sin(Math.PI*u);
  Pp.push((.165+strand)*x*r-.005*u,.222+.140*Math.cos(th),-.008+(.156+strand)*Math.sin(a)*r);
  if(j<J){const p=j*N+i,q=j*N+(i+1)%N;Ii.push(p,q,p+N,q,q+N,p+N);}
 }
 const hairGeo=new K.T.BufferGeometry();hairGeo.setAttribute('position',new K.T.Float32BufferAttribute(Pp,3));hairGeo.setIndex(Ii);hairGeo.computeVertexNormals();
 b.hair=K.group(new K.T.Mesh(hairGeo,K.M(H)));
 // Side-swept crest and the longer cheek lock share the cap's shape.
 const fringe=nbLoft(K,[[.139,.004,.013,.109,.097],[.169,.026,.024,.103,.110],[.210,.038,.032,.084,.115],[.251,.068,.041,.049,.112],[.291,.081,.046,.009,.106],[.327,.051,.032,-.026,.085]],0xbf7547,20);
 const cheek=nbLoft(K,[[.087,.018,.024,.127,.042],[.124,.027,.034,.133,.047],[.168,.032,.038,.141,.050],[.229,.027,.039,.145,.046],[.274,.018,.027,.124,.051]],0xb0653e,18);
 b.hair.add(fringe,cheek);b.head.add(b.hair);

 // Licensed profile: near-black handle, steel striking block, swept split claw, pink heart.
 const hammer=K.group(nbLoft(K,[[-.066,.006,.006],[-.059,.024,.025],[-.047,.027,.026],[-.011,.027,.025],[.061,.024,.023],[.116,.022,.022],[.189,.020,.020],[.212,.017,.018]],0x25262c,16));
 function slab(points,width,col){
  const shape=new K.T.Shape();points.forEach(([z,y],i)=>{if(i)shape.lineTo(-z,y);else shape.moveTo(-z,y);});shape.closePath();
  const geo=new K.T.ExtrudeGeometry(shape,{depth:width,steps:1,bevelEnabled:true,bevelSegments:1,bevelSize:.004,bevelThickness:.004});
  geo.translate(0,0,-width/2);geo.rotateY(Math.PI/2);
  const m=new K.T.Mesh(geo,K.M(col));hammer.add(m);return m;
 }
 slab([[-.052,.180],[.024,.181],[.064,.173],[.096,.174],[.106,.184],[.106,.242],[.095,.252],[.065,.252],[.034,.243],[-.055,.245]],.071,0xb9c5d0);
 slab([[.083,.181],[.106,.184],[.106,.242],[.085,.246]],.081,0xcdd7df);
 for(const side of [-1,1]){
  const claw=slab([[-.043,.185],[-.069,.189],[-.091,.183],[-.113,.171],[-.133,.157],[-.143,.158],[-.138,.171],[-.108,.201],[-.077,.224],[-.047,.242]],.024,0xafbccb);
  claw.position.x=side*.023;
  const h=new K.T.Shape();h.moveTo(0,-.018);h.bezierCurveTo(-.008,-.012,-.026,.001,-.022,.011);h.bezierCurveTo(-.019,.020,-.008,.021,0,.010);
  h.bezierCurveTo(.008,.021,.019,.020,.022,.011);h.bezierCurveTo(.026,.001,.008,-.012,0,-.018);
  const geo=new K.T.ShapeGeometry(h,8);geo.rotateY(side*Math.PI/2);
  const crest=new K.T.Mesh(geo,K.M(0xcf5485));crest.position.set(side*.040,.214,.022);hammer.add(crest);
 }
 const grip=K.group();grip.position.set(0,-.249,.075);
 const fist=K.group();
 nbOval(K,fist,P,0,.002,-.017,.036,.043,.035);
 const digits=nbOval(K,fist,0xe9bb9d,.016,.008,.016,.023,.036,.027);digits.rotation.z=.15;
 const thumb=nbOval(K,fist,0xe6b99b,-.028,.017,.006,.021,.028,.023);thumb.rotation.z=.37;
 grip.add(hammer,fist);b.aRf.add(grip);b.hammer=hammer;b.hammerGrip=grip;
 nbBaked(K,g);return g;
}};

// Panda: round shoulders, tapered paws and continuous color blocks. Both cores share the summon joints.
F.panda={height:2,build:K=>{
 const T=K.T,W=0xddd9cc,B=0x2a2d37,N=0x20242d,P=0xb48aaf;
 const {g,b}=human(K,{hip:.72,leg:B,shoe:B,lw:.26,ld:.28,lx:.194,arm:B,aw:.24,al:.67,sx:.438,sy:.75,neck:.92,hand:B});
 b.noShoulder=true;b.noNeck=true;
 const normal=[],strong=[];
 // Broad, baked fur light on the normal core: smooth across a half-pixel move, with no moving specular flecks.
 const matte=new Map(),key=new T.Vector3(-.42,.73,.55).normalize();
 function calmFur(mesh){
  const old=mesh.material,base=Array.isArray(old)?old:[old],geo=mesh.geometry.clone(),norm=geo.attributes.normal;
  const rgb=[];for(let i=0;i<norm.count;i++){const n=Math.max(-1,Math.min(1,norm.getX(i)*key.x+norm.getY(i)*key.y+norm.getZ(i)*key.z));const q=.85+.15*n;rgb.push(q,q,q)}
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));mesh.geometry=geo;
  const mats=base.map(m=>{const h=m.color.getHex();if(!matte.has(h))matte.set(h,new T.MeshBasicMaterial({color:h,vertexColors:true}));return matte.get(h)});
  mesh.material=Array.isArray(old)?mats:mats[0];
 }
 const add=(parent,list,...meshes)=>{if(list===normal)for(const m of meshes)calmFur(m);const group=K.group(...meshes);parent.add(group);list.push(group)};
 const o=(r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=K.ball(r,c,x,y,z,1);m.scale.set(sx,sy,sz);return m};
 const curve=(profile,zs,colors,split)=>{
  const n=16,p=[],ix=[],geo=new T.BufferGeometry();
  for(const [r,y] of profile)for(let i=0;i<n;i++){const a=i*2*Math.PI/n;p.push(Math.sin(a)*r,y,Math.cos(a)*r*zs)}
  for(let k=0;k<profile.length-1;k++){const from=ix.length;for(let i=0;i<n;i++){const a=k*n+i,d=k*n+(i+1)%n,b=a+n,c=d+n;ix.push(a,d,b,d,c,b)}if(colors.length>1)geo.addGroup(from,ix.length-from,k<split?0:1)}
  geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();
  const m=new T.Mesh(geo,colors.length>1?colors.map(c=>K.M(c)):K.M(colors[0]));m.castShadow=m.receiveShadow=true;return m;
 };
 add(b.body,normal,curve([[0,-.20],[.27,-.18],[.403,-.075],[.455,.08],[.465,.27],[.441,.46],[.417,.55],[.394,.70],[.350,.81],[.237,.895],[0,.90]],.73,[W,B],6),
  o(.235,W,0,.838,.018,.96,.75,.96));
 add(b.body,strong,curve([[0,-.17],[.274,-.15],[.361,-.08],[.392,.08],[.433,.255],[.485,.415],[.549,.57],[.551,.71],[.456,.85],[.284,.94],[0,.956]],.76,[W,B],5),
  o(.295,W,0,.872,.026,.94,.74,.82));
 add(b.head,normal,o(.27,W,0,.155,0,1.02,1,.86),o(.147,W,0,.096,.159,1.18,.72,.76),o(.064,N,0,.142,.248,1.15,.59,.58));
 add(b.head,strong,o(.283,W,0,.169,0,1.01,1.02,.86),o(.163,W,0,.079,.155,1.05,1.02,.82),
  o(.115,N,0,.043,.220,1.08,.44,.55),o(.099,W,0,.046,.252,1.01,.25,.28),o(.065,N,0,.119,.277,1.15,.62,.50));
 for(const s of [-1,1]){
  const ear=o(.107,B,s*.214,.350,-.036,.88,1,.66);ear.rotation.z=-s*.21;
  const eye=o(.103,N,s*.115,.206,.191,.76,1.05,.47);eye.rotation.z=s*.37;
  const br=o(.095,N,s*.115,.207,.205,1.06,.55,.55);br.rotation.z=s*.32;
  const glow=o(.049,P,s*.116,.210,.254,1.08,.66,.38);glow.rotation.z=s*.32;
  add(b.head,normal,ear,eye);
  add(b.head,strong,o(.085,B,s*.221,.383,-.050,.82,1,.60),br,glow);
 }
 for(const [a,l,s,key] of [[b.aL,b.lL,-1,'L'],[b.aR,b.lR,1,'R']]){
  a.clear();l.clear();
  // The roots are the game's original joint names; a real elbow carries both forearm skins.
  const e=K.group();e.position.y=-.365;a.add(e);b['a'+key+'f']=e;
  add(a,normal,curve([[0,-.406],[.107,-.389],[.151,-.30],[.178,-.155],[.168,-.048],[.121,.058],[0,.097]],.93,[B]));
  add(a,strong,curve([[0,-.427],[.160,-.398],[.206,-.29],[.245,-.13],[.239,-.027],[.166,.101],[0,.129]],.99,[B]));
  add(e,normal,curve([[0,-.355],[.109,-.329],[.140,-.235],[.133,-.105],[.122,.033],[0,.061]],.99,[B]),o(.139,B,0,-.316,.025,1.02,.88,.87));
  add(e,strong,curve([[0,-.456],[.161,-.413],[.185,-.287],[.164,-.084],[.152,.036],[0,.071]],.96,[B]),
   o(.184,B,0,-.388,.025,1.04,.89,.92));
  const fist=K.group();fist.position.set(0,-.489,.031);e.add(fist);b['fist'+key]=fist;
  add(l,normal,curve([[0,-.711],[.113,-.685],[.121,-.522],[.145,-.28],[.166,-.08],[.115,.046],[0,.059]],.95,[B]),o(.158,B,s*.022,-.647,.076,1.06,.44,1.28));
  add(l,strong,curve([[0,-.711],[.129,-.687],[.141,-.54],[.166,-.29],[.199,-.066],[.13,.058],[0,.069]],.95,[B]),o(.181,B,s*.028,-.641,.077,1.03,.43,1.22));
 }
 b.setPandaCore=(on)=>{for(const o of normal)o.visible=!on;for(const o of strong)o.visible=on;
  b.aL.position.x=on?-.510:-.438;b.aR.position.x=on?.510:.438;
  b.head.position.y=on?.945:.92;g.userData.pandaCore=on?'gorilla':'panda'};
 b.setPandaCore(false);g.userData.pandaRig=true;return g;
}};
F.panda_gorilla={height:2.08,build:K=>{const g=F.panda.build(K);g.userData.b.setPandaCore(true);return g}};
// Toge Inumaki: pale silver hair, uniform with the tall zipped collar over his mouth.
function tgLoft(K,rows,col,N=20){
 const p=[],ix=[];
 for(let i=0;i<rows.length;i++){const [y,rx,rz,x=0,z=0]=rows[i];
 for(let j=0;j<N;j++){const a=2*Math.PI*j/N;p.push(x+rx*Math.cos(a),y,z+rz*Math.sin(a));if(i<rows.length-1){const a=i*N+j,d=i*N+(j+1)%N;ix.push(a,a+N,d,d,a+N,d+N);}}}
 const g=new K.T.BufferGeometry();g.setAttribute('position',new K.T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return new K.T.Mesh(g,K.M(col));
}
F.inumaki={height:1.65,build:K=>{
 const ind=0x41415a,shade=0x3a3c50,cuff=0x414358,skin=0xd0ac97,hair=0xbab7c5,shoe=0x3c3a4c;
 const {g,b}=human(K,{hip:.79,leg:shade,shoe,lw:.14,ld:.16,lx:.098,arm:ind,aw:.12,al:.5,sx:.209,sy:.48,neck:.56});
 const jacket=tgLoft(K,[[-.086,.001,.001],[-.064,.129,.093],[-.027,.153,.114],[.01,.146,.10],[.045,.152,.114],[.18,.149,.114],[.33,.163,.125],[.435,.179,.116],[.49,.145,.101],[.535,.071,.066]],ind,40);b.body.add(jacket,tgLoft(K,[[-.108,.001,.001],[-.082,.121,.077],[-.035,.143,.101],[.013,.146,.106],[.058,.122,.091],[.074,.001,.001]],shade,32));
 for(const l of [b.lL,b.lR]){l.clear();
 const sole=tgLoft(K,[[-.790,.001,.001,0,.051],[-.788,.059,.112,0,.054],[-.777,.062,.117,0,.054],[-.770,.062,.116,0,.054],[-.767,.001,.001,0,.05]],0x292939,26);const boot=K.group(sole);l.add(boot);l.userData.boot=boot;const trousers=tgLoft(K,[[-.683,.055,.062],[-.56,.058,.068],[-.405,.066,.073],[-.28,.073,.074],[-.085,.079,.082],[.042,.076,.078],[.106,.068,.071],[.124,.002,.002]],shade,28);l.add(trousers);l.userData.trousers=trousers;boot.add(
 tgLoft(K,[[-.789,.001,.001,0,.05],[-.788,.03,.065,0,.05],[-.78,.061,.116,0,.054],[-.757,.063,.118,0,.057],[-.715,.061,.108,0,.047],[-.669,.053,.060]],shoe));}
 for(const [a,k] of [[b.aR,'aRf'],[b.aL,'aLf']]){a.clear();
 a.add(tgLoft(K,[[-.247,.046,.049],[-.175,.050,.052],[-.075,.061,.058],[.006,.058,.052],[.039,.021,.03],[.047,.001,.001]],ind));
 const e=K.group(tgLoft(K,[[-.186,.043,.045],[-.154,.047,.046],[-.045,.051,.054],[.017,.041,.043]],cuff),
 tgLoft(K,[[-.244,.001,.001],[-.240,.019,.026],[-.224,.037,.036],[-.180,.036,.038],[-.169,.030,.035]],skin));e.add(tgLoft(K,[[-.180,.043,.045],[-.175,.046,.047],[-.157,.048,.048],[-.153,.046,.047]],0x50516a,24));e.position.y=-.228;e.userData.len=.220;a.add(e);b[k]=e;}
 const face=tgLoft(K,[[.018,.039,.046,0,.025],[.051,.080,.073,0,.021],[.104,.116,.106],[.161,.127,.12],[.235,.129,.121],[.307,.094,.093],[.334,.023,.033]],skin,48);b.head.add(tgLoft(K,[[-.121,.031,.032,0,-.018],[-.086,.062,.066,0,-.016],[-.020,.060,.062,0,-.013],[.034,.064,.063,0,-.010],[.065,.051,.044,0,-.006]],skin,28),face);
 // Flush facial inlays follow the face's curved front, not box sockets.
 const surface=(x,y,d=.003)=>{const rings=[[.018,.039,.046,.025],[.051,.080,.073,.021],[.104,.116,.106,0],[.161,.127,.120,0],[.235,.129,.121,0]];const j=Math.max(1,rings.findIndex(r=>r[0]>=y)),a=rings[j-1],b=rings[j],t=(y-a[0])/(b[0]-a[0]),mix=i=>a[i]+(b[i]-a[i])*t,rx=mix(1),rz=mix(2);return mix(3)+rz*Math.sqrt(Math.max(.035,1-(x/rx)**2))+d;};
 const decal=(parent,c,pts,d=.003)=>{const shape=pts.map(([x,y])=>new K.T.Vector2(x,y)),flat=K.T.ShapeUtils.triangulateShape(shape,[]),geom=new K.T.BufferGeometry(),p=[],N=4;
  for(const [ia,ib,ic] of flat){const A=pts[ia],B=pts[ib],C=pts[ic],push=(i,j)=>{const x=A[0]+(B[0]-A[0])*i/N+(C[0]-A[0])*j/N,y=A[1]+(B[1]-A[1])*i/N+(C[1]-A[1])*j/N;p.push(x,y,surface(x,y,d));};for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){push(i,j);push(i+1,j);push(i,j+1);if(i+j+1<N){push(i+1,j);push(i+1,j+1);push(i,j+1);}}}
  geom.setAttribute('position',new K.T.Float32BufferAttribute(p,3));geom.computeVertexNormals();const ink=K.BM(c);ink.side=K.T.DoubleSide;const o=new K.T.Mesh(geom,ink);parent.add(o);return o;};
 const eyes=K.group();b.head.add(eyes);
 for(const s of [-1,1]){
  const mirror=ps=>ps.map(([x,y])=>[s*x,y]);
  decal(eyes,0x624f60,mirror([[.024,.188],[.047,.199],[.078,.199],[.101,.192],[.085,.179],[.055,.176]]),.004);
  decal(eyes,0xbeb3be,mirror([[.030,.187],[.048,.194],[.075,.195],[.091,.190],[.079,.183],[.054,.181]]),.006);
  decal(eyes,0x9c88ad,mirror([[.050,.194],[.072,.195],[.077,.192],[.072,.182],[.059,.180],[.049,.184]]),.008);
  decal(eyes,0x51435d,mirror([[.058,.194],[.066,.194],[.069,.189],[.065,.182],[.058,.184],[.056,.189]]),.010);
  decal(eyes,0x8c778b,mirror([[.027,.213],[.046,.219],[.077,.223],[.095,.218],[.074,.218],[.050,.214]]),.005);
 }
 decal(b.head,0xb8897b,[[-.009,.173],[.012,.154],[.008,.139],[-.012,.138],[-.019,.147]],.0031);
 decal(b.head,0xddb5a2,[[-.006,.174],[.007,.154],[.001,.143],[-.012,.143]],.004);

 const cap=tgLoft(K,[[.163,.129,.100,0,-.025],[.230,.142,.130,0,-.009],[.285,.149,.137,0,-.010],[.329,.127,.114,0,-.012],[.376,.060,.061,-.017,-.018],[.388,.006,.008,-.022,-.01]],hair,24);
 // Carve the frontal hairline directly into the same cap mesh.
 const cp=cap.geometry.attributes.position;for(let j=0;j<24;j++){const z=cp.getZ(j);if(z>.015){const x=cp.getX(j);cp.setY(j,.239+.054*Math.sin(x*30+.79)+.017*Math.sin(x*82));}}cap.geometry.computeVertexNormals();b.head.add(cap);
 const collar=tgLoft(K,[[.463,.112,.099],[.497,.129,.116],[.553,.137,.127],[.641,.138,.132]],shade,24);b.body.add(collar);b.collar=collar;
 const zip=K.box(.035,.052,.023,0x656176,.018,.619,.128);zip.visible=false;b.body.add(zip);b.zip=zip;
 const seal=K.group();
 const mouth=decal(seal,0x704652,[[-.034,.087],[-.018,.094],[.004,.095],[.033,.089],[.022,.073],[.003,.069],[-.019,.073]],.012);mouth.position.z=.003;
 for(const s of [-1,1]){
  const loop=K.group();const paths=[...Array(17)].map((_,i)=>{const a=i/16*Math.PI*2,x=s*(.068+.014*Math.cos(a)),y=.099+.012*Math.sin(a);return K.V(x,y,surface(x,y,.018));});
  const m=new K.T.Mesh(new K.T.TubeGeometry(new K.T.CatmullRomCurve3(paths),16,.0036,5,false),K.BM(0x594265));loop.add(m);
  decal(loop,0x594265,[[s*.072,.09],[s*.076,.09],[s*.070,.069],[s*.062,.064],[s*.065,.079]],.018);seal.add(loop);
 }
 decal(seal,0xa56d83,[[-.009,.077],[.011,.077],[.009,.072],[-.005,.072]],.018);
 seal.visible=false;b.head.add(seal);b.seal=seal;
 const m=new K.T.MeshBasicMaterial({vertexColors:true});m.userData.own=true;g.traverse(o=>{if(!o.isMesh||!o.material.isMeshToonMaterial||!o.geometry.attributes.normal)return;
 const n=o.geometry.attributes.normal,c=o.material.color,P=[];for(let i=0;i<n.count;i++){const k=.93+.07*(-.38*n.getX(i)+.8*n.getY(i)+.46*n.getZ(i));let dye=1;if(o===face){const q=o.geometry.attributes.position,x=Math.abs(q.getX(i)),y=q.getY(i),z=q.getZ(i);if(z>.071)dye-=.13*Math.exp(-((x-.059)**2/.0016+(y-.178)**2/.00055));}
 else if(o===jacket||o===collar){const q=o.geometry.attributes.position,x=q.getX(i),y=q.getY(i),z=q.getZ(i);if(z>.078){dye*=1-.15*Math.exp(-((x-.021)**2/.00017)); if(o===jacket&&y<.045)dye*=.91;}if(o===collar&&y>.63)dye*=1.06;}
 else if(o===cap){const q=o.geometry.attributes.position,x=q.getX(i),y=q.getY(i),z=q.getZ(i);dye=1+.1*Math.cos(x*78+y*16)*Math.min(1,Math.max(0,(z+.075)*8));}P.push(c.r*k*dye,c.g*k*dye,c.b*k*dye);}o.geometry.setAttribute('color',new K.T.Float32BufferAttribute(P,3));o.material=m;});
 return g;
}};
// Megumi's Divine Dogs: two big wolf shikigami, one white, one black (four legs, long snout, pointed ears, bushy tail).
function dog(K,c,mark){const g=K.group(),b={};b.body=K.group();b.body.position.y=.72;g.add(b.body);
 b.body.add(K.box(.42,.42,1.05,c,0,0,0),K.box(.46,.46,.36,c,0,.06,.36));
 b.head=K.group();b.head.position.set(0,.3,.62);b.body.add(b.head);b.head.add(K.box(.34,.3,.32,c,0,0,0),K.box(.2,.16,.26,c,0,-.05,.26),K.box(.06,.04,.04,0x111111,0,-.02,.4),
  K.cone(.06,.18,c,-.11,.22,-.04),K.cone(.06,.18,c,.11,.22,-.04),K.box(.05,.03,.02,mark,-.08,.05,.165),K.box(.05,.03,.02,mark,.08,.05,.165));
 const legs=[];for(const [x,z] of [[-.15,.38],[.15,.38],[-.15,-.38],[.15,-.38]]){const l=K.limb(.12,.72,.13,c,x,0);l.position.z=z;b.body.add(l);legs.push(l)}b.legs=legs;
 const t=K.box(.1,.1,.5,c,0,.12,-.68);t.rotation.x=-.6;b.body.add(t);g.userData.b=b;return g}
F.dog_white={height:1.2,quad:true,build:K=>dog(K,0xeeeeee,0x2a2a2a)};
F.dog_black={height:1.2,quad:true,build:K=>dog(K,0x1b1b20,0xd8d8d8)};
// ---------- grounds ----------
// Planet Namek (Frieza's arena): green grass plateau over teal water, blue-crowned trees on thin trunks, rock mesas.
G.namek=K=>{const T=K.T,r=K.rnd;K.floor(.06);K.bg(0x8fbf8a);K.fog(0x8fbf8a,34,88);K.sun(0xfff1d6,.95,[8,6,5]);K.hemi(0xdff5e6,0x2d4a3c,.45);
 // the owner 12-12: the stages felt like small dioramas. Namek is now a wide grassy plateau that runs out past the frame, its
 // far coast dropping to the green sea, and the sea is full of the flat-topped rock pillars and islets the planet is known
 // for, fading into the haze. u = depth toward the camera ((x+z)/sqrt2), v = across the screen ((x-z)/sqrt2).
 const S2=Math.SQRT1_2,W=(u,v)=>[(u+v)*S2,(u-v)*S2],GR=0x5a9440,GR2=0x4f8536,CL=0x8b7a55,CL2=0x76683f,CL3=0x9a8a60,ROCKC=[0x9d8d6c,0x8a7b5c,0xa38e68];
 const sea=new T.Mesh(new T.PlaneGeometry(320,320),K.M(0x2c8a83));sea.rotation.x=-Math.PI/2;sea.position.y=-.9;sea.receiveShadow=true;K.world(sea);
 const slab=(u,v,du,dv,top,col,h)=>{const [x,z]=W(u,v);const m=K.box(dv,h,du,col,x,top-h/2,z);m.rotation.y=Math.PI/4;return K.world(m)};
 // the plateau: one big slab, its coast at u=-6.4 broken by bluffs and coves, strata bands down the cliff
 slab(9.3,0,31.4,90,.06,GR,1.2);slab(9.3,0,31.6,90.2,-.34,CL2,.12);slab(9.3,0,31.8,90.4,-.78,CL3,.08);slab(9.3,0,31.4,90,-.06,CL,.9);
 for(let i=0;i<22;i++){const v=-40+i*3.8+(r()-.5)*2,du=1+r()*2.4,dv=2+r()*3;slab(-6.4-du/2+.3,v,du,dv,.06,GR,1.2);slab(-6.4-du/2+.3,v,du+.04,dv+.04,-.4,CL,.8)}
 // grass colour patches, tufts and flowers, kept off where the fighters stand
 const free=(x,z,rad=2.6)=>Math.hypot(x,Math.abs(z)-2.5)>rad&&!(Math.abs(x)<1.4&&Math.abs(z)<4);
 {const c=[];for(let i=0;i<260;i++){const u=-6+r()*24,v=(r()-.5)*44,[x,z]=W(u,v);if(!free(x,z))continue;c.push([.4+r()*1.1,.02,.4+r()*1.1,[0x6aa64a,GR2,0x62a044,0x4a8032][i%4],x,.075,z])}K.scatter(c)}
 {const t=[];for(let i=0;i<420;i++){const u=-6+r()*22,v=(r()-.5)*40,[x,z]=W(u,v);if(!free(x,z,2.4))continue;t.push([x,z])}
  const m=new T.InstancedMesh(new T.ConeGeometry(.05,.18,4),K.M(0x3f7f34),t.length),o=new T.Object3D();t.forEach(([x,z],i)=>{o.position.set(x,.15,z);o.rotation.set((r()-.5)*.5,r()*3,(r()-.5)*.5);o.scale.setScalar(.7+r()*.9);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.receiveShadow=false;K.world(m)}
 // rolling ground: low grassy rises (faceted, flat-shaded) off the fight line
 for(let i=0;i<14;i++){const u=-5+r()*16,v=(r()-.5)*36,[x,z]=W(u,v);if(!free(x,z,4.2)||(u>-2&&Math.abs(v)<5))continue;const m=new T.Mesh(new T.DodecahedronGeometry(1.4+r()*1.6,1),K.M(r()<.5?0x5f9a44:0x55903c));m.scale.y=.22;m.position.set(x,.02,z);m.rotation.y=r()*3;m.receiveShadow=false;m.castShadow=true;K.world(m)}
 // Ajisa trees: pale trunk, clustered blue crowns; in groves on the plateau and on the pillars out at sea
 const ajisa=(x,y,z,h,big=1)=>{const t=K.group(K.cyl(.06*big,.1*big,h,0xcdbf98,0,h/2,0,5));for(let i=0;i<5;i++){const c=new T.Mesh(new T.DodecahedronGeometry((.42+r()*.25)*big,0),K.M(i%2?0x3a5fb8:0x4b72c8));c.scale.y=.55;c.position.set((r()-.5)*.8*big,h+(r()-.3)*.3*big,(r()-.5)*.8*big);c.castShadow=true;t.add(c)}t.position.set(x,y,z);return K.world(t)};
 const tallOK=(u,v)=>!(u>-2.2&&Math.abs(v)<5.2);
 for(const [x,z,h] of [[-4.7,-4.8,3.2],[-5.2,-1.6,2.5],[2.6,-7.4,2.6],[-1.6,-7.2,3.4]])ajisa(x,.06,z,h);
 for(let g=0;g<6;g++){const u0=-4.5+r()*10,v0=(g%2?1:-1)*(8+r()*12);for(let i=0;i<3+Math.floor(r()*3);i++){const u=u0+(r()-.5)*3,v=v0+(r()-.5)*4,[x,z]=W(u,v);if(!free(x,z,3.2)||!tallOK(u,v))continue;ajisa(x,.06,z,2+r()*1.8)}}
 // a Namekian village: white domes with round windows, gathered on the far side of the plateau
 const house=(x,z,rr,rot)=>{const h=K.group();const dome=new T.Mesh(new T.SphereGeometry(rr,14,8,0,Math.PI*2,0,Math.PI/2),K.M(0xf1ead2));dome.scale.y=.9;dome.castShadow=true;
  h.add(dome,K.cyl(rr*1.03,rr*1.05,.1,0xc9bf9a,0,.05,0,14),K.cyl(.07,.09,.16,0xd8cfae,0,rr*.9+.06,0,6));
  for(const a of [-.7,0,.7]){const w=new T.Mesh(new T.CylinderGeometry(rr*.17,rr*.17,.04,10),K.M(0x2f5a52));w.position.set(Math.sin(a)*rr*.86,rr*.42,Math.cos(a)*rr*.86);w.lookAt(Math.sin(a)*rr*3,rr*.42,Math.cos(a)*rr*3);w.rotateX(Math.PI/2);h.add(w)}
  const door=K.box(rr*.36,rr*.5,.06,0x3d6a5f,0,rr*.25,-rr*.99);h.add(door);h.position.set(x,.06,z);h.rotation.y=rot;K.world(h)};
 house(-3.15,-4.9,.62,2.2);house(-3.25,4.75,.52,.9);house(-2.2,-5.9,.38,2.6);
 for(const [u,v,rr] of [[-4.6,-9,.7],[-5.2,-11.4,.5],[-3.8,-12.6,.9],[-4.9,-14.8,.55],[-3.6,9.6,.6],[-4.8,11.6,.8],[-5.3,13.8,.45]]){const [x,z]=W(u,v);house(x,z,rr,r()*6)}
 // boulders and stones (faceted rock never takes the shadow: no speckle)
 for(let i=0;i<34;i++){const u=-6+r()*16,v=(r()-.5)*36,[x,z]=W(u,v);if(!free(x,z,2.8))continue;const sc=.12+r()*.3;const b=new T.Mesh(new T.DodecahedronGeometry(sc,0),K.M(ROCKC[i%3]));b.position.set(x,.06+sc*.5,z);b.rotation.set(r()*3,r()*3,r()*3);b.castShadow=true;b.receiveShadow=false;K.world(b)}
 // the sea: flat-topped rock pillars of every height with grass caps and a tree or two, little grassy islets, and ripples;
 // far ones fade into the green haze
 const pillar=(x,z,h,w,tree)=>{K.world(K.box(w,h,w,ROCKC[Math.floor(r()*3)],x,h/2-.9,z));K.world(K.box(w*.72,.4,w*.72,0x8f7b58,x,h-.7,z));K.world(K.box(w+.2,.18,w+.2,GR,x,h-.82,z));
  for(let k=1;k<4;k++)K.world(K.box(w+.04,.06,w+.04,CL2,x,h*k/4-.9,z));if(tree)ajisa(x,h-.73,z,1.2+r()*1.4,.8)};
 for(const [x,z,h,w] of [[-5.6,-8.2,4.1,.9],[6.4,-6.4,2.9,.8],[-8.2,-6.8,2.2,.7]])pillar(x,z,h,w,false);
 for(let i=0;i<46;i++){const u=-9-r()*42,v=(r()-.5)*(50+(-u)*.9),[x,z]=W(u,v);pillar(x,z,1.6+r()*7.5,.8+r()*2.6,r()<.55)}
 for(let i=0;i<16;i++){const u=-8.5-r()*30,v=(r()-.5)*56,[x,z]=W(u,v),w=1.2+r()*2.4,d=1+r()*2;K.world(K.box(w,.5,d,CL,x,-.75,z));K.world(K.box(w*.96,.1,d*.96,GR,x,-.47,z));if(r()<.6)ajisa(x,-.42,z,1.2+r()*1.2,.8)}
 {const rip=[];for(let i=0;i<90;i++){const u=-7-r()*40,v=(r()-.5)*60,[x,z]=W(u,v);rip.push([.5+r()*1.2,.01,.05,0x5cb2a8,x,-.885,z])}K.scatter(rip)}};
// Night market street (regular fights): stone plaza, three different stalls with striped awnings and their own goods,
// paper lanterns on posts, warm lantern light, moonlight.
G.market=K=>{const T=K.T,r=K.rnd;K.bg(0x15112a);K.fog(0x15112a,34,80);K.sun(0xbcc8ff,.7,[8,6,-5]);K.hemi(0x8c86c8,0x2a1a22,.55);
 // the owner 12-12 (stages felt like small dioramas): the night market is now a whole street that runs on past the frame:
 // paving flush with the plaza, stall rows down both sides (every stall its own trade and goods), two-storey shopfronts
 // with lit windows behind them, lantern strings across the street, shoppers in silhouette at the far stalls.
 const gr=new T.Mesh(new T.PlaneGeometry(160,160),K.M(0x4e4552));gr.rotation.x=-Math.PI/2;gr.position.y=-.004;gr.receiveShadow=true;K.world(gr);
 K.world(K.box(9,.02,90,0x5d5360,0,.0,-20));
 K.scatter(Array.from({length:260},(_,i)=>[.45+r()*.3,.03,.45+r()*.3,[0x6a5f6c,0x544a57,0x736878][i%3],(r()-.5)*8.6,.02,-60+r()*74]));
 K.scatter(Array.from({length:120},(_,i)=>{const sd=r()<.5?-1:1;return [.5+r()*.4,.03,.5+r()*.4,[0x463e4a,0x3e3642][i%2],sd*(5+r()*9),.01,-60+r()*70]}));
 const goodsOf={
  ramen:()=>[K.group(K.cyl(.13,.1,.12,0xd94a3a),K.cyl(.11,.11,.02,0xf0d28a,0,.06,0)),K.cyl(.12,.12,.3,0x8a6a4a),K.group(K.cyl(.13,.1,.12,0xe8e0d0),K.cyl(.11,.11,.02,0xc8803a,0,.06,0)),K.box(.2,.05,.2,0x3a2a22)],
  scroll:()=>{const sc=K.group(K.cyl(.05,.05,.34,0xe8dcb8));sc.rotation.z=Math.PI/2;return [sc,K.group(K.box(.22,.26,.05,0xf2efe6),K.box(.05,.03,.02,0xc0303a,-.05,.04,.03)),K.cyl(.09,.12,.24,0x5f7fa8),K.box(.24,.16,.04,0x7a4a2a)]},
  fruit:()=>[K.ball(.12,0x7fbf5a),K.ball(.1,0xd84a3a),K.ball(.09,0xe8c040),K.group(K.cyl(.08,.1,.16,0x2f5d3a),K.cyl(.03,.03,.06,0x2f5d3a,0,.11,0))],
  toys:()=>[K.box(.26,.02,.16,0xd9a441),K.box(.2,.2,.02,0x9b6bd1),K.cone(.1,.2,0xe25d4f),K.box(.18,.12,.18,0x4aa8ff)],
  takoyaki:()=>{const tray=K.group(K.box(.4,.05,.3,0x2a2a2a));for(let i=0;i<6;i++)tray.add(K.ball(.04,0xc8883a,-.12+(i%3)*.12,.05,i<3?-.06:.06));return [tray,K.cyl(.05,.05,.2,0x8a3a2a),K.box(.12,.14,.12,0xf0e0c0),K.cone(.07,.16,0xd8c8a0)]},
  gadgets:()=>[K.box(.18,.24,.12,0x8fd8ff),K.cyl(.1,.1,.06,0xd9a441),K.box(.24,.08,.16,0x9a3b2f),K.box(.1,.18,.1,0x5ac08a)],
  potions:()=>[K.cyl(.05,.07,.2,0x7a3aa8),K.cyl(.06,.06,.16,0x3aa87a),K.cyl(.04,.06,.24,0xc84a4a),K.ball(.08,0x4a6ac8)],
  blades:()=>{const rk=K.group(K.box(.5,.04,.04,0x4a2c1b));for(let i=0;i<4;i++)rk.add(K.box(.02,.22,.06,0xc8ccd4,-.18+i*.12,.12,0));return [rk,K.box(.22,.04,.1,0x9aa0aa),K.cyl(.04,.04,.3,0x5a3a22),K.box(.14,.14,.14,0x6a5a4a)]},
  dango:()=>{const st=()=>{const g=K.group(K.cyl(.01,.01,.3,0xd8c8a0));for(let i=0;i<3;i++)g.add(K.ball(.04,[0xf0a0b0,0xf4f0e8,0x8ac070][i],0,.04+i*.08,0));return g};return [st(),st(),K.box(.2,.06,.14,0x6a4a2a),K.cyl(.08,.1,.14,0xc8b088)]},
  fish:()=>{const f=c=>{const g=K.group(K.box(.22,.07,.05,c));g.add(K.cone(.04,.08,c,.14,0,0));return g};return [f(0xc8883a),f(0xb07a32),f(0xd8984a),K.box(.24,.05,.18,0x3a3a40)]}};
 const KINDS=Object.keys(goodsOf),AW=[[0xc23b3b,0xf1e4c8],[0x2f7d6d,0xf1e4c8],[0xd38b2a,0x3b2a5c],[0x3a5ab0,0xf0e8d8],[0x7a2a6a,0xf0d8a0],[0x2a6a3a,0xe8c060],[0xb05a2a,0x2a2a3a]];
 const stall=(x,z,ry,cols,goods)=>{const s=K.group(K.box(2.2,.9,.8,0x6b4128,0,.45,0));for(const px of [-1,1])for(const pz of [-.35,.35])s.add(K.box(.08,2,.08,0x4a2c1b,px,1,pz));
  for(let i=0;i<6;i++){const a=K.box(.37,.06,1.2,cols[i%2],-.92+i*.37,2.05,.15);a.rotation.x=-.25;s.add(a)}goods.forEach((m,i)=>{m.position.set(-.7+i*.47,.9+(m.userData.h||.1),0);s.add(m)});
  const l=new T.Mesh(new T.BoxGeometry(.22,.3,.22),K.BM(0xff9a4a));l.position.set(1.05,1.75,.55);s.add(l);s.position.set(x,0,z);s.rotation.y=ry;K.world(s)};
 // stall rows (never the same trade twice in a row, and each row in its own order)
 let k=0;for(let z=-27.2;z<=8;z+=3.2){if(z>-4.6&&z<4.2&&false)continue;const i=k++;stall(-5.6,z,Math.PI/2,AW[i%AW.length],goodsOf[KINDS[(i*3)%KINDS.length]]())}
 k=0;for(let z=-30;z<=0;z+=3.2){const i=k++;stall(5.4,z,-Math.PI/2,AW[(i+3)%AW.length],goodsOf[KINDS[(i*4+1)%KINDS.length]]())}
 // shopfronts behind the stalls: two storeys, timber posts, a lit window or two, cloth curtains over the doors, plain boards
 const shop=(x,z,w,h,ry,c)=>{const g=K.group(K.box(w,h,2.2,c,0,h/2,0),K.box(w+.2,.18,2.5,0x2a2028,0,h+.09,0),K.box(w+.3,.12,.6,0x3a2a30,0,h*.5,1.25));
  for(const px of [-w/2+.1,w/2-.1])g.add(K.box(.14,h,.14,0x3a2a22,px,h/2,1.12));
  for(let i=0;i<Math.max(1,Math.floor(w/1.4));i++){const wx=-w/2+.8+i*1.4;const lit=r()<.7;const win=new T.Mesh(new T.BoxGeometry(.6,.5,.04),lit?K.BM(r()<.5?0xffc070:0xffa860):K.M(0x2a2232));win.position.set(wx,h*.74,1.11);g.add(win)}
  const nc=[0x2a3a6a,0x6a2a2a,0x2a5a4a,0xe8e0d0][Math.floor(r()*4)];for(let i=0;i<3;i++)g.add(K.box(.3,.55,.02,nc,-.34+i*.34,h*.36,1.12));
  g.add(K.box(Math.min(1.6,w*.6),.32,.05,[0x8a5a2a,0x2a2a2a,0x6a2a2a][Math.floor(r()*3)],0,h*.54,1.16));g.position.set(x,0,z);g.rotation.y=ry;K.world(g)};
 const SC=[0x4a3e52,0x3e3446,0x524858,0x463a40];
 for(let z=-32;z<=10;z+=2.6+r()*.8)shop(-8.4,z,2.4+r()*.6,2.8+r()*1.3,Math.PI/2,SC[Math.floor(r()*4)]);
 for(let z=-36;z<=-9;z+=2.6+r()*.8)shop(8.2,z,2.4+r()*.6,2.8+r()*1.3,-Math.PI/2,SC[Math.floor(r()*4)]);
 // lantern posts down the street and lantern strings slung across it (kept clear of the fighters)
 const glow=c=>K.BM(c);
 for(let z=-30;z<=10;z+=4.8){for(const x of [-4.3,4.3]){if(x>0&&z>2)continue;K.world(K.box(.12,2.6,.12,0x3a2a22,x,1.3,z));const l=new T.Mesh(new T.BoxGeometry(.3,.4,.3),glow(0xffb35a));l.position.set(x,2.4,z);K.world(l)}
  if(z<-6||z>7){for(let i=0;i<9;i++){const t=i/8,x=-4.3+8.6*t,y=2.55-Math.sin(t*Math.PI)*.45;const l=new T.Mesh(new T.BoxGeometry(.16,.2,.16),glow([0xff7a5a,0xffd27a,0xff9a4a][i%3]));l.position.set(x,y-.14,z);K.world(l)}
   const cord=K.box(8.6,.015,.015,0x2a2026,0,2.4,z);K.world(cord)}}
 // shoppers in silhouette at the far stalls (dark figures, never on the fight line)
 const shopper=(x,z,h,ry)=>{const g=K.group(K.cyl(.16,.2,h*.5,0x1a1424,0,h*.25,0,6),K.cyl(.2,.14,h*.32,0x221a2e,0,h*.66,0,6),K.ball(h*.08,0x1a1424,0,h*.9,0));g.position.set(x,0,z);g.rotation.y=ry;K.world(g)};
 for(const [x,z] of [[-4.1,-9],[-3.6,-13.5],[3.9,-12],[-4.2,-18.6],[3.6,-17.4],[-1.4,-21],[1.8,-24],[-3.9,-25.8],[3.7,-8.6],[.6,-14.8]])shopper(x,z,1.5+r()*.35,r()*6);
 const pl=new T.PointLight(0xffa860,1.1,9,1.6);pl.position.set(-4.2,2.2,0);K.world(pl);const pl2=new T.PointLight(0xffa860,.9,8,1.6);pl2.position.set(4.2,2.4,-3);K.world(pl2);
 const pl3=new T.PointLight(0xffa860,.9,10,1.6);pl3.position.set(0,2.6,-12);K.world(pl3)};
// which figure a fighter uses: heroes by id, enemies by name
S3.human=human;S3.tail=tail;
Object.assign(S3.fighterFor,{gojo:'gojo','Frieza':'frieza1'});
S3.groundFor={'Frieza':'namek'};
})();
