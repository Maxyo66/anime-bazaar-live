// Edward Elric on the pixel stage (Fullmetal Alchemist: Brotherhood): his figure, the friends who come in for their
// cards (Alphonse, Riza Hawkeye, Alex Louis Armstrong, Roy Mustang, Ling Yao, Izumi Curtis, Winry Rockbell, May Chang
// with Xiao-Mei, Olivier Mira Armstrong) and one staged move per card. Every move is its own animation.
// Look (fma.fandom.com, Brotherhood): golden-blond hair in a braid with the bangs parted and one strand standing up,
// gold eyes, a red hooded coat with the black Flamel (a cross with a snake and crown) on the back, black jacket and
// trousers, wide brown belt holding the silver State Alchemist watch, white gloves, black boots with red soles; his
// right arm and left leg are steel automail. Alchemy: he claps his palms together (he is his own circle) and touches
// the ground; the reaction is blue lightning. Others need a drawn circle. No text, no full-screen flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.human||!S3.fx||!S3.tj||!S3.nar)return;const F=S3.figs,MV=S3.moves;
const {side,legs,spike,lerp,clamp01,ease}=S3.fx;
const {swing,trail,flameBody,stroke,embers,spray,spotBy,hold,bolt,enterRun,face,bye,spawn,fxBox}=S3.tj;const {shinobi,faceOn}=S3.nar;
const SKIN=0xf4cfa8,RED=0xc0201e,REDD=0x8a1414,BLK=0x1c1c24,GLOVE=0xf4f4f0,BLOND=0xf0c848,BLONDD=0xd8a830,GOLDEYE=0xd89a1a,
 STEEL=0x9aa4b0,STEELD=0x6a7480,BLUE=0x2a3a6a,BLUED=0x1e2a4e,ALC=0x6ab8ff,ALC2=0xd8f0ff,STONE=0x8a8478,STONED=0x6a665e,PSTONE=0xd8102a;

// ---------- Edward ----------
function hairOf(K,col,o={}){const h=K.group();h.add(K.box(.3,.1,.29,col,0,.31,-.01),K.box(.3,.2,.07,col,0,.2,-.135));
 for(const s of [-1,1])h.add(K.box(.06,.2,.24,col,s*.155,.2,-.01));return h}
function edLoft(K,c,rings){
 const T=K.T,p=[],idx=[],N=20;
 for(const [y,x,z,cx=0,cz=0,fold=0] of rings)for(let j=0;j<N;j++){const a=j/N*Math.PI*2,k=1+fold*Math.sin(a*5+.3);p.push(cx+x*Math.cos(a)*k,y,cz+z*Math.sin(a)*k);}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<N;j++){const a=i*N+j,b=i*N+(j+1)%N;idx.push(a,a+N,b,b,a+N,b+N);}
 for(let j=1;j<N-1;j++){const i=(rings.length-1)*N;idx.push(0,j,j+1,i,i+j+1,i+j);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();return new T.Mesh(geo,K.M(c));
}
function edSphere(K,c,sx,sy,sz,x,y,z){
 const m=new K.T.Mesh(new K.T.SphereGeometry(1,12,8),K.M(c));m.scale.set(sx,sy,sz);m.position.set(x,y,z);return m;
}
function edRibbon(K,c,P){
 const T=K.T,n=P.length,N=n/2,g=new T.BufferGeometry(),idx=[];g.setAttribute('position',new T.Float32BufferAttribute(P.flat(),3));
 for(let j=0;j<N-1;j++){const a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}
 g.setIndex(idx);g.computeVertexNormals();const material=new T.MeshBasicMaterial({color:c,side:T.DoubleSide});material.userData.own=true;return new T.Mesh(g,material);
}
function edBake(K,g){
 g.updateMatrixWorld(true);
 const m=new K.T.MeshBasicMaterial({vertexColors:true});m.userData.own=true;
 const n=K.V(),v=K.V(-.48,.70,.55),M=new K.T.Matrix3();
 g.traverse(o=>{if(!o.isMesh||o.material.side===K.T.DoubleSide)return;
  const G=o.geometry,N=G.attributes.normal,C=[],c=o.material.color;M.getNormalMatrix(o.matrixWorld);
  for(let i=0;i<N.count;i++){n.fromBufferAttribute(N,i).applyNormalMatrix(M);const k=.88+.17*n.dot(v);C.push(c.r*k,c.g*k,c.b*k);}
  G.setAttribute('color',new K.T.Float32BufferAttribute(C,3));o.material=m;
 });
}
function edBuild(K){
 const {g,b}=shinobi(K,{top:BLK,pants:BLK,sleeve:RED,cuff:RED,shoe:BLK,skin:GLOVE,hip:.7,legH:.66,neck:.600});
 const R=0xb83435,D=0x9a333b,B=0x302b34,L=0x403747,M=0x8790a1,ML=0x9ba4b5,H=0xe2ae47,HD=0xc28b3e;
 const form=(c,r)=>edLoft(K,c,r),ball=(c,x,y,z,a,d,f)=>edSphere(K,c,a,d,f,x,y,z);
 b.noNeck=true;g.userData.edModel=true;
 b.body.add(form(B,[[-.032,.125,.096],[.058,.160,.104],[.186,.154,.096],[.375,.173,.111],[.502,.19,.104],[.552,.128,.094],[.573,.084,.071]]),
  form(0x807277,[[.045,.162,.107],[.081,.166,.107],[.108,.16,.102]]),
  form(SKIN,[[.539,.060,.055],[.587,.059,.054],[.648,.059,.059]]),
  form(L,[[.478,.103,.074],[.553,.089,.074],[.591,.078,.071]]));
 const panels=(c,a)=>{const geo=new K.T.BufferGeometry();geo.setAttribute('position',new K.T.Float32BufferAttribute(a.flat(),3));const n=a.length/2,ii=[];for(let k=0;k<n-1;k++)ii.push(k,k+1,k+n,k+1,k+n+1,k+n);geo.setIndex(ii);geo.computeVertexNormals();const mat=new K.T.MeshBasicMaterial({color:c,side:K.T.DoubleSide}); mat.userData.own=true; return new K.T.Mesh(geo,mat);};
 b.body.add(panels(R,[[ -.17,.105,-.108],[-.088,.107,-.132],[0,.108,-.139],[.088,.107,-.132],[.17,.105,-.108],[-.223,.482,-.081],[-.126,.515,-.134],[0,.549,-.146],[.126,.515,-.134],[.223,.482,-.081]]),
  ball(D,0,.512,-.124,.151,.089,.066),ball(R,0,.55,-.092,.153,.063,.065));
 for(const s of [-1,1]){
  b.body.add(panels(R,[[s*.170,.064,-.112],[s*.179,.068,.005],[s*.151,.065,.114],[s*.081,.079,.125],[s*.222,.493,-.083],[s*.220,.511,.01],[s*.166,.537,.105],[s*.104,.526,.095]]),
   panels(D,[[s*.077,.079,.126],[s*.094,.065,.127],[s*.102,.526,.095],[s*.159,.533,.107]]));
  const fk=K.group();fk.position.set(s*.134,.083,-.007);
  fk.add(panels(R,[[s*.008,0,-.133],[s*.044,0,-.05],[s*.044,0,.012],[s*.015,0,.095],[s*.062,-.477,-.204],[s*.083,-.490,-.119],[s*.075,-.465,-.023],[s*.043,-.375,.101]]));
  b.body.add(fk);(b.flaps||(b.flaps=[])).push({g:fk,ax:'z',sg:s,len:.49});
  const trim=K.box(.014,.36,.012,0x91868a,s*.057,.272,.105);trim.rotation.z=-s*.035;b.body.add(trim);
 }
 const tail=K.group();tail.position.set(0,.108,-.135);
 tail.add(panels(D,[[-.171,0,.027],[-.088,0,.003],[0,0,-.008],[.088,0,.003],[.171,0,.027],[-.20,-.478,-.073],[-.105,-.534,-.12],[0,-.500,-.129],[.105,-.534,-.12],[.20,-.478,-.073]]));b.body.add(tail);b.flaps.push({g:tail,ax:'x',sg:1,len:.54});
 b.body.add(K.box(.035,.075,.021,0xb7a4a0,.106,.073,.122),K.box(.019,.168,.011,B,0,.327,-.154),K.box(.105,.027,.011,B,0,.36,-.154),K.box(.070,.031,.011,B,0,.442,-.155));
 for(let i=0;i<4;i++){const a=K.box(.058,.018,.011,B,Math.sin(i*1.6)*.035,.258+i*.037,-.151);a.rotation.z=Math.sin(i+1)*.38;b.body.add(a)}
 for(const side of ['L','R']){
  const mirror=side==='L'?-1:1,upper=b['a'+side],el=b['a'+side+'f'],leg=b['l'+side],shin=b['l'+side+'k'],foot=b['l'+side+'ft'];
  upper.clear();el.clear();leg.clear();shin.clear();foot.clear();
  upper.position.x=mirror*.216;upper.position.y=.49;
  upper.add(form(R,[[-.300,.049,.055],[-.254,.065,.067],[-.155,.074,.078],[-.065,.086,.079],[.020,.070,.068],[.039,.028,.031]]),ball(R,0,-.027,0,.076,.09,.076));
  el.add(form(side==='R'?M:R,[[-.275,.046,.05],[-.239,.055,.058],[-.179,.061,.069],[-.110,.067,.067],[-.062,.069,.068],[-.012,.052,.053],[.016,.044,.046]]));
  if(side==='R'){
   el.add(ball(ML,.001,-.126,.044,.054,.116,.033),ball(L,.054,-.060,0,.013,.032,.031),ball(L,-.054,-.060,0,.013,.032,.031));
   for(const x of [-.043,.043])el.add(K.box(.018,.105,.016,L,x,-.147,.054));
  }else el.add(form(D,[[-.272,.054,.057],[-.252,.059,.060],[-.224,.056,.057]]));
  el.add(form(side==='R'?ML:0xcbc1bd,[[-.374,.024,.030],[-.351,.045,.049],[-.309,.050,.047],[-.262,.037,.038]]),ball(side==='R'?M:0xc0b3ac,mirror*.037,-.327,.018,.020,.031,.021));
  upper.add(el);
  leg.add(form(B,[[-.356,.059,.070],[-.266,.069,.076],[-.143,.078,.079],[-.040,.084,.081],[.005,.071,.070]]));
  shin.add(form(side==='L'?0x58515a:B,[[-.333,.040,.054],[-.282,.052,.060],[-.172,.060,.062],[-.092,.066,.070],[-.031,.062,.068],[.035,.058,.067]]));
  if(side==='L')shin.add(ball(0x77717b,0,-.184,.029,.046,.107,.048));
  foot.add(form(L,[[-.038,.064,.111,0,.034],[-.019,.063,.112,0,.035],[.031,.060,.102,0,.031],[.072,.046,.060,0,.000]]),form(0x743b47,[[-.046,.058,.105,0,.034],[-.039,.064,.110,0,.034],[-.030,.064,.111,0,.034]]));
  shin.add(foot);leg.add(shin);
 }
 const h=b.head;
 h.add(form(0xe5b294,[[-.012,.043,.048,0,.013],[.022,.069,.067,0,.020],[.057,.096,.088,0,.013],[.112,.113,.102,0,.005],[.178,.117,.104],[.241,.112,.101],[.275,.079,.079],[.290,.04,.043]]),
 ball(H,0,.238,-.020,.122,.099,.109),ball(HD,0,.164,-.066,.112,.104,.063),
 ball(0xd79c80,0,.106,.107,.023,.026,.024),ball(0x805759,0,.058,.099,.032,.007,.012));
 for(const s of [-1,1]){
  h.add(ball(0xd6c1a7,s*.052,.15,.097,.036,.019,.018),ball(0xa16d32,s*.046,.150,.108,.017,.017,.013),ball(0x453440,s*.046,.150,.117,.008,.012,.006),
   ball(0xd69f87,s*.116,.102,-.009,.022,.036,.023));
  const brow=K.box(.062,.012,.013,0x967040,s*.054,.178,.111);brow.rotation.z=s*.19;h.add(brow);
  const lock=K.group();lock.position.set(s*.070,.260,.081);lock.rotation.z=s*.28;
  lock.add(form(s>0?H:0xd8a146,[[-.127,.011,.016,0,.009],[-.102,.028,.026,0,.002],[-.032,.039,.035],[.025,.033,.039]]));h.add(lock);
 }
 const curl=K.group();curl.position.set(-.014,.303,.014);curl.rotation.z=2.89;curl.rotation.x=-.37;curl.add(form(H,[[-.125,.003,.006,-.018],[-.102,.008,.011,-.012],[-.039,.016,.017],[.017,.018,.019]]));h.add(curl);
 b.edBraid=K.group();b.edBraid.position.set(0,.116,-.095);h.add(b.edBraid);
 for(let i=0;i<7;i++)b.edBraid.add(ball(i%2?HD:H,i%2?.011:-.011,-i*.043,-.012-i*.007,.035-i*.002,.036,.027-i*.001));
 b.edBraid.add(ball(B,0,-.277,-.056,.023,.013,.019),ball(HD,0,-.307,-.061,.019,.027,.018));
 edBake(K,g);return {g,b}
}
F.edward={height:1.55,build:K=>edBuild(K).g,idle:(f,t)=>{const b=f.b;if(b.edBraid){b.edBraid.rotation.x=.06*Math.sin(t*8)+.13*Math.min(.6,Math.abs(b.body.rotation.x));b.edBraid.rotation.z=-b.body.rotation.y*.20+.036*Math.sin(t*6);}}};
// ---------- friends ----------
function soldier(K,o){const {g,b}=shinobi(K,{top:o.top||BLUE,pants:o.pants||BLUE,sleeve:o.top||BLUE,cuff:o.cuff||o.top||BLUE,shoe:o.shoe||BLK,skin:o.hand||SKIN,hip:o.hip,legH:o.legH,neck:o.neck});
 b.body.add(K.box(.36,.5,.22,o.top||BLUE,0,.31,0),K.box(.26,.08,.24,o.top||BLUE,0,.62,0),K.box(.38,.05,.24,o.belt||BLK,0,.08,0));
 if(o.mil!==false)for(let i=0;i<3;i++)b.body.add(K.box(.025,.025,.012,0xd8c070,.07,.42-i*.1,.117));faceOn(K,b,{skin:o.skin||SKIN,eye:o.eye||0x3a2a1a,brow:o.brow||0x2a1a10,mouth:o.mouth||0x8a4a3a});
 g.userData.b=b;return {g,b}}
// Alphonse: the big suit of armour, spiked shoulders, helmet with a spike and a long white plume, red loincloth,
// a dark eye slit with two glowing points
F.alphonse={height:2.2,build:K=>{const {g,b}=shinobi(K,{top:STEEL,pants:STEEL,sleeve:STEEL,cuff:STEELD,shoe:STEELD,skin:STEEL,hip:.8,legH:.76});
 b.body.add(K.box(.44,.56,.3,STEEL,0,.32,0),K.box(.3,.16,.315,STEELD,0,.48,0),K.box(.46,.06,.32,STEELD,0,.08,0),K.box(.22,.42,.03,0xa8281e,0,-.12,.17),K.box(.2,.05,.32,STEELD,0,.62,0));
 for(const a of [b.aL,b.aR]){a.add(K.box(.26,.2,.26,STEEL,0,-.02,0));a.add(spike(K,STEELD,[0,.07,0,0,1,0,.16,.05]))}
 b.head.add(K.box(.3,.3,.3,STEEL,0,.15,0),K.box(.22,.045,.02,0x14141a,0,.16,.155),K.box(.03,.025,.02,0xff4a2a,-.05,.16,.168),K.box(.03,.025,.02,0xff4a2a,.05,.16,.168),
  K.box(.04,.14,.32,STEELD,0,.32,0),K.box(.31,.04,.31,STEELD,0,.05,0));b.head.add(spike(K,STEELD,[0,.34,.06,0,.3,1,.2,.05]));
 for(let i=0;i<4;i++)b.head.add(K.box(.07,.12,.05,0xf2f0ea,0,.28-i*.11,-.18-i*.02));g.scale.setScalar(1.3);g.userData.b=b;return g}};
F.riza={height:1.68,build:K=>{const {g,b}=soldier(K,{eye:0x7a4a2a,brow:0xc8a040});
 b.hair=K.group(K.box(.3,.1,.29,0xf0d070,0,.31,-.01),K.box(.3,.16,.07,0xf0d070,0,.22,-.135),K.box(.06,.18,.2,0xf0d070,-.155,.2,0),K.box(.06,.18,.2,0xf0d070,.155,.2,0),K.box(.14,.1,.08,0xf0d070,0,.28,-.18),K.box(.1,.03,.03,BLK,0,.3,-.225));b.head.add(b.hair);
 // her rifle, along the right forearm so it points where her arm aims; stock by the elbow
 const r=K.group(K.box(.06,.95,.07,0x2a2a2e,0,-.42,0),K.box(.07,.3,.09,0x6a4a2a,0,.08,0),K.box(.05,.14,.05,0x2a2a2e,0,-.2,.06));b.aRf.add(r);b.rifle=r;return g}};
F.armstrong={height:2.1,build:K=>{const {g,b}=soldier(K,{hip:.86,legH:.82,eye:0x4a6ab0,brow:0xf0d070,neck:.72});
 b.body.add(K.box(.46,.5,.28,BLUE,0,.32,0),K.box(.3,.2,.29,0xe8c8a0,0,.5,.0));for(const a of [b.aL,b.aR])a.add(K.box(.22,.2,.22,BLUE,0,-.05,0));
 for(const k of ['aLf','aRf']){b[k].add(K.box(.17,.14,.17,0x6a6e78,0,-.24,0));for(let i=0;i<3;i++)b[k].add(spike(K,0x8a8e98,[-.05+i*.05,-.27,.09,0,0,1,.1,.035]))}
 b.head.add(K.box(.3,.06,.29,0xe8c8a0,0,.3,0),spike(K,0xf0d070,[0,.33,.1,0,.6,1,.12,.04]),K.box(.2,.05,.03,0xf0d070,0,.1,.145));for(const s of [-1,1]){const m=K.box(.12,.04,.03,0xf0d070,s*.1,.09,.14);m.rotation.z=s*.35;b.head.add(m)}
 g.scale.setScalar(1.12);return g}};
F.roy={height:1.76,build:K=>{const {g,b}=soldier(K,{hand:GLOVE,eye:0x1a1a1a});b.hair=hairOf(K,0x14141c);b.hair.add(K.box(.12,.12,.04,0x14141c,.06,.24,.145),K.box(.1,.1,.04,0x14141c,-.08,.25,.145));b.head.add(b.hair);
 // ignition gloves: the red transmutation circle on the back of each hand
 for(const k of ['aLf','aRf']){const c=K.cyl(.045,.045,.012,0xd8201a,0,-.42,-.06,10);c.rotation.x=Math.PI/2;b[k].add(c)}return g}};
F.olivier={height:1.8,build:K=>{const {g,b}=soldier(K,{eye:0x4a7ad8,brow:0xe8d070});b.body.add(K.box(.42,.95,.05,BLUED,0,.05,-.14),K.box(.05,.9,.26,BLUED,-.2,.08,0),K.box(.05,.9,.26,BLUED,.2,.08,0),K.box(.32,.1,.27,0xe8e4dc,0,.6,0));
 b.hair=hairOf(K,0xf0dc80);b.hair.add(K.box(.32,.5,.07,0xf0dc80,0,.0,-.15),K.box(.13,.2,.04,0xf0dc80,.05,.19,.145));b.head.add(b.hair);
 const s=K.group(K.box(.035,.8,.08,0xdfe4ec,0,-.55,0),K.box(.12,.03,.07,0xc8a040,0,-.14,0));b.aRf.add(s);b.saber=s;s.visible=false;return g}};
F.ling={height:1.76,build:K=>{const {g,b}=soldier(K,{top:0x1a1a1e,pants:0x1a1a1e,mil:false,eye:0x1a1a1a,belt:0xc8a040});b.body.add(K.box(.2,.1,.24,0x1a1a1e,0,.66,0),K.box(.02,.42,.012,0xc8a040,.06,.33,.117));
 b.head.children.filter(m=>m.position.z>.13&&m.position.y>.15&&m.position.y<.2).forEach(m=>{m.scale.y=.3});
 b.hair=hairOf(K,0x14141a);b.hair.add(K.box(.08,.18,.05,0x14141a,0,.06,-.18),K.box(.06,.2,.05,0x14141a,0,-.12,-.2));b.head.add(b.hair);
 const d=K.group(K.box(.04,.62,.1,0xdfe4ec,0,-.62,.02),K.box(.12,.04,.1,0xc8a040,0,-.3,0),K.box(.04,.14,.05,0x3a1a10,0,-.2,0));d.children[0].rotation.x=.08;b.aRf.add(d);return g}};
F.izumi={height:1.72,build:K=>{const {g,b}=soldier(K,{top:0xf2f0e8,pants:0xb8b088,mil:false,shoe:0x5a4a3a,eye:0x2a1a10,belt:0x8a7a5a});for(const k of ['aLf','aRf'])b[k].children.forEach(m=>{});
 b.hair=hairOf(K,0x1a1418);for(let i=0;i<6;i++){const x=-.1+i*.04;b.hair.add(S3.fx.spike(K,0x1a1418,[x,.22,-.17,x*.5,-1,-.4,.36,.04]))}b.head.add(b.hair);b.head.add(K.box(.02,.05,.02,0xd8c070,-.15,.1,0),K.box(.02,.05,.02,0xd8c070,.15,.1,0));
 const c=K.cyl(.05,.05,.012,0x2a2a6a,0,-.3,.075,10);c.rotation.x=Math.PI/2;b.aLf.add(c);return g}};
F.winry={height:1.62,build:K=>{const {g,b}=soldier(K,{top:BLK,pants:0x4a6ab0,sleeve:SKIN,mil:false,eye:0x4a7ad8,brow:0xe8c860,belt:0x4a6ab0});
 b.body.add(K.box(.37,.12,.23,0x4a6ab0,0,.08,0),K.box(.12,.12,.05,0x4a6ab0,.14,.04,.12),K.box(.12,.12,.05,0x4a6ab0,-.14,.04,.12));
 b.hair=hairOf(K,0xf4dc80);b.hair.add(K.box(.08,.4,.07,0xf4dc80,0,.0,-.2),K.box(.32,.05,.3,0x4a6ab0,0,.33,0));b.head.add(b.hair);
 const w=K.group(K.box(.06,.4,.06,0x8a929e,0,-.52,0),K.box(.15,.08,.07,0x8a929e,0,-.74,0));b.aRf.add(w);return g}};
F.may={height:1.38,build:K=>{const {g,b}=soldier(K,{top:0xe86a9a,pants:0x7a3a8a,mil:false,shoe:BLK,eye:0x1a1a1a,belt:0xf0c040});b.body.add(K.box(.38,.2,.24,0xe86a9a,0,-.02,0));
 b.hair=hairOf(K,0x1a1418);for(const s of [-1,1]){b.hair.add(K.ball(.07,0x1a1418,s*.12,.36,-.04,1));b.hair.add(K.box(.04,.26,.04,0x1a1418,s*.16,.15,-.08))}b.head.add(b.hair);
 // Xiao-Mei: a palm-sized panda on her shoulder
 const p=K.group(K.box(.12,.1,.1,0xf4f4f0,0,0,0),K.box(.09,.08,.08,0xf4f4f0,0,.08,.02),K.box(.03,.03,.02,BLK,-.025,.09,.06),K.box(.03,.03,.02,BLK,.025,.09,.06),K.box(.03,.03,.03,BLK,-.04,.13,.02),K.box(.03,.03,.03,BLK,.04,.13,.02),K.box(.13,.04,.11,BLK,0,-.02,0));
 p.position.set(.2,.7,0);b.body.add(p);b.panda=p;g.scale.setScalar(.95);return g}};

// ---------- alchemy pieces ----------
// a burst of blue alchemic lightning round a point: short jagged arcs that crackle for a moment
function zap(K,p,r=.45,n=5,col=ALC,life=.16){for(let i=0;i<n;i++)K.at(i*.03,()=>{const d=K.V(Math.random()-.5,Math.random()*.7,Math.random()-.5).normalize();const g=bolt(K,p.clone(),p.clone().addScaledVector(d,r*(.6+Math.random()*.6)),col,4,.035);K.add(g,(e)=>{g.visible=Math.sin(e.t*90)>-.3;return e.t<life})})}
// a transmutation circle lying on the ground: rings, a triangle, a hexagram's lines, glyph ticks
function tcircle(K,r,col=ALC,sep=false){const T=K.T,g=K.group(),M=[];const MAT=K.BM(col,.95);const one=m=>{if(!sep&&m.material!==MAT){m.material.dispose();m.material=MAT}};const ringM=(a,b)=>{const m=new T.Mesh(new T.RingGeometry(a,b,40),sep?K.BM(col,.95):MAT);m.rotation.x=-Math.PI/2;m.castShadow=false;g.add(m);M.push(m)};
 ringM(r-.06,r);ringM(r*.8-.04,r*.8);const line=(a0,a1,rr)=>{const p=K.V(Math.cos(a0)*rr,0,Math.sin(a0)*rr),q=K.V(Math.cos(a1)*rr,0,Math.sin(a1)*rr);const l=fxBox(K,.045,.012,p.distanceTo(q),col,.95);one(l);l.position.copy(p).lerp(q,.5);l.lookAt(q.clone().setY(0));g.add(l);M.push(l)};
 for(let i=0;i<3;i++){line(i/3*Math.PI*2-Math.PI/2,(i+1)/3*Math.PI*2-Math.PI/2,r*.8);line(i/3*Math.PI*2+Math.PI/2,(i+1)/3*Math.PI*2+Math.PI/2,r*.8)}
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2,t=fxBox(K,.06,.012,.08,col,.95);one(t);t.position.set(Math.cos(a)*r*.9,0,Math.sin(a)*r*.9);t.rotation.y=-a;g.add(t);M.push(t)}
 if(!sep){g.updateMatrixWorld(true);const gs=[];let n=0;for(const m of M){const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const k of Object.keys(q.attributes))if(k!=='position')q.deleteAttribute(k);q.applyMatrix4(m.matrix);gs.push(q);n+=q.attributes.position.count;g.remove(m);m.geometry.dispose()}
  const P=new Float32Array(n*3);let o=0;for(const q of gs){P.set(q.attributes.position.array,o*3);o+=q.attributes.position.count;q.dispose()}const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.computeBoundingSphere();const one1=new T.Mesh(G,MAT);one1.castShadow=false;g.add(one1);M.length=0;M.push(one1)}
 g.userData.M=M;g.userData.op=o=>{if(sep)M.forEach(m=>m.material.opacity=o);else MAT.opacity=o};return g}
// rubble or worked stone that rises out of the ground (the ground itself is what changes in this alchemy)
function rise(K,o,to,t0,d,life,sink=.3){o.visible=false;o.position.copy(to).add(K.V(0,-2,0));K.at(t0,()=>{o.visible=true;K.add(o,(e)=>{const k=ease(clamp01(e.t/d));const s=e.t>life?ease(clamp01((e.t-life)/sink)):0;o.position.y=to.y-o.userData.h*(1-k)-o.userData.h*s*1.05;if(e.t<d&&Math.random()<.4)K.dust(to.clone().setY(.05),1,.2,0xa09888,.6);return e.t<life+sink})})}
function stoneBox(K,w,h,d,c=STONE){const g=K.group(K.box(w,h,d,c,0,h/2,0));g.userData.h=h;return g}
const REST={aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,twist:0,lean:0,crouch:0,look:0,lL:0,lR:0};
const PRE={aR:-1.0,aRz:.45,aRf:-.7,aL:-1.0,aLz:-.45,aLf:-.7,look:0,lean:0,crouch:0},CLAP={aR:-1.2,aRz:-.5,aRf:-1.15,aL:-1.2,aLz:.5,aLf:-1.15,look:.05,lean:.05,crouch:.05},
 DOWN={crouch:.5,lean:.6,aR:-.75,aRz:-.15,aRf:-.25,aL:-.75,aLz:.15,aLf:-.25,look:-.25},UP={crouch:0,lean:0,aR:0,aRz:0,aRf:0,aL:0,aLz:0,aLf:0,look:0};
// the clap: hands apart, then together with a crackle between the palms
function clapAt(K,me,t){K.at(t,()=>{const p=K.hand(me,'aR').lerp(K.hand(me,'aL'),.5);zap(K,p,.25,4,ALC,.12)})}
const fwd=(K,me)=>{const d=K.other(me).pos.clone().sub(me.pos).setY(0);return d.lengthSq()>1e-6?d.normalize():K.V(0,0,K.toward(me))};
const palm=(K,me)=>me.pos.clone().addScaledVector(fwd(K,me),.5).setY(.07);
// one flying thing, point first, from a to b along an arc
function fly(K,o,a,b,dur,arcH,onHit){o.position.copy(a);K.add(o,(e)=>{const k=Math.min(1,e.t/dur),p=a.clone().lerp(b,k);p.y+=Math.sin(k*Math.PI)*arcH;const k2=Math.min(1,k+.03),q=a.clone().lerp(b,k2);q.y+=Math.sin(k2*Math.PI)*arcH;
  o.position.copy(p);if(q.distanceTo(p)>1e-4)o.quaternion.setFromUnitVectors(K.V(0,1,0),q.sub(p).normalize());if(k>=1&&!o.userData.hit){o.userData.hit=1;if(onHit)onHit()}return e.t<dur})}
const heal=(K,p,n=10,col=0x8af0aa)=>{for(let i=0;i<n;i++)K.at(i*.06,()=>{const s=fxBox(K,.05,.05,.05,col,.9);s.position.copy(p).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.6,(Math.random()-.5)*.4));K.add(s,(e)=>{s.position.y+=.012;s.material.opacity=.9*(1-e.t/.5);return e.t<.5})})};
const nf=n=>({o:n.o,b:n.b,pos:n.o.position});

// ---------- moves ----------
// Transmutation Circle (FMA: ordinary alchemists must draw a circle before they transmute): Ed kneels and chalks a
// circle on the ground, round and round with his right hand, then presses both palms on it; it lights up blue and a
// wall of stone rises between him and the enemy, holds, and sinks back
MV.circle=(K,me,foe)=>{const f=fwd(K,me),c=me.pos.clone().addScaledVector(f,.6).setY(.07);
 swing(K,me,[[0,{crouch:.5,lean:.55,aR:-.8,aRz:.35,aRf:-.3,aL:-.3,look:-.3}],[.2,{aRz:-.35,twist:.2}],[.4,{aRz:.35,twist:-.2}],[.6,{aRz:-.35,twist:.15}],[.75,{aRz:0,twist:0}],[.9,DOWN],[1.6,DOWN],[1.8,UP]],{hold:.05,rate:18});
 const tc=tcircle(K,.42,0xe8e8e0,true);tc.position.copy(c);tc.userData.op(0);const M=tc.userData.M;
 K.at(.1,()=>K.add(tc,(e)=>{M.forEach((m,i)=>{const show=e.t>i/M.length*.62;if(e.t<.9)m.material.opacity=show?.9:0});
  if(e.t>.9&&e.t<1.0)M.forEach(m=>m.material.color.lerp(new K.T.Color(ALC),.4));if(e.t>1.6)tc.userData.op(Math.max(0,.9-(e.t-1.6)*2.5));return e.t<2}));
 K.at(1.0,()=>{zap(K,c.clone().setY(.12),.5,6);K.flatRing(c.clone().setY(.1),ALC,.9,.3,.6)});
 const w=K.group(),W=K.group();W.userData.h=1.15;for(let i=0;i<4;i++)for(let j=0;j<3;j++){const bk=K.box(.33,.36,.28,(i+j)%2?STONE:STONED,-.51+i*.34+(j%2)*.08,.19+j*.37,0);w.add(bk)}W.add(w);
 const wp=me.pos.clone().addScaledVector(f,1.1).setY(0);W.rotation.y=Math.atan2(f.x,f.z);rise(K,W,wp,1.05,.25,.85,.3);return 0};
// Statue of Leto (FMA ch.2 / Brotherhood ep.3: in Lior Ed transmutes the huge statue of the sun god Leto to knock the
// false prophet Cornello out): a clap, palms to the floor, and a giant robed stone statue with a sun halo rises
// behind the enemy and brings its great stone fist down on it, twice, then crumbles back into the ground
MV.spikes=(K,me,foe)=>{const f=fwd(K,me);swing(K,me,[[0,PRE],[.15,CLAP],[.3,CLAP],[.45,DOWN],[1.0,DOWN],[1.2,UP]],{hold:.05,rate:22});clapAt(K,me,.15);
 const st=K.group(),P={};const sp=foe.pos.clone().addScaledVector(f,1.3).setY(0);st.position.copy(sp);{const d=f.clone().negate().addScaledVector(K.s.camBase.clone().setY(0).normalize(),1.1);st.rotation.y=Math.atan2(d.x,d.z)}
 st.add(K.box(1.3,.35,1.1,STONED,0,.17,0),K.cyl(.45,.62,1.6,STONE,0,1.15,0,8),K.box(.95,.5,.6,STONE,0,1.95,0),K.ball(.3,STONE,0,2.45,.02,1),K.box(.3,.3,.12,STONED,0,2.3,.22));
 {const h=new K.T.Mesh(new K.T.TorusGeometry(.5,.06,4,16),K.M(0xb8a888));h.position.set(0,2.5,-.12);st.add(h);for(let i=0;i<8;i++){const a=i/8*Math.PI*2,r=K.box(.07,.25,.06,0xb8a888,Math.cos(a)*.66,2.5+Math.sin(a)*.66,-.12);r.rotation.z=a-Math.PI/2;st.add(r)}}
 P.arm=K.group();P.arm.position.set(.55,2.05,0);P.arm.add(K.box(.3,.95,.3,STONE,0,-.4,0),K.box(.4,.38,.4,STONED,0,-.95,0));st.add(P.arm);P.arm.rotation.x=-2.4;
 st.add(K.group(K.box(.26,.8,.26,STONE,-.6,1.7,.1)));st.userData.h=3.0;
 K.at(.45,()=>{const a=palm(K,me);zap(K,a,.4,5);for(let i=0;i<8;i++){const p=a.clone().lerp(sp,i/7);K.at(i*.02,()=>zap(K,p.setY(.08),.3,2))}});
 rise(K,st,sp,.5,.4,1.55,.4);
 // two blows: the arm swings from raised to down on the enemy and back
 const blow=(t0)=>{K.at(t0,()=>K.add(K.group(),(e)=>{const k=e.t<.18?ease(e.t/.18):1-ease(clamp01((e.t-.25)/.2))*.85;P.arm.rotation.x=lerp(-2.4,-.35,k);return e.t<.45}))};
 blow(.95);blow(1.32);
 const hit=(big)=>{K.impact(big?.12:.08,big?2.2:1.6);K.knock(foe,big?.9:.3,big?.2:0);K.dust(foe.pos,big?10:6,.35,0xa09888,1);K.ring(foe.pos.clone().setY(.2),0xd8d0c0,1.2,.3,.6)};
 K.at(1.13,()=>hit(false));K.at(1.5,()=>hit(true));
 K.at(1.95,()=>{for(let i=0;i<10;i++){const c=K.box(.25,.25,.25,STONE);c.castShadow=false;const v=K.V((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3);c.position.copy(sp).add(K.V((Math.random()-.5),1+Math.random()*1.5,(Math.random()-.5)));K.add(c,(e,dt)=>{v.y-=9.8*dt;c.position.addScaledVector(v,dt);c.rotation.x+=dt*4;return e.t<.9&&c.position.y>-.1})}});
 return 1.13};
// Alchemic Cannon (FMA anime, "Fullmetal vs. Flame": in his duel with Roy Mustang, Ed claps and a giant cannon
// heaves up out of the ground right under his feet, carrying him up on its back; he rides it and fires): clap, palms
// to the ground, and the street swells into a great round stone cannon beneath him, lifting him high on its breech;
// he points, it fires with a roar of smoke and a heavy recoil, a big iron ball arcs onto the enemy, and the cannon
// sinks back into the street with him still on it
MV.alch_cannon=(K,me,foe)=>{const o0=me.o,f=fwd(K,me);me.flags.hold=K.now()+2.4;
 swing(K,me,[[0,PRE],[.12,CLAP],[.25,CLAP],[.38,DOWN],[.6,DOWN],[.75,{crouch:.35,lean:.15,aR:-.6,aRz:.3,aL:-.6,aLz:-.3,look:0}],[.95,{crouch:.45,lean:.15,aR:-1.5,aRz:-.05,aRf:0,aL:-.6,aLz:-.2,aLf:-.9,look:.1}],[1.5,{crouch:.45,lean:.15,aR:-1.5,aRf:0,aL:-.6,aLf:-.9}],[1.62,{crouch:.2,lean:-.12,aR:-1.1,aRf:-.4,aL:-.6,aLz:-.7}],[1.85,{crouch:.3,aR:-.4,aL:-.4,aLz:-.3}],[2.2,UP]],{hold:.05,rate:20});clapAt(K,me,.12);
 const base=me.pos.clone().setY(0),aim=foe.pos.clone().sub(base).setY(0).normalize();const RS=STONE,RD=STONED;
 const cn=K.group(),bar=K.group();cn.position.copy(base);cn.rotation.y=Math.atan2(aim.x,aim.z);
 // as in the card's frame: a tall, narrow carved pedestal flaring out at the foot with fins down each side, carrying a
 // short, fat, ornate barrel with a thick rim and a wide dark bore; Ed rides on the back of the barrel
 const PC=0xd0ccc2,PD=0x8e8a82;
 cn.add(K.box(1.0,.22,1.1,PC,0,.11,0),K.box(.8,.3,.9,PC,0,.33,-.02),K.box(.5,.75,.6,PC,0,.85,-.05),K.box(.42,.5,.5,PC,0,1.45,.0));
 {const nk=K.box(.4,.45,.42,PC,0,1.45,.12);nk.rotation.x=-.3;cn.add(nk)}
 for(const sx of [-1,1]){const fin=K.box(.08,1.7,.42,PC,sx*.3,.95,-.12);fin.rotation.x=.12;cn.add(fin);const ft=K.box(.1,.35,.75,PC,sx*.33,.2,0);cn.add(ft);cn.add(K.box(.1,.2,.2,PD,sx*.33,1.72,-.25))}
 for(let i=0;i<7;i++)cn.add(K.box(.52,.03,.02,PD,0,.5+i*.17,.31-(i>3?.02:0)));
 // rubble heaped round the foot
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2,c=K.box(.25+Math.random()*.15,.15+Math.random()*.15,.22,[0x9a8a74,0x7a6a58,0xa89880][i%3],Math.cos(a)*.65,.08,Math.sin(a)*.7);c.rotation.y=a;c.rotation.z=(Math.random()-.5)*.4;cn.add(c)}
 bar.position.set(0,1.75,0);bar.rotation.x=-.35;cn.add(bar);
 bar.add(K.ball(.5,PC,0,0,-.2,2),K.ball(.16,PD,0,0,-.72,1));
 const tube=(r1,r2,len,c,z)=>{const t=K.cyl(r1,r2,len,c,0,0,z,16);t.rotation.x=Math.PI/2;bar.add(t);return t};
 tube(.5,.52,1.0,PC,.3);tube(.6,.6,.24,PC,.88);tube(.62,.56,.12,PD,1.04);tube(.54,.54,.1,PD,.0);tube(.53,.53,.06,PD,.5);tube(.44,.44,.05,0x141418,1.08);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const sw=K.box(.12,.03,.18,PD,Math.cos(a)*.515,Math.sin(a)*.515,.25+(i%2)*.22);sw.rotation.z=a+Math.PI/2;bar.add(sw)}
 const H=2.3,TOP=1.75+.5;let cy=-H;
 const lift=(e)=>{if(me.o!==o0)return;const y=Math.max(0,cy+TOP);me.pos.y=y;me.vel.set(0,0,0);me.o.position.y=y};
 K.at(.36,()=>{const a=palm(K,me);zap(K,a,.6,7);K.flatRing(base.clone().setY(.1),ALC,1.6,.35,.6);
  K.add(cn,(e)=>{const t=e.t;cy=t<.55?-H*(1-ease(t/.55)):t<1.4?0:-H*1.08*ease(clamp01((t-1.4)/.45));cn.position.y=cy;lift(e);
   if(t<.55&&Math.random()<.5){K.dust(base.clone().add(K.V((Math.random()-.5)*2,0,(Math.random()-.5)*2)).setY(.05),1,.3,0xa09888,.8);K.impact(0,.6)}
   if(t>1.4&&t<1.85&&Math.random()<.4)K.dust(base.clone().setY(.05),1,.3,0xa09888,.8);if(t>=1.85){me.pos.y=0;return false}return true})});
 K.at(.36,()=>{K.add(K.group(),(e)=>{if(me.o!==o0)return false;bar.rotation.x=e.t<.6?-.65:lerp(-.65,-.35,ease(clamp01((e.t-.6)/.3)));return e.t<.9})});
 const muzzle=()=>{cn.updateMatrixWorld(true);return bar.localToWorld(K.V(0,0,1.1))};
 K.at(1.36,()=>{const m=muzzle(),dir=m.clone().sub(bar.localToWorld(K.V(0,0,0))).normalize();K.impact(.12,2.2);
  for(let i=0;i<16;i++){const sm=K.glow(.3,i<4?0xffd080:i<7?0xffa040:0xd8d4cc,.85);sm.castShadow=false;sm.position.copy(m);const v=dir.clone().multiplyScalar(1.5+Math.random()*2).add(K.V((Math.random()-.5)*1.4,Math.random()*.8,(Math.random()-.5)*1.4));K.add(sm,(e,dt)=>{sm.position.addScaledVector(v,dt);v.multiplyScalar(Math.pow(.2,dt));sm.scale.setScalar(1+e.t*3.5);sm.material.opacity=.85*(1-e.t/.9);return e.t<.9})}
  const ball=K.group(K.ball(.38,0x3a3a3e,0,0,0,1));fly(K,ball,m,K.chest(foe),.26,.6,()=>{ball.parent&&ball.parent.remove(ball)});
  K.add(K.group(),(e)=>{bar.position.z=-Math.sin(clamp01(e.t/.3)*Math.PI)*.3;return e.t<.3})});
 K.at(1.62,()=>{const c=K.chest(foe);K.impact(.16,2.8);K.knock(foe,1.6,.5);K.ring(c,0xffc080,1.8,.35,.6);K.dust(foe.pos,16,.45,0x9a9080,1.4);embers(K,c,12);K.scorch(foe.pos,1.1,0x2a2018,.6,6)});
 K.lamp(0xffc080,(e)=>e.t<2.1&&[K.chest(foe),e.t<1.62?(e.t>1.36&&e.t<1.5?.6:0):Math.max(0,1.2-(e.t-1.62)/.4*1.2)],1.5);return 1.62};

// Automail Blade (Brotherhood: he claps and transmutes the plate of his automail forearm into a blade): clap, blue
// sparks run down his right forearm and a steel blade slides out of it; he dashes in, cuts up and across, and the
// blade folds back into the arm
// Impact cuts are attached to the defender's chest in world space. Thin camera-facing ink
// and highlight keep a readable silhouette through white armor without using a full-body overlay.
function edImpactCut(K,foe,heading,backhand){
 const target=foe.o,h=foe.h||1.6,side=heading.dot(K.s.camRight)<0?-1:1;
 const len=Math.min(.76,Math.max(.52,h*.42)),beat=K.group(),rot=K.group();
 const width=(backhand?.095:.113)*Math.min(1.2,h/1.55);
 function line(scale,col,z,atY=0,lenScale=1){
  const l=len*lenScale,w=width*scale;
  const g=edRibbon(K,col,[[-l*.53,atY,z],[-l*.53,atY+.006,z],[-l*.20,atY-w*.36,z],[-l*.20,atY+w*.56,z],
    [l*.25,atY-w*.54,z],[l*.25,atY+w*.35,z],[l*.55,atY,z],[l*.55,atY+.005,z]]);
  g.material.transparent=true;g.material.depthTest=false;g.material.depthWrite=false;g.castShadow=false;g.frustumCulled=false;return g;
 }
 const ink=line(1,0x292943,.001),core=line(.47,0xfffaf2,.021),glint=line(.22,0x9ae4ff,.035,backhand?-.070:.075,.59);
 ink.renderOrder=82;core.renderOrder=83;glint.renderOrder=84;
 rot.add(ink,core,glint);rot.rotation.z=(backhand?-.50:.79)*side;beat.add(rot);
 beat.userData.edImpactCut=backhand?2:1;beat.userData.edImpactTarget=target.uuid;
 function pin(){
  beat.position.copy(K.chest(foe)).addScaledVector(K.s.camBase,.014);
  beat.position.addScaledVector(K.s.camUp,h*(backhand?.045:-.024));
  beat.position.addScaledVector(K.s.camRight,side*h*(backhand?.038:-.018));
  beat.quaternion.copy(K.s.cam.quaternion);
 }
 pin();
 K.add(beat,e=>{
  if(foe.o!==target||!target.visible||!target.parent||e.t>.275)return false;
  pin();
  const out=1-clamp01((e.t-.105)/.17),draw=clamp01(e.t/.044);
  rot.scale.x=.72+.36*draw;rot.scale.y=1.16-.24*draw;
  ink.material.opacity=.98*out;core.material.opacity=out;glint.material.opacity=.82*out*out;
  return true;
 });
}
MV.automail=(K,me,foe)=>{me.flags.hold=K.now()+1.0;const o0=me.o,f=fwd(K,me);const bl=K.group(edLoft(K,0xa7b5c4,[[-.822,.002,.004,0,.096],[-.738,.012,.043,0,.057],[-.534,.029,.078,0,.079],[-.322,.052,.098,0,.057],[-.164,.037,.082,0,.052],[-.058,.028,.060,0,.030]]),
  edLoft(K,0x65758a,[[-.703,.006,.012,0,.026],[-.527,.022,.023,0,.036],[-.271,.034,.037,0,.027],[-.095,.025,.044,0,.020]]));
 bl.userData.edBlade=true;bl.scale.set(1,.01,1);
 K.at(.25,()=>{if(me.o!==o0||!me.b.aRf)return;me.b.aRf.add(bl);K.add(K.group(),(e)=>{bl.scale.y=Math.max(.01,ease(clamp01(e.t/.2)));if(e.t>.85)bl.scale.y=Math.max(.01,1-(e.t-.85)/.2);if(e.t>=1.05){bl.parent&&bl.parent.remove(bl);return false}return true});
  for(let i=0;i<4;i++)K.at(i*.04,()=>zap(K,K.hand(me,'aR',-.1*i),.2,2))});
 swing(K,me,[[0,{...PRE,aRz:.56,aLz:-.55,lean:-.07,lL:-.12,lR:.12}],
 [.12,{...CLAP,aR:-1.08,aL:-1.08,aRz:-.34,aLz:.34,aRf:-.75,aLf:-.75,twist:0,lean:.10,lL:-.14,lR:.17}],
 [.22,{aR:-1.23,aRz:.16,aRf:-.39,aL:-.63,aLz:-.23,aLf:-1.08,look:.07,twist:.10,lL:-.19,lR:.16}],
 [.37,{aR:.16,aRz:.62,aRf:-.37,aL:-.68,aLz:-.37,aLf:-.60,twist:.34,crouch:.09,lean:.18,lL:-.40,lR:.27}],
 [.46,{aR:-.44,aRz:.47,aRf:-.43,aL:-.74,aLz:-.22,aLf:-.73,twist:.42,crouch:.15,lean:.26,lL:-.31,lR:.24}],
 [.53,{aR:-1.54,aRz:.16,aRf:-.27,aL:-.44,aLz:-.36,aLf:-.62,twist:-.06,crouch:.11,lean:.25,lL:-.33,lR:.26}],
 [.62,{aR:-2.14,aRz:-.59,aRf:-.12,aL:-.15,aLz:-.37,aLf:-.75,twist:-.48,crouch:.11,lean:.22,lL:-.33,lR:.26}],
 [.73,{aR:-1.38,aRz:-.76,aRf:-.72,aL:-.54,aLz:-.28,aLf:-.57,twist:-.38,crouch:.10,lean:.14,lL:-.24,lR:.25}],
 [.88,{aR:-1.26,aRz:.98,aRf:-.09,aL:-.39,aLz:-.35,aLf:-.65,twist:.55,crouch:.14,lean:.23,lL:-.33,lR:.22}],
 [1.02,{aR:-.72,aRz:.69,aRf:-.28,aL:-.31,aLf:-.51,twist:.20,crouch:.05,lean:.09,lL:-.18,lR:.13}],
 [1.15,UP]],{hold:.05,rate:33});clapAt(K,me,.12);
 const sp=spotBy(K,me,foe,.85);K.at(.4,()=>{const a=me.pos.clone();K.add(K.group(),(e)=>{me.pos.lerpVectors(a,sp,ease(clamp01(e.t/.15)));me.vel.set(0,0,0);return e.t<.15})});
 const slash=(from,to)=>K.at(from,()=>{let last=null;const length=to-from;K.add(K.group(),e=>{if(me.o!==o0||!bl.parent||e.t>length)return false;const start=bl.localToWorld(K.V(0,-.24,.095)),end=bl.localToWorld(K.V(0,-.78,.095));
 if(last){const fan=edRibbon(K,0xc4dbea,[last[0].toArray(),last[1].toArray(),start.toArray(),end.toArray()]);fan.material.transparent=true;fan.material.opacity=.54;fan.material.depthWrite=false;K.add(fan,a=>{fan.material.opacity=.54*Math.pow(Math.max(0,1-a.t/.135),2);return a.t<.135});}last=[start,end];return true;})});
 slash(.51,.62);slash(.74,.88);
 K.at(.62,()=>{K.impact(.06,1.3);K.knock(foe,.2,0);spray(K,K.chest(foe),0xffffff,1);edImpactCut(K,foe,f,false)});K.at(.88,()=>{K.impact(.08,1.6);K.knock(foe,.7,.1);K.ring(K.chest(foe),0xd8e8ff,1,.25,.5);edImpactCut(K,foe,f,true)});return .62};
// Transmuted Lance (Brotherhood: his trademark spear, pulled out of the ground with a clap, ornate head with side
// prongs): clap, palm to the ground, the spear rises beside his hand; he pulls it free, spins it once over his head,
// then lunges and drives it into the enemy
MV.alchemy_lance=(K,me,foe)=>{me.flags.hold=K.now()+1.3;const o0=me.o,f=fwd(K,me);const sp=K.group(K.cyl(.035,.035,1.7,0x9a9a96,0,0,0,6),K.cone(.08,.32,0xc8ccd4,0,1.0,0,4),K.box(.3,.05,.05,0xc8ccd4,0,.82,0),K.cone(.04,.14,0xc8ccd4,-.16,.88,0,4),K.cone(.04,.14,0xc8ccd4,.16,.88,0,4),K.box(.09,.09,.09,0x6a6a66,0,-.86,0));
 sp.children.forEach(m=>m.castShadow=false);sp.scale.set(1.9,1.35,1.9);
 swing(K,me,[[0,PRE],[.12,CLAP],[.22,CLAP],[.36,{crouch:.45,lean:.5,aR:-.6,aRz:.2,aRf:-.2,aL:-.3,look:-.2}],[.55,{crouch:0,lean:0,aR:-2.9,aRz:.1,aRf:0,aL:-.4,look:.1}],[.85,{aR:-2.9,aRf:0}],[.95,{aR:-.9,aRz:.1,aRf:-1.4,aL:-1.1,aLz:.3,aLf:-.6,lean:.1,twist:.4}],[1.08,{aR:-1.5,aRz:0,aRf:0,aL:-1.4,aLf:-.2,lean:.45,crouch:.25,twist:-.1}],[1.35,UP]],{hold:.05});clapAt(K,me,.12);
 const gp=me.pos.clone().addScaledVector(K.V(f.z,0,-f.x),.35).addScaledVector(f,.3);
 K.at(.36,()=>{zap(K,gp.clone().setY(.08),.35,4);sp.position.copy(gp).setY(-.8);sp.quaternion.identity();K.add(sp,(e)=>{if(me.o!==o0)return false;
   if(e.t<.2){sp.position.y=-.85+e.t/.2*1.6;sp.quaternion.identity()}
   else{const h=K.hand(me,'aR');me.o.updateMatrixWorld(true);const q=new K.T.Quaternion();me.b.aRf.getWorldQuaternion(q);
    if(e.t<.5){// spun over the head, held at the middle
     const sq=new K.T.Quaternion().setFromAxisAngle(K.V(0,1,0),(e.t-.2)*16);const lay=new K.T.Quaternion().setFromUnitVectors(K.V(0,1,0),f.clone());sp.quaternion.copy(sq).multiply(new K.T.Quaternion().setFromAxisAngle(K.V(1,0,0),Math.PI/2));sp.position.copy(h)}
    else{const d=K.chest(foe).sub(h).normalize();sp.quaternion.setFromUnitVectors(K.V(0,1,0),d);sp.position.copy(h).addScaledVector(d,.25)}}
   return e.t<1.05})});
 const a0=K.V();K.at(.95,()=>{a0.copy(me.pos);const to=spotBy(K,me,foe,1.25);K.add(K.group(),(e)=>{me.pos.lerpVectors(a0,to,ease(clamp01(e.t/.13)));me.vel.set(0,0,0);return e.t<.13})});
 K.at(1.08,()=>{K.impact(.1,1.8);K.knock(foe,1.0,.15);K.ring(K.chest(foe),0xffffff,1.1,.25,.55);spray(K,K.chest(foe),0xffffff,1)});return 1.08};
// Alphonse (Brotherhood: Al's huge armour is Ed's shield and partner): Al clanks in between Ed and the enemy, crosses
// his arms to take the hit for his brother, then steps in and lands a huge armoured punch
MV.alphonse=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.9).addScaledVector(K.V(1,0,0),.45),ent=spot.clone().addScaledVector(f,-3.2);const n=spawn(K,'alphonse',ent,K.toward(me));n.rate=16;enterRun(K,n,ent,spot,0,.42);
 K.at(.44,()=>{face(n,foe.pos);n.pose={aR:-1.5,aRz:-.7,aRf:-1.0,aL:-1.5,aLz:.7,aLf:-1.0,crouch:.15}});
 K.at(.5,()=>{const sh=K.glow(.9,0x9ad0ff,.3);sh.castShadow=false;sh.scale.set(1,1.3,.5);K.add(sh,(e)=>{sh.position.copy(n.o.position).add(K.V(0,1.4,0)).addScaledVector(f,.4);sh.material.opacity=.3*(1-e.t/.5);return e.t<.5});K.impact(.04,.8);K.dust(n.o.position,4,.25,0xa09888,.6)});
 const hit=spotBy(K,me,foe,1.35);K.at(.8,()=>{n.rate=26;n.pose={aR:.6,aRz:0,aRf:-1.4,aL:-1.2,aLz:.3,aLf:-1.2,twist:.5,crouch:.2,lean:.1};const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.16)));legs(n.b,e.t,1);return e.t<.16})});
 K.at(.97,()=>{n.rate=40;n.pose={aR:-1.6,aRz:0,aRf:0,aL:-.4,aLf:-1.0,twist:-.6,lean:.35,crouch:.1}});
 K.at(1.03,()=>{K.impact(.12,2.2);K.knock(foe,1.2,.25);K.ring(K.chest(foe),0xffffff,1.3,.3,.6);K.dust(foe.pos,6,.3,0xa09888,.8)});
 K.at(1.4,()=>{n.rate=14;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.5,'walk',{pre:'nod',speed:3,bob:.04,dust:true,rate:8});return 1.03};
// Philosopher's Stone (Brotherhood: a blood-red stone of human souls; it amplifies alchemy with red lightning and has a
// terrible cost): a red stone appears in Ed's open palm, pulses, and red lightning crawls over him; he flinches at
// the cost, then the stone's power runs into his alchemy and fades
MV.stone=(K,me)=>{const o0=me.o,X=S3.kit;X.view(K,me,0,2.15);me.flags.hold=K.now()+2.15;swing(K,me,[[0,{aR:-1.75,aRz:-.12,aRf:-.75,look:-.12,aL:-.2}],[.5,{aR:-1.75,aRf:-.75,look:-.12}],[.6,{aR:-1.75,aRz:-.12,aRf:-.75,crouch:.1,lean:-.06,aL:-.6,aLz:-.4,aLf:-1.0,look:-.2}],[1.6,{aR:-1.75,aRz:-.12,aRf:-.75,crouch:.1,aL:-.6,aLf:-1.0}],[1.82,UP]],{hold:.05,rate:16});
 // the stone itself, held up where it can be seen: a smooth blood-red lozenge, darker at the rim, lit from inside
 const g=K.group(),m=K.ell(.3,.105,.12,0xc40c22),hi=X.mesh(new K.T.SphereGeometry(1,16,10),K.BM(0xffe0e4,.9));m.castShadow=false;hi.scale.set(.085,.014,.012);hi.position.set(-.09,.055,.09);{const c=X.mesh(new K.T.SphereGeometry(1,20,12),K.BM(0xff4458,.55));c.scale.set(.2,.05,.125);c.position.y=-.03;g.add(c)}g.add(m,hi);
 K.at(.12,()=>K.add(g,(e)=>{if(me.o!==o0)return false;g.position.copy(K.hand(me,'aR',.08)).add(K.V(0,.2+Math.sin(e.t*5)*.02,0));g.rotation.set(0,X.yaw(),-.5);g.scale.setScalar(Math.max(.01,Math.min(1,e.t/.18))*(e.t>1.42?Math.max(.01,1-(e.t-1.42)/.14):1));return e.t<1.57}));
 K.at(.14,()=>X.halo(K,()=>X.off(g.position,-.1),.75,1.45,0xff1a34,{o:.85}));
 // red alchemic lightning: it bursts off the stone in every direction at random, leaps in out of the empty air round him,
 // runs down his arm and licks up off the floor
 const fork=(a,c,w,life)=>{const q=bolt(K,a,c,Math.random()<.3?0xff6a7a:0xff1c30,6,w),z=Math.random()*9;K.add(q,(e)=>{q.visible=Math.sin(e.t*85+z)>-.45;return e.t<life})};
 for(let i=0;i<62;i++)K.at(.26+i*.02+Math.random()*.03,()=>{if(me.o!==o0)return;const a=g.position.clone(),m=i%6,u=Math.random()*6.283,v=Math.random()*2-1,q=Math.sqrt(1-v*v),d=K.V(Math.cos(u)*q,v,Math.sin(u)*q);
  if(m<3){const e=a.clone().addScaledVector(d,.6+Math.random()*1.0);e.y=Math.max(.05,e.y);fork(a,e,.045+Math.random()*.03,.12+Math.random()*.1);if(Math.random()<.6)fork(e,e.clone().add(K.V(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.7)),.03,.09)}
  else if(m===3)fork(K.chest(me).addScaledVector(d,1.3+Math.random()*.5).setY(.3+Math.random()*2),a,.055,.13);
  else if(m===4)fork(a,K.chest(me).add(K.V((Math.random()-.5)*.5,(Math.random()-.5)*.7,0)),.045,.14);
  else{const r=.7+Math.random()*.8,p=me.pos.clone().add(K.V(Math.cos(u)*r,.05,Math.sin(u)*r));fork(p,p.clone().add(K.V((Math.random()-.5)*.6,.6+Math.random()*.7,(Math.random()-.5)*.6)),.05,.13)}});
 K.lamp(0xff2a3a,(e)=>e.t<1.6&&[K.chest(me),e.t<.3?e.t/.3*.6:e.t<1.3?.6+Math.sin(e.t*10)*.12:Math.max(0,.6-(e.t-1.3)*2)],.6);return 0};
// Equivalent Exchange (the first law of alchemy: to obtain, something of equal value must be lost): Ed spreads his
// hands; on his left a heap of rubble comes apart into blue motes, they stream over him, and on his right they build
// into a neat stone column of exactly the same bulk
MV.exchange=(K,me)=>{S3.tj.body(K,me,[[.3,{crouch:.2,lean:.2,lL:-.12,lR:.12}],[1.2,{crouch:.2,lean:.2,lL:-.12,lR:.12}],[1.6,{}]]);const o0=me.o,f=fwd(K,me),r=K.V(1,0,0);swing(K,me,[[0,{aR:-.9,aRz:1.1,aRf:-.3,aL:-.9,aLz:-1.1,aLf:-.3,look:.05}],[1.2,{aR:-.9,aRz:1.1,aL:-.9,aLz:-1.1}],[1.4,UP]],{hold:.05,rate:12});
 const L=me.pos.clone().addScaledVector(r,-.75).addScaledVector(f,.55),R=me.pos.clone().addScaledVector(r,.95).addScaledVector(f,.1);
 const heap=K.group();for(let i=0;i<9;i++){const c=K.box(.13+Math.random()*.08,.1+Math.random()*.08,.13,i%2?STONE:STONED,(Math.random()-.5)*.35,.05+(i%3)*.08,(Math.random()-.5)*.3);c.rotation.y=Math.random()*3;heap.add(c)}heap.position.copy(L).setY(0);heap.scale.setScalar(1.7);
 const col=K.group();const N=6;for(let i=0;i<N;i++){const b=K.box(.24,.1,.24,i%2?STONE:STONED,0,.05+i*.1,0);b.visible=false;col.add(b)}col.position.copy(R).setY(0);col.scale.setScalar(1.7);
 K.add(heap,(e)=>{const k=clamp01((e.t-.35)/.5);heap.children.forEach((c,i)=>{c.visible=k<(i+1)/heap.children.length?true:false;if(k>i/heap.children.length)c.position.y+=.004});return e.t<1.6&&me.o===o0});
 K.add(col,(e)=>{const k=clamp01((e.t-.75)/.5);col.children.forEach((b,i)=>b.visible=k>i/N);return e.t<1.7&&me.o===o0});
 for(let i=0;i<22;i++)K.at(.35+i*.025,()=>{const a=L.clone().add(K.V((Math.random()-.5)*.3,.15+Math.random()*.2,(Math.random()-.5)*.3)),b=R.clone().add(K.V((Math.random()-.5)*.2,.1+Math.random()*.5,(Math.random()-.5)*.2));const s=fxBox(K,.06,.06,.06,i%3?ALC:ALC2,1);s.position.copy(a);
  K.add(s,(e)=>{const k=clamp01(e.t/.5);s.position.lerpVectors(a,b,k);s.position.y+=Math.sin(k*Math.PI)*.9;return k<1})});
 K.at(.35,()=>zap(K,L.clone().setY(.15),.35,4));K.at(1.2,()=>zap(K,R.clone().setY(.4),.35,4));
 K.at(1.6,()=>{K.dust(R,4,.25,0xa09888,.5)});return 0};
// State Alchemist Watch (Brotherhood: the silver pocket watch with the Amestris dragon on the lid, an amplifier and
// proof of rank): he draws the watch from his belt on its chain, flips the lid open with his thumb; a glint, and a
// clock face of light spins up round his feet, its hand sweeping round fast
MV.watch=(K,me)=>{const X=S3.kit,o0=me.o;X.view(K,me,0,2.95);me.flags.hold=K.now()+2.95;S3.tj.body(K,me,[[.2,{lean:-.04}],[2.3,{lean:-.04}],[2.5,{}]]);swing(K,me,[[0,{aR:-.3,aRz:-.2,aRf:-1.2}],[.22,{aR:-1.55,aRz:-.18,aRf:-.55,look:-.05}],[2.3,{aR:-1.55,aRf:-.55,look:-.05}],[2.52,UP]],{hold:.05,rate:16});
 // the silver State Alchemist watch, held out on its chain: the crest on the lid (a rampant beast over the six-pointed
 // star, laurels round the foot), then the lid springs open on the plain white dial
 const crest=X.paint(.5,.5,300,(c,W)=>{const g=c.createRadialGradient(110,90,10,150,150,150);g.addColorStop(0,'#f4f7fb');g.addColorStop(.6,'#b9c2cf');g.addColorStop(1,'#7f8997');c.fillStyle=g;c.beginPath();c.arc(150,150,148,0,7);c.fill();c.strokeStyle='#5d6673';c.lineWidth=6;c.beginPath();c.arc(150,150,134,0,7);c.stroke();
  c.strokeStyle='#6b7583';c.lineWidth=7;for(const r of [0,Math.PI]){c.beginPath();for(let i=0;i<3;i++){const a=r-Math.PI/2+i*2.0944;c[i?'lineTo':'moveTo'](150+Math.cos(a)*92,158+Math.sin(a)*92)}c.closePath();c.stroke()}
  c.strokeStyle='#4c5561';c.fillStyle='#4c5561';for(const s of [-1,1])for(let i=0;i<7;i++){const a=Math.PI/2-s*(.16+i*.19);c.save();c.translate(150+Math.cos(a)*116,150+Math.sin(a)*116);c.rotate(a+s*.6);c.beginPath();c.ellipse(0,0,6,14,0,0,7);c.fill();c.restore()}
  c.fillStyle='#363e49';c.strokeStyle='#eef2f7';c.lineWidth=4;c.lineJoin='round';const P=(L)=>{c.beginPath();L.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill();c.stroke()};
  P([[172,112],[214,66],[222,104],[238,96],[230,132],[244,134],[204,166],[178,150]]);
  P([[108,66],[118,44],[128,62],[146,58],[160,74],[158,96],[178,120],[186,152],[178,186],[196,206],[190,232],[168,234],[172,214],[150,198],[132,212],[136,232],[112,234],[116,204],[132,180],[126,158],[98,170],[86,160],[118,140],[96,140],[88,126],[122,120],[128,104],[104,104],[84,92],[86,80]]);
  c.lineWidth=9;c.strokeStyle='#363e49';c.beginPath();c.moveTo(182,190);c.bezierCurveTo(232,206,224,150,206,184);c.stroke();c.fillStyle='#eef2f7';c.beginPath();c.arc(120,76,5,0,7);c.fill()});
 const dial=X.paint(.44,.44,220,(c)=>{c.fillStyle='#f8f7f0';c.beginPath();c.arc(110,110,108,0,7);c.fill();c.strokeStyle='#2a2a30';c.lineWidth=5;c.beginPath();c.arc(110,110,100,0,7);c.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;c.lineWidth=i%3?5:10;c.beginPath();c.moveTo(110+Math.cos(a)*76,110+Math.sin(a)*76);c.lineTo(110+Math.cos(a)*92,110+Math.sin(a)*92);c.stroke()}c.lineCap='round';c.lineWidth=9;c.beginPath();c.moveTo(110,110);c.lineTo(72,74);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(110,110);c.lineTo(142,46);c.stroke()});
 // the inside of the lid: the day he burned his home down, scratched into the silver with a knife point
 const carved=X.paint(.5,.5,420,(c,W)=>{const g=c.createLinearGradient(0,0,W,W);g.addColorStop(0,'#e9eef4');g.addColorStop(.55,'#c3ccd8');g.addColorStop(1,'#98a3b2');c.fillStyle=g;c.beginPath();c.arc(210,210,207,0,7);c.fill();c.strokeStyle='#78828f';c.lineWidth=8;c.beginPath();c.arc(210,210,190,0,7);c.stroke();
  c.textAlign='center';c.textBaseline='middle';const cut=(t,y,s,r)=>{c.save();c.translate(210,y);c.rotate(r);c.font=`italic 700 ${s}px "Segoe Print","Bradley Hand","Comic Sans MS",cursive,serif`;c.lineJoin='round';c.strokeStyle='#ffffff';c.lineWidth=5;c.strokeText(t,3,4,340);c.fillStyle=c.strokeStyle='#1d232c';c.lineWidth=3;c.strokeText(t,0,0,340);c.fillText(t,0,0,340);c.restore()};cut("Don't forget",160,66,-.04);cut('3. Oct. 11',258,76,-.02)});
 const w=K.group(),cs=K.cyl(.265,.265,.06,0xb4bdc9,0,0,0,30);cs.rotation.x=Math.PI/2;dial.position.z=.034;const lid=K.group(),lp=K.cyl(.265,.265,.025,0xc6ced9,0,-.265,0,30);lp.rotation.x=Math.PI/2;crest.position.set(0,-.265,.016);carved.rotation.x=Math.PI;carved.position.set(0,-.265,-.016);lid.add(lp,crest,carved);lid.position.set(0,.265,.05);const knob=K.cyl(.05,.05,.09,0xc6ced9,0,.31,0,10),ring=new K.T.Mesh(new K.T.TorusGeometry(.06,.016,8,18),K.M(0xc6ced9));ring.position.y=.4;w.add(cs,dial,lid,knob,ring);
 for(let i=0;i<9;i++){const l=new K.T.Mesh(new K.T.TorusGeometry(.03,.011,6,12),K.M(0xb4bdc9));l.position.set(.03+i*.012,.47+Math.sin(i/8*Math.PI)*.12-(i>5?(i-5)*.05:0),0);l.position.x+=i*.03;l.rotation.y=i%2?Math.PI/2:0;w.add(l)}w.traverse(m=>{if(m.isMesh)m.castShadow=false});
 K.at(.12,()=>K.add(w,(e)=>{if(me.o!==o0)return false;w.position.copy(K.hand(me,'aR',.05)).addScaledVector(X.toCam(),.16).add(K.V(0,.05,0));w.quaternion.copy(K.s.cam.quaternion);w.rotateZ(Math.sin(e.t*3)*.05);lid.rotation.x=-ease(clamp01((e.t-.7)/.16))*2.85;const big=ease(clamp01((e.t-.7)/.25));w.position.y-=.3*big;w.position.addScaledVector(K.V(Math.cos(X.yaw()),0,-Math.sin(X.yaw())),.3*big);w.scale.setScalar((1.3+.5*big)*(e.t<.16?Math.max(.01,e.t/.16):e.t>2.2?Math.max(.01,1-(e.t-2.2)/.14):1));return e.t<2.34}));
 for(const t of [.4])K.at(t,()=>me.o===o0&&X.glint(K,()=>w.position.clone().addScaledVector(K.V(-.14,.16,.1).applyQuaternion(w.quaternion),1),.2,.4,[0xc8d8f0,0xffffff,0xffffff],{n:4}));return 0};
// Riza Hawkeye (Brotherhood: the Hawk's Eye, a sharpshooter who fires from far back): she takes a firing stance well
// behind Ed, rifle at her shoulder, one shot, the round streaks straight into the enemy, the casing spins away
MV.riza=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,-1.3).addScaledVector(K.V(1,0,0),1.0),ent=spot.clone().add(K.V(2.2,0,0));const n=spawn(K,'riza',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,foe.pos);n.rate=18;n.pose={aR:-1.57,aRz:-.15,aRf:0,aL:-1.45,aLz:.6,aLf:-.6,look:0,crouch:.1}});
 K.at(.66,()=>{n.o.updateMatrixWorld(true);const mz=n.b.rifle.localToWorld(K.V(0,-.92,0)),t=K.chest(foe);const fl=K.glow(.12,0xffe0a0,.9);fl.castShadow=false;fl.position.copy(mz);K.add(fl,(e)=>{fl.scale.setScalar(1+e.t*4);fl.material.opacity=.9*(1-e.t/.08);return e.t<.08});
  const tr=fxBox(K,.04,.04,mz.distanceTo(t),0xfff0c0,.9);tr.position.copy(mz).lerp(t,.5);tr.lookAt(t);K.add(tr,(e)=>{tr.material.opacity=.9*(1-e.t/.1);return e.t<.1});
  const cs=K.box(.03,.06,.03,0xd8b040);cs.castShadow=false;cs.position.copy(n.b.rifle.localToWorld(K.V(.05,-.2,0)));const v=K.V(1.2,1.6,0);K.add(cs,(e,dt)=>{v.y-=9.8*dt;cs.position.addScaledVector(v,dt);cs.rotation.z+=.4;return e.t<.35});
  K.add(K.group(),(e)=>{n.pose.aR=-1.57-Math.sin(clamp01(e.t/.12)*Math.PI)*.2;return e.t<.12})});
 K.at(.68,()=>{K.impact(.06,1.4);K.knock(foe,.35,0);spray(K,K.chest(foe),0xffffff,1);K.ring(K.chest(foe),0xffe0a0,.7,.2,.6)});
 K.at(1.1,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.15,'walk',{pre:'salute',speed:4});return .68};
// Alex Louis Armstrong (Brotherhood: the Strong Arm Alchemist; his spiked gauntlets carry the circle, and he punches
// stone into flying spikes; sparkles when he flexes): he arrives, flexes in a burst of pink sparkle, then drives his
// fist into the ground and a row of sharpened stone spikes bursts up, racing to the enemy
MV.armstrong=(K,me,foe)=>{const f=fwd(K,me),spot=me.pos.clone().addScaledVector(f,.35).addScaledVector(K.V(1,0,0),.95),ent=spot.clone().add(K.V(2.6,0,0));const n=spawn(K,'armstrong',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,foe.pos);n.rate=14;n.pose={aR:-1.4,aRz:1.3,aRf:-1.9,aL:-1.4,aLz:-1.3,aLf:-1.9,look:.1}});
 for(let i=0;i<12;i++)K.at(.42+i*.03,()=>{const s=fxBox(K,.06,.06,.06,i%2?0xffb8d8:0xffe8f2,1);s.rotation.z=.78;s.position.copy(n.o.position).add(K.V((Math.random()-.5)*1.2,.9+Math.random()*1.2,(Math.random()-.5)*.6));K.add(s,(e)=>{s.scale.setScalar(Math.sin(clamp01(e.t/.4)*Math.PI)*1.6+.01);return e.t<.4})});
 K.at(.85,()=>{n.rate=26;n.pose={crouch:.5,lean:.55,aR:-.6,aRz:0,aRf:-.1,aL:-.4,aLf:-.6,look:-.2}});
 K.at(.98,()=>{const a=n.o.position.clone().addScaledVector(f,.5);K.impact(.06,1.4);K.dust(a,6,.3,0xa09888,.8);zap(K,a.clone().setY(.1),.4,4,ALC);
  const b=foe.pos.clone();for(let i=0;i<7;i++){const k=(i+1)/7,p=a.clone().lerp(b,k);p.y=0;K.at(i*.035,()=>{const sp=K.cone(.16+k*.06,.7+k*.6,i%2?STONE:STONED,0,0,0,5);sp.castShadow=true;const g=K.group(sp);sp.position.y=(.7+k*.6)/2;g.position.copy(p);g.rotation.set((Math.random()-.5)*.3+.25*(i===6?0:1),0,(Math.random()-.5)*.3);
   K.add(g,(e)=>{const s=e.t<.1?e.t/.1:e.t>.6?Math.max(.01,1-(e.t-.6)/.25):1;g.scale.set(1,s,1);return e.t<.85})})}});
 K.at(1.2,()=>{K.impact(.1,2);K.knock(foe,1.0,.6);K.ring(K.chest(foe),0xd8d0c0,1.1,.3,.6)});
 K.at(1.45,()=>{n.pose={aR:-.2,aL:-.2}});S3.ex(K,n,me,1.55,'walk',{pre:'flex',speed:3.5,tick:(n)=>{if(Math.random()<.2)S3.ex.puff(K,n.o.position.clone().add(K.V((Math.random()-.5)*.8,.8+Math.random()*.9,(Math.random()-.5)*.8)),0xfff4d0,.05,.5,K.V(0,.2,0))}});return 1.2};
// Roy comes in for the flame cards: at Ed's right, facing the enemy
function royIn(K,me,foe){const f=fwd(K,me),spot=me.pos.clone().add(K.V(1.0,0,0)).addScaledVector(f,.15),ent=spot.clone().addScaledVector(f,-2.8).add(K.V(.6,0,0));const n=spawn(K,'roy',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);K.at(.37,()=>{face(n,foe.pos);n.rate=22});return {n,spot,ent,f}}
const fingers=(K,n)=>K.hand(nf(n),'aR',.07);
// Flame Alchemy Snap (Brotherhood: Roy snaps his ignition glove; the spark is carried along a channel of oxygen he
// controls with alchemy, and the target explodes in a burst of fire, his signature attack): Roy strides in, raises
// his right hand toward the enemy and snaps; a line of spark streaks across, and the enemy blows up in one rolling
// fireball that swells, then rises away as smoke
MV.flame_snap=(K,me,foe)=>{const {n,spot,ent}=royIn(K,me,foe);
 K.at(.4,()=>{n.pose={aR:-1.5,aRz:-.15,aRf:-.35,aL:-.15,look:.05}});K.at(.58,()=>{n.rate=40;n.pose={aR:-1.52,aRz:-.15,aRf:-.05,aL:-.15,look:.05}});
 K.at(.6,()=>{const a=fingers(K,n),b=K.chest(foe);zap(K,a,.12,3,0xffd040,.08);const sk=K.glow(.07,0xfff0a0,1);sk.castShadow=false;sk.position.copy(a);
  K.add(sk,(e)=>{const k=clamp01(e.t/.12);sk.position.lerpVectors(a,b,k);const t=fxBox(K,.035,.035,.035,0xffc040,1);t.position.copy(sk.position);K.add(t,(e2)=>{t.material.opacity=1-e2.t/.18;return e2.t<.18});return k<1})});
 K.at(.73,()=>{
  K.impact(.14,2.4);K.knock(foe,1.0,.3);K.ring(K.chest(foe),0xffa040,1.6,.3,.6);K.scorch(foe.pos,1.1,0x2a1a10,.6,6);embers(K,K.chest(foe),12)});
 K.lamp(0xff8a2a,(e)=>e.t<1.7&&[K.chest(foe),e.t<.73?0:e.t<1.2?1.3:Math.max(0,1.3-(e.t-1.2)/.4*1.3)],1.6);
 K.at(1.2,()=>{n.rate=14;n.pose=Object.assign({},REST)});bye(K,n,spot,ent,1.3,.45);return .73};
// Ignition Cloth Gloves (Brotherhood: Roy's white gloves are woven from ignition cloth, the red flame array stitched on
// the back; he tugs them on before a fight, and a light flick throws precise little flames): Roy pulls the glove on
// tight at the wrist, the red array on the back of his hand glows, then he flicks his fingers and a small, exact flame
// darts across and sets the enemy alight
MV.ignition_gloves=(K,me,foe)=>{const {n,spot,ent}=royIn(K,me,foe);
 K.at(.38,()=>{n.rate=18;n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.1,aLz:.55,aLf:-1.3,look:-.25}});K.at(.55,()=>{n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-.9,aLz:.55,aLf:-1.55,look:-.25}});K.at(.68,()=>{n.pose={aR:-1.0,aRz:-.35,aRf:-1.1,aL:-1.1,aLz:.5,aLf:-1.3,look:-.2}});
 const c=new K.T.Mesh(new K.T.RingGeometry(.035,.06,16),K.BM(0xff3a1a,.95));c.castShadow=false;const cr=fxBox(K,.06,.012,.012,0xff3a1a,.95);c.add(cr);
 K.at(.4,()=>K.add(c,(e)=>{if(!n.o.parent)return false;n.o.updateMatrixWorld(true);c.position.copy(n.b.aRf.localToWorld(K.V(0,-.42,-.075)));c.lookAt(K.s.cam.position);c.material.opacity=.35+.6*clamp01((e.t-.3)/.15);cr.material.opacity=c.material.opacity;c.scale.setScalar(1+Math.sin(e.t*12)*.12);return e.t<1.0}));
 K.at(.85,()=>{n.rate=34;n.pose={aR:-1.45,aRz:-.2,aRf:-.4,aL:-.2,look:.05}});K.at(.95,()=>{n.pose={aR:-1.5,aRz:-.25,aRf:-.1,aL:-.2,look:.05}});
 K.at(.97,()=>{const a=fingers(K,n);for(let i=0;i<4;i++)spray(K,a.clone(),i%2?0xffd040:0xff6a1a,.5);const fl=flameBody(K,.08,.24);fl.position.copy(a);fly(K,fl,a,K.chest(foe),.22,.35,()=>{fl.parent&&fl.parent.remove(fl)});K.add(K.group(),(e)=>{fl.userData.flick(e.t);return e.t<.22})});
 K.at(1.19,()=>{K.knock(foe,.15,0);embers(K,K.chest(foe),5)});
 K.at(1.35,()=>{n.rate=14;n.pose=Object.assign({},REST)});bye(K,n,spot,ent,1.45,.45);return 1.19};

// Roy Mustang (Brotherhood: the Flame Alchemist; a snap of the ignition glove and a long stream of fire snakes through
// the air at his target): Roy strides in beside Ed, raises his gloved hand and snaps; a serpent of flame uncoils from
// his fingers, winds across the field and wraps the enemy in fire
MV.mustang=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.0).addScaledVector(f,.2),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'roy',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=20;n.pose={aR:-1.45,aRz:-.15,aRf:-.2,aL:-.1,look:.05}});
 K.at(.55,()=>{n.o.updateMatrixWorld(true);const a=K.hand(nf(n),'aR',.06),b=K.chest(foe),be=b.clone().addScaledVector(b.clone().sub(a).setY(0).normalize(),-.5);zap(K,a,.15,3,0xffd040,.1);const pts=[];for(let i=0;i<=8;i++){const k=i/8;const p=a.clone().lerp(be,k);p.addScaledVector(r,Math.sin(k*Math.PI*2)*.55*(1-k*.4));p.y+=Math.sin(k*Math.PI)*.5;pts.push(p)}
  for(let i=0;i<6;i++){const aa=i/6*Math.PI*2;pts.push(b.clone().add(K.V(Math.cos(aa)*.55,-.4+i*.12,Math.sin(aa)*.55)))}stroke(K,pts,{kind:'fire',r:.16,seg:70},.4,1.0)});
 K.at(.88,()=>{K.impact(.1,1.8);K.knock(foe,.7,.15);K.scorch(foe.pos,1,0x2a1a10,.55,6);embers(K,K.chest(foe),10)});
 K.lamp(0xff7a2a,(e)=>e.t<1.8&&[K.chest(foe),e.t<.55?0:e.t<1.4?1.2:Math.max(0,1.2-(e.t-1.4)/.4*1.2)],1.5);
 K.at(1.4,()=>{n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.5,'walk',{pre:'wave',speed:3.4});return .88};
// Ling Yao (Brotherhood: the Xingese prince, a swift swordsman with a dao): he sprints in, leaps and cuts down on the
// enemy, cuts back across on landing, and back-flips clear out of reach
MV.ling=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=spotBy(K,me,foe,1.0,.25),ent=me.pos.clone().addScaledVector(r,2.4);const n=spawn(K,'ling',ent,K.toward(me));n.rate=30;
 K.at(0,()=>K.add(K.group(),(e)=>{const k=clamp01(e.t/.45);n.o.position.lerpVectors(ent,spot,ease(k));n.o.position.y=Math.sin(clamp01((e.t-.25)/.25)*Math.PI)*.8;face(n,foe.pos);if(e.t<.25)legs(n.b,e.t,1);else legs(n.b,0,0);return e.t<.5}));
 K.at(.2,()=>{n.pose={aR:-2.8,aRz:.2,aRf:-.6,aL:-1.2,aLz:-.4,lL:-1.0,lR:.5}});K.at(.42,()=>{n.pose={aR:-.6,aRz:-.3,aRf:-.1,aL:-.5,lean:.4,crouch:.25}});
 K.at(.62,()=>{n.pose={aR:-1.5,aRz:1.2,aRf:-.2,twist:.6,lean:.2,crouch:.2}});K.at(.72,()=>{n.pose={aR:-1.4,aRz:-1.1,aRf:-.1,twist:-.7,lean:.3,crouch:.15}});
 K.at(.5,()=>{K.impact(.06,1.4);K.knock(foe,.25,0);spray(K,K.chest(foe),0xffffff,1)});K.at(.78,()=>{K.impact(.07,1.5);K.knock(foe,.5,0);K.ring(K.chest(foe),0xffffff,.9,.2,.5)});
 const back=spot.clone().addScaledVector(f,-1.5);K.at(.9,()=>{n.pose={crouch:.3,aR:-.3,aRz:.4,aL:-.3,aLz:-.4};K.add(K.group(),(e)=>{const k=clamp01(e.t/.4);n.o.position.lerpVectors(spot,back,k);n.o.position.y=Math.sin(k*Math.PI)*.9;n.pose.lL=n.pose.lR=-1.2*Math.sin(k*Math.PI);return k<1})});
 S3.ex(K,n,me,1.35,'leap',{h:4.5,dist:9});return .5};
// Izumi Curtis (Brotherhood: Ed's teacher; she claps like Ed, slams the ground and works it at speed): she strides in,
// claps, slams both palms down, and a ring of blue alchemy rushes out under Ed; stone pillars spring up round him in a
// circle and sink again, a lesson at full speed
MV.izumi=(K,me)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.0).addScaledVector(f,-.3),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'izumi',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,me.pos.clone().addScaledVector(f,1.25));n.rate=24;n.pose={aR:-1.2,aRz:-.5,aRf:-1.1,aL:-1.2,aLz:.5,aLf:-1.1}});K.at(.45,()=>{const p=K.hand(nf(n),'aR').lerp(K.hand(nf(n),'aL'),.5);zap(K,p,.3,5);S3.kit.halo(K,p,.5,.35,0x5ab4ff,{o:.9})});
 K.at(.55,()=>{n.pose={crouch:.5,lean:.6,aR:-.75,aRf:-.25,aL:-.75,aLf:-.25,look:-.25}});
 // the floor answers: a wall of square stone pillars shoots up across the front, taller than they are
 const c0=me.pos.clone().addScaledVector(f,1.25),s=K.V(f.z,0,-f.x);
 K.at(.66,()=>{zap(K,n.o.position.clone().setY(.1),.5,5);const a=n.o.position.clone().setY(.08);for(let i=0;i<7;i++)K.at(i*.035,()=>{const p=c0.clone().addScaledVector(s,(i-3)*.42);const g=bolt(K,a,p.clone().setY(.1),ALC,7,.05);K.add(g,e=>e.t<.12);zap(K,p.clone().setY(.2),.6,3)});S3.kit.halo(K,c0.clone().setY(.4),2.2,.8,0x3a94ff,{o:.7});K.impact(.05,1.2)});
 for(let i=0;i<7;i++){const p=c0.clone().addScaledVector(s,(i-3)*.42).addScaledVector(f,-.1*Math.abs(i-3)*.6);const h=[1.05,1.45,1.8,2.1,1.7,1.5,1.0][i],pl=stoneBox(K,.38,h,.38,i%2?STONE:STONED);pl.rotation.y=Math.atan2(f.x,f.z);rise(K,pl,p,.7+Math.abs(i-3)*.04,.14,1.0,.25)}
 K.at(.86,()=>{K.impact(.06,1.8);for(const i of [-2,0,2])K.dust(c0.clone().addScaledVector(s,i*.45),5,.28,0xa09888,1)});K.at(1.3,()=>{n.pose={}});S3.ex(K,n,me,1.5,'run',{dir:K.V(1,0,.25),speed:6.5,dist:6.5});return 0};
// Winry's Wrench (Brotherhood: Winry, Ed's automail mechanic, never without her big wrench): she hurries in, sets the
// wrench to the bolt at Ed's automail shoulder and cranks it round, sparks and a fresh shine; Ed rolls the arm, good
// as new
MV.winry=(K,me)=>{S3.tj.body(K,me,[[1.05,{lean:-.1,twist:.35,lL:.2,lR:-.1}],[1.2,{lean:.2,twist:-.35,lL:-.3,lR:.25}],[1.5,{lean:.08}],[1.8,{}]]);const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,.55).addScaledVector(f,-.15),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'winry',ent,K.toward(me));enterRun(K,n,ent,spot,0,.38);
 K.at(.4,()=>{face(n,me.pos);n.rate=20});for(let i=0;i<3;i++){K.at(.45+i*.2,()=>{n.pose={aR:-1.9,aRz:-.4,aRf:-.6,aL:-1.2,aLz:.2,aLf:-.8}});K.at(.55+i*.2,()=>{n.pose={aR:-1.3,aRz:.3,aRf:-1.2,aL:-1.2,aLz:.2,aLf:-.8};const p=K.hand(me,'aR').lerp(K.chest(me),.5).add(K.V(0,.25,0));for(let j=0;j<3;j++)spray(K,p.clone(),0xffe080,.5)})}
 K.at(.5,()=>heal(K,K.chest(me),10));
 swing(K,me,[[0,{}],[1.05,{aR:-.4,aRf:-1.6,aRz:.3}],[1.2,{aR:-1.6,aRf:-.2,aRz:-.2}],[1.35,{aR:-.4,aRf:-1.6}],[1.5,UP]],{hold:.05,rate:20});
 K.at(1.15,()=>{n.pose={aR:-2.4,aRz:.2,aRf:-.3}});S3.ex(K,n,me,1.4,'run',{pre:'wave',speed:6.5});return 0};
// Gate of Truth (Brotherhood: a vast stone double door carved with the Tree of Life; it opens on a huge eye and black
// arms that drag the alchemist in and take a toll): the Gate rises behind Ed; its doors swing open on a giant eye,
// small black hands reach out and clutch at him, take their toll, and a pale light floods over him as it closes
MV.gate_truth=(K,me)=>{const o0=me.o,f=fwd(K,me);const gp=me.pos.clone().addScaledVector(f,.7).add(K.V(-1.5,0,0)).setY(0);const G=K.group();G.position.copy(gp);{const d=K.s.camBase.clone().setY(0).normalize().addScaledVector(f,.35);G.rotation.y=Math.atan2(d.x,d.z)}
 const DC=0xb8b0a0,DD=0x8a8274;G.add(K.box(2.3,.25,.5,DD,0,3.05,0),K.box(.22,3.0,.5,DD,-1.06,1.5,0),K.box(.22,3.0,.5,DD,1.06,1.5,0),K.box(2.4,.12,.6,DD,0,.06,0));
 const inner=K.box(1.9,2.8,.06,0x08080c,0,1.45,-.05);G.add(inner);const eye=K.group(K.ball(.42,0xf2f0ea,0,0,0,1),K.ball(.2,0x14141a,0,0,.32,1));eye.position.set(0,1.6,-.02);eye.children[0].scale.z=.5;G.add(eye);
 const door=(s)=>{const d=K.group();d.position.set(s*.95,0,.12);const p=K.box(.95,2.8,.12,DC,-s*.475,1.45,0);d.add(p);for(let i=0;i<5;i++)d.add(K.box(.7,.04,.02,DD,-s*.475,.4+i*.55,.07));d.add(K.box(.04,2.4,.02,DD,-s*.475,1.45,.07));G.add(d);return d};
 const dL=door(-1),dR=door(1);G.userData.h=3.2;
 rise(K,G,gp,.05,.4,1.95,.35);
 K.at(.55,()=>K.add(K.group(),(e)=>{const k=e.t<.3?ease(e.t/.3):e.t>1.0?1-ease(clamp01((e.t-1.0)/.3)):1;dL.rotation.y=k*1.4;dR.rotation.y=-k*1.4;eye.children[1].position.x=Math.sin(e.t*3)*.06;return e.t<1.35}));
 const arms=[];for(let j=0;j<6;j++){const a=K.group();for(let i=0;i<8;i++){const s=K.box(.07,.07,.07,0x0a0a0e);s.castShadow=false;a.add(s)}const h=K.group(K.box(.14,.12,.05,0x0a0a0e,0,0,0));for(let q=0;q<4;q++)h.add(K.box(.025,.1,.025,0x0a0a0e,-.045+q*.03,.09,0));a.add(h);arms.push(a)}
 K.at(.8,()=>arms.forEach((a,j)=>{const st=gp.clone().add(K.V((j%3-1)*.5,1.0+Math.floor(j/3)*.9,0)).addScaledVector(f,.1);const tg=K.chest(me).add(K.V((j%3-1)*.18,(Math.floor(j/3)-.5)*.4,0));const ph=j*1.3;
  K.add(a,(e)=>{if(me.o!==o0)return false;const k=e.t<.3?ease(e.t/.3):e.t>.55?1-ease(clamp01((e.t-.55)/.25)):1;const end=st.clone().lerp(tg,k);a.children.forEach((s,i)=>{const u=i/8,p=st.clone().lerp(end,u);p.y+=Math.sin(u*Math.PI*2+e.t*8+ph)*.12*(1-u*.5);p.addScaledVector(K.V(f.z,0,-f.x),Math.cos(u*Math.PI*1.5+e.t*6+ph)*.1);s.position.copy(p)});a.children[8].position.copy(end);a.children[8].lookAt(K.chest(me));return e.t<.85})}));
 K.at(1.05,()=>{K.impact(.04,.8);K.pose(me,{crouch:.2,lean:-.15,look:-.1},.3)});
 K.at(1.25,()=>{heal(K,K.chest(me),14,0xffffff);K.aura(me,.6,1.0,0xf4f0e0,0xffffff)});
 K.lamp(0xe8e4ff,(e)=>e.t<2.2&&[gp.clone().add(K.V(0,1.6,0)),e.t<.55?0:e.t<1.6?.8:Math.max(0,.8-(e.t-1.6)*2)],1.1);return 0};
// Transmutation Circle, the mirrored array (Brotherhood: a circle can be drawn to flip a reaction's direction): Ed
// claps and presses the ground; a circle blazes up under him and its mirror image under the enemy; they turn against
// each other, and arcs of alchemy run from the enemy's circle across the ground into Ed's
MV.mirror_trans=(K,me,foe)=>{const o0=me.o;swing(K,me,[[0,PRE],[.12,CLAP],[.25,CLAP],[.4,DOWN],[1.3,DOWN],[1.5,UP]],{hold:.05,rate:22});clapAt(K,me,.12);
 const A=tcircle(K,.75),B=tcircle(K,.75,0x9ad8ff);
 const show=(c,p,dir)=>K.add(c,(e)=>{c.position.copy(p()).setY(.08);c.rotation.y=dir*e.t*2.2;const o=e.t<.15?e.t/.15:e.t>1.0?Math.max(0,1-(e.t-1.0)/.25):1;c.userData.op(.9*o);c.scale.setScalar(.6+Math.min(1,e.t/.15)*.4);return e.t<1.25});
 K.at(.42,()=>{show(A,()=>me.pos,1);zap(K,me.pos.clone().setY(.1),.5,4)});K.at(.5,()=>{show(B,()=>foe.pos,-1);zap(K,foe.pos.clone().setY(.1),.5,4)});
 for(let i=0;i<4;i++)K.at(.7+i*.14,()=>{const a=foe.pos.clone().setY(.12),b=me.pos.clone().setY(.12);const g=bolt(K,a,b,ALC,9,.045);K.add(g,(e)=>{g.visible=Math.sin(e.t*70)>-.3;return e.t<.12});K.flatRing(me.pos.clone().setY(.1),ALC,.9,.2,.5)});
 K.lamp(ALC,(e)=>e.t<1.7&&[me.pos.clone().lerp(foe.pos,.5).add(K.V(0,.5,0)),e.t<.42?0:e.t<1.4?.7:Math.max(0,.7-(e.t-1.4)*2.5)],1);return 0};
// May Chang: Alkahestry (Brotherhood: Xingese alkahestry heals through the earth's flow; she throws kunai to mark a
// circle from a distance; Xiao-Mei rides on her shoulder): May dashes in and flings five kunai that stick in the ground
// round Ed; a golden-green five-point circle joins them and healing light rises through him
MV.may_chang=(K,me)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,1.2).addScaledVector(f,-.4),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'may',ent,K.toward(me));enterRun(K,n,ent,spot,0,.34);
 K.at(.36,()=>{face(n,me.pos);n.rate=26;n.pose={aR:-2.2,aRz:.4,aRf:-.6,aL:-.4}});K.at(.46,()=>{n.pose={aR:-1.1,aRz:-.5,aRf:-.1,aL:-.4,lean:.2}});
 const pts=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2-Math.PI/2;pts.push(me.pos.clone().add(K.V(Math.cos(a)*.85,.05,Math.sin(a)*.85)))}
 K.at(.48,()=>{const h=K.hand(nf(n),'aR');pts.forEach((p,i)=>{const k=K.group(K.cone(.06,.22,0x4a4e5a,0,0,0,4),K.box(.04,.12,.04,0xd8c070,0,-.16,0));k.children.forEach(m=>m.castShadow=false);K.at(i*.03,()=>fly(K,k,h.clone(),p.clone().add(K.V(0,.1,0)),.24,.4,()=>K.dust(p,1,.12)))})});
 const lines=K.group();K.at(.85,()=>{for(let i=0;i<5;i++){const a=pts[i],b=pts[(i+2)%5];const l=fxBox(K,.05,.012,a.distanceTo(b),0xb8f070,.9);l.position.copy(a).lerp(b,.5).setY(.09);l.lookAt(b.clone().setY(.09));lines.add(l)}
  const rg=new K.T.Mesh(new K.T.RingGeometry(.82,.9,40),K.BM(0xf0e060,.9));rg.rotation.x=-Math.PI/2;rg.position.copy(me.pos).setY(.085);lines.add(rg);K.add(lines,(e)=>{const o=e.t<.1?e.t/.1:Math.max(0,1-(e.t-.55)/.25);lines.children.forEach(m=>m.material.opacity=.9*o);return e.t<.8});heal(K,K.chest(me),14,0xc8f080);K.flatRing(me.pos.clone().setY(.1),0xc8f080,1,.3,.5)});
 K.at(1.0,()=>{n.pose={aR:-2.6,aRz:.3,aRf:-.2}});K.at(1.0,()=>K.add(K.group(),(e)=>{if(!n.o.parent)return false;n.b.panda.rotation.z=Math.sin(e.t*16)*.3;n.b.panda.position.y=.7+Math.abs(Math.sin(e.t*12))*.05;return e.t<.4}));
 S3.ex(K,n,me,1.35,'leap',{h:3.2,dist:6.5,spin:1});return 0};
// Olivier Mira Armstrong (Brotherhood: the Northern Wall of Briggs, a lightning-fast sabre): she strides in, draws
// her sabre and in one lunge pierces the enemy's guard; its shield breaks apart like ice; she flicks the blade clean
MV.olivier=(K,me,foe)=>{const f=fwd(K,me),r=K.V(1,0,0),spot=me.pos.clone().addScaledVector(r,.9).addScaledVector(f,.3),ent=spot.clone().add(K.V(2.4,0,0));const n=spawn(K,'olivier',ent,K.toward(me));enterRun(K,n,ent,spot,0,.36);
 K.at(.38,()=>{face(n,foe.pos);n.rate=22;n.pose={aR:-.3,aRz:-.9,aRf:-.6,aL:-.3,aLz:.2,twist:-.3}});K.at(.5,()=>{n.b.saber.visible=true;n.pose={aR:-1.0,aRz:.7,aRf:-.4,twist:.2}});
 const hit=spotBy(K,me,foe,1.25,.15);K.at(.62,()=>{n.rate=40;n.pose={aR:-1.57,aRz:0,aRf:0,aL:.4,lean:.4,crouch:.25,lL:-.7,lR:.4};const a=n.o.position.clone();K.add(K.group(),(e)=>{n.o.position.lerpVectors(a,hit,ease(clamp01(e.t/.12)));return e.t<.12})});
 K.at(.75,()=>{K.impact(.08,1.6);K.knock(foe,.5,0);const c=K.chest(foe);for(let i=0;i<14;i++){const s=fxBox(K,.1,.1,.02,0xbfe4ff,.85);s.position.copy(c).add(K.V((Math.random()-.5)*.6,(Math.random()-.5)*.8,(Math.random()-.5)*.4));const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);
   K.add(s,(e,dt)=>{v.y-=6*dt;s.position.addScaledVector(v,dt);s.rotation.x+=.3;s.rotation.y+=.2;s.material.opacity=.85*(1-e.t/.5);return e.t<.5})}K.ring(c,0xbfe4ff,1.1,.25,.6)});
 K.at(1.0,()=>{n.rate=18;n.pose={aR:-.6,aRz:.5,aRf:-.2,aL:-.2}});K.at(1.25,()=>{n.b.saber.visible=false;n.pose=Object.assign({},REST)});S3.ex(K,n,me,1.3,'walk',{pre:'nod',speed:4.3,legs:1,rate:9});return .75};

Object.assign(S3.meta,{circle:{d:0,len:2.0},spikes:{k:'big',d:1.13,len:2.3},alch_cannon:{k:'big',d:1.62,len:2.4},automail:{d:.62,len:1.3},alchemy_lance:{d:1.08,len:1.5},alphonse:{d:1.03,len:2.0},
 stone:{d:0,len:1.4},exchange:{d:0,len:1.6},watch:{d:0,len:1.4},riza:{d:.68,len:1.6},armstrong:{d:1.2,len:2.0},flame_snap:{k:'big',d:.73,len:1.8},ignition_gloves:{d:1.19,len:1.9},mustang:{k:'big',d:.88,len:1.9},
 ling:{d:.5,len:1.7},izumi:{d:0,len:2.0},winry:{d:0,len:1.8},gate_truth:{k:'big',d:0,len:2.3},mirror_trans:{d:0,len:1.6},may_chang:{d:0,len:1.7},olivier:{d:.75,len:1.7}});
// win pose: Ed punches his right fist up into the air, left hand on his hip, grinning up at it
S3.wins=S3.wins||{};S3.wins.edward=(K,me)=>{K.pose(me,{aR:-2.9,aRz:-.15,aRf:-.3,aL:-.4,aLz:-.9,aLf:-1.6,look:.25,lean:-.05})};
S3.ed={edBuild,soldier,zap,tcircle,rise,stoneBox,fly,fwd,palm};
})();
