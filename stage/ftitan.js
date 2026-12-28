// Zeke's monster on the pixel stage (Attack on Titan): the Female Titan. She fights on the field under Wall Maria.
// Anime: a 14 m Titan built lean and athletic, her body mostly bare muscle (red-pink, the fibres running along each
// limb) with pale skin over the face, the chest and parts of the belly; chin-length blonde hair with a fringe, bright
// blue eyes. Hardened Kick: she crystallises her shin into pale blue-white hardening and swings a high roundhouse,
// the kick that took Eren's head. Crystal Hardening: she drops into her guard, one hand clamped over her nape, and
// crystal spreads over her forearms and the nape. Titan-Calling Scream: head thrown back, a scream that calls the Pure
// Titans, who come running and fall on the enemy. No text, no flashes.
(function(){
'use strict';const S3=window.STAGE3D;if(!S3||!S3.sai||!S3.tj||!S3.dk||!S3.ed||!S3.dn)return;const F=S3.figs,MV=S3.moves;
const {clamp01,ease}=S3.fx;const {swing,spray,fxBox,spawn,enterRun}=S3.tj;const {fwd}=S3.ed;const {REST}=S3.dk;const {person}=S3.sai;const {runTo}=S3.dn;
const spotBy=(K,me,foe,d=1.15,x=0)=>S3.tj.spotBy(K,me,foe,d+Math.max(0,(foe.h||1.8)-1.8)*1.2,x);const hold=(K,me,d)=>{me.flags.hold=K.now()+d};
const MU=0xb24452,MU2=0x8c3042,MU3=0xc65a64,SK=0xc68a8c,HR=0xe8cc78,HR2=0xc8a858,CRY=0xd8ecf8,CRY2=0xa8cce8;
// Built like the Beast Titan: every part one faceted lathe surface (S3.zk), no boxes and no smooth balloons. Muscle
// fibres are painted as bands of darker facets running along each limb; pale skin over the face, chest and belly.
const {surfOf,shell,flush}=S3.zk;
const ss=(a,b,x)=>{const t=clamp01((x-a)/(b-a));return t*t*(3-2*t)};

// Matte, continuous anatomical color on the geometry, not overlays or highlights.
function loft(K,p,rows,col,shade,N=34){
 const P=[],I=[],C=[],T=K.T,base=new T.Color(col),all=[];
 for(let j=0;j<rows.length-1;j++){
  const a=rows[j],b=rows[j+1],steps=shade?5:1;
  for(let k=0;k<steps;k++)all.push([0,1,2,3].map(n=>(a[n]||0)+((b[n]||0)-(a[n]||0))*k/steps));
 }
 all.push(rows.at(-1));
 for(let j=0;j<all.length;j++){
  const [y,x,z,cz=0]=all[j];
  for(let i=0;i<N;i++){
   const a=i/N*Math.PI*2,s=Math.sin(a),c=Math.cos(a),rgb=shade?shade(j/(all.length-1),a,y):base;
   P.push(x*c,y,z*s+cz);
   // Subtle broad ambient shading only; the brighter bands come from anatomy.
   const light=.94+.042*s-.026*c;C.push(light*rgb.r,light*rgb.g,light*rgb.b);
   if(j<all.length-1){const x0=j*N+i,x1=j*N+(i+1)%N;I.push(x0,x0+N,x1,x1,x0+N,x1+N);}
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);
 const m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});m.userData.own=true;
 const o=new T.Mesh(g,m);p.add(o);return o;
}
function oval(K,p,c,x,y,z,a,b,d){const o=new K.T.Mesh(new K.T.SphereGeometry(1,14,9),K.BM(c));o.position.set(x,y,z);o.scale.set(a,b,d);p.add(o);return o}
function ftBuild(K){const g=K.group(),b={},hip=.92,H=.86;b.legH=H;
 const mauve=0xad5a60,face=0xce9b8f,skin=0xc38a7d,shadow=0x865252,blond=0xd5bb79;
 const C=(h)=>new K.T.Color(h),base=C(0x904b4b),deep=C(0x76393f),mid=C(0xad5b54),flesh=C(0xc17867),tendon=C(0xb88e78);
 const band=(x,start,finish,feather=.10)=>ss(start-feather*.65,start+feather*.65,x)*(1-ss(finish-feather*.65,finish+feather*.65,x));
 const lengthBand=(u,a,twist,where,width)=>{
  const d=Math.atan2(Math.sin(a-where-u*twist),Math.cos(a-where-u*twist));return 1-ss(width*.87,width,Math.abs(d));
 };
 const limb=(spread,twist,neck)=> (u,a)=>{
  const gate=band(u,.13,.89,.09),bulge=lengthBand(u,a,twist,Math.PI/2-.28,spread),
   split=lengthBand(u,a,twist*.76,Math.PI/2+.57,spread*.59),
   rim=lengthBand(u,a,twist*.60,-Math.PI/2-.25,spread*.90),
   seam=lengthBand(u,a,twist,Math.PI/2+.20,.15),fascia=lengthBand(u,a,twist*.82,Math.PI/2-.83,.23);
  return base.clone().lerp(deep,seam*gate*.89).lerp(mid,Math.max(split*.88,bulge*.88,rim*.83)*gate)
   .lerp(flesh,Math.max(bulge*.46,split*.39,rim*.46)*gate)
   .lerp(tendon,fascia*gate*neck);
 };
 const grain=limb(.62,.55,.80),thigh=limb(.80,-.58,.62),shin=limb(.72,.46,.77),shoulder=limb(.82,-.40,.73);
 for(const [sd,k] of [[-1,'L'],[1,'R']]){
  const l=K.group();l.position.set(sd*.105,hip,0);g.add(l);
  loft(K,l,[[-.476,.045,.044,.005],[-.430,.071,.073,.010],[-.37,.080,.079,.014],[-.26,.101,.109,.018],[-.14,.118,.114,.007],[-.055,.112,.101],[.025,.091,.086],[.070,.04,.044]],mauve,thigh);
  const sh=K.group();sh.position.y=-H/2;l.add(sh);
  loft(K,sh,[[-.450,.038,.040],[-.37,.046,.047],[-.282,.057,.063,-.009],[-.17,.070,.084,-.020],[-.092,.076,.088,-.009],[.022,.071,.072,.003],[.051,.041,.046]],mauve,shin);
  const ft=K.group();ft.position.y=-H/2;sh.add(ft);
  loft(K,ft,[[-.061,.003,.003,.057],[-.055,.061,.114,.057],[-.034,.064,.116,.06],[.003,.062,.106,.057],[.028,.057,.08,.039],[.052,.043,.044,.001],[.086,.028,.024,-.008]],0xa66561);
  b['l'+k]=l;b['l'+k+'k']=sh;b['l'+k+'ft']=ft;
 }
 b.body=K.group();b.body.position.y=hip;g.add(b.body);
 const torsoRows=[[-.100,.062,.066],[-.064,.167,.105],[.022,.180,.115],[.123,.162,.103],[.238,.132,.093],[.34,.150,.107],[.48,.182,.127],[.568,.198,.126],[.625,.186,.115],[.675,.147,.087],[.735,.071,.068],[.716,.04,.047]];
 // Anatomical panels are baked flush in the shell: broad obliques, rib
 // panels, three abdominal pairs and shoulder/back fascia remain visible wide.
 loft(K,b.body,torsoRows,0xad5a60,(u,a,y)=>{
  const sn=Math.sin(a),ca=Math.abs(Math.cos(a)),front=ss(.09,.78,sn),back=ss(.08,.77,-sn),
    split=band(ca,.18,.69,.08),midline=1-ss(.069,.17,ca),side=band(ca,.57,.95,.09),
    chest=band(y,.426,.613,.022)*band(ca,.19,.81,.10)*front,
    shoulderZone=band(y,.46,.629,.038)*band(ca,.76,1.1,.08),
    inner=front*split*.86,
    abdominal=Math.max(band(y,.106,.177,.013)*.78,band(y,.211,.284,.013),band(y,.316,.387,.013)*.96)*inner,
    oblique=side*front*band(y+.06*ca,.155,.464,.034),
    ribs=side*front*Math.max(band(y,.383,.415,.013),band(y,.453,.489,.013)),
    shoulderBack=back*band(ca,.24,.71,.09)*band(y,.378,.59,.038),
    spine=back*midline*band(y,.20,.67,.036),
    spineRail=back*band(ca,.13,.30,.055)*band(y,.19,.61,.036),
    waist=front*band(y,.048,.098,.028);
  return base.clone().lerp(deep,Math.max(midline*front*band(y,.17,.61,.04)*.89,spine*.89,waist*.44))
   .lerp(mid,oblique*.91).lerp(flesh,Math.max(abdominal,chest*.86,shoulderZone*.62,shoulderBack*.87))
   .lerp(tendon,Math.max(ribs*.70,spineRail*.74,side*band(y,.612,.692,.027)*.48));
 },56);
 loft(K,b.body,[[.649,.068,.068],[.685,.077,.075],[.743,.059,.063,-.004],[.823,.054,.058],[.867,.049,.052],[.892,.03,.029]],skin);
 for(const [sd,k] of [[-1,'L'],[1,'R']]){
  const a=K.group();a.position.set(sd*.215,.6,0);b.body.add(a);
  loft(K,a,[[-.342,.033,.034],[-.301,.050,.052],[-.232,.054,.055,.004],[-.153,.063,.064],[-.076,.075,.076],[.001,.078,.075],[.055,.068,.058],[.083,.028,.026]],mauve,shoulder);
  const f=K.group();f.position.y=-.3;a.add(f);
  loft(K,f,[[-.287,.029,.030],[-.243,.035,.038],[-.178,.043,.044],[-.107,.055,.058,-.005],[-.04,.057,.057],[.021,.048,.045],[.050,.027,.028]],mauve,grain);
  loft(K,f,[[-.395,.010,.013,.011],[-.377,.035,.028,.010],[-.344,.042,.029,.008],[-.304,.040,.028,.002],[-.265,.034,.032]],0xb77970);
  oval(K,f,0xb77970,-sd*.034,-.317,.016,.018,.039,.023).rotation.z=sd*.33;
  b['a'+k]=a;b['a'+k+'f']=f;a.userData.len=.32;f.userData.len=.37;
 }
 b.head=K.group();b.head.position.y=.85;b.body.add(b.head);const h=b.head;

 // Annie's Titan face: pointed planes and exposed cheek striping, no soft blush or gloss.
 const FR=[[-.047,.017,.021,.062],[-.024,.048,.052,.047],[.022,.068,.079,.025],[.064,.090,.090,.019],[.095,.103,.098,.014],[.127,.108,.106,.010],[.167,.114,.113,.008],[.204,.119,.112,.007],[.238,.124,.113,.000],[.278,.117,.105,-.004],[.320,.077,.080,-.009],[.352,.012,.016,-.009]];
 function ringAt(y){
  let j=1;while(j<FR.length-1&&FR[j][0]<y)j++;
  const A=FR[j-1],B=FR[j],k=clamp01((y-A[0])/(B[0]-A[0]));return [A[1]+(B[1]-A[1])*k,A[2]+(B[2]-A[2])*k,A[3]+(B[3]-A[3])*k];
 }
 const bump=(x,m,w)=>Math.max(0,1-Math.abs(x-m)/w);
 function shape(x,y){
  const abs=Math.abs(x),orbit=bump(abs,.057,.041)*bump(y,.176,.045),
   brow=bump(abs,.054,.051)*bump(y,.214,.031),nose=bump(abs,0,.042)*bump(y,.133,.063),
   cheek=bump(abs,.085,.051)*bump(y,.109,.073),chin=bump(abs,0,.060)*bump(y,.029,.042);
  return -.019*orbit+.016*brow+.034*nose-.014*cheek+.012*chin;
 }
 function skinDepth(x,y){const [rx,rz,cz]=ringAt(y),q=Math.min(.997,(x/rx)**2);return cz+rz*Math.sqrt(1-q)+shape(x,y);}
 const Pface=[],Iface=[],Cface=[],rings=46,points=54;
 const bone=new K.T.Color(0xb88f7a),tissue=new K.T.Color(0x985f55),darkBone=new K.T.Color(0x9d7668);
 for(let j=0;j<=rings;j++){
  const y=-.047+.399*j/rings,[rx,rz,cz]=ringAt(y);
  for(let i=0;i<points;i++){
   const a=i/points*2*Math.PI,cs=Math.cos(a),sn=Math.sin(a),x=rx*cs;
   Pface.push(x,y,cz+rz*sn+(sn>0?shape(x,y)*ss(0,.45,sn):0));
   const hollow=bump(Math.abs(x),.089,.043)*bump(y,.109,.092),temple=ss(.42,.82,Math.abs(cs))*ss(.076,.145,y)*(1-ss(.245,.305,y));
   const c=bone.clone().lerp(tissue,Math.min(.77,.68*hollow+.42*temple)).lerp(darkBone,(1-ss(-.65,.42,sn))*.19);
   Cface.push(c.r,c.g,c.b);
   if(j<rings){const q=j*points+i,r=j*points+(i+1)%points;Iface.push(q,q+points,r,r,q+points,r+points);}
  }
 }
 const gf=new K.T.BufferGeometry();gf.setAttribute('position',new K.T.Float32BufferAttribute(Pface,3));gf.setAttribute('color',new K.T.Float32BufferAttribute(Cface,3));gf.setIndex(Iface);
 const mf=new K.T.MeshBasicMaterial({vertexColors:true,toneMapped:false});mf.userData.own=true;h.add(new K.T.Mesh(gf,mf));
 function facet(color,verts,pad=.003,parent=h,zoff=0,yoff=0){
  const geo=new K.T.BufferGeometry(),tri=K.T.ShapeUtils.triangulateShape(verts.map(([x,y])=>new K.T.Vector2(x,y)),[]),P=[];
  function split(a,b,c,n){
   if(!n){for(const [x,y] of [a,b,c])P.push(x,y-yoff,skinDepth(x,y)+pad-zoff);return;}
   const m=(u,v)=>[(u[0]+v[0])*.5,(u[1]+v[1])*.5],ab=m(a,b),bc=m(b,c),ca=m(c,a);
   split(a,ab,ca,n-1);split(ab,b,bc,n-1);split(ca,bc,c,n-1);split(ab,bc,ca,n-1);
  }
  for(const [a,b,c] of tri)split(verts[a],verts[b],verts[c],2);
  geo.setAttribute('position',new K.T.Float32BufferAttribute(P,3));const m=K.BM(color);m.side=K.T.DoubleSide;m.toneMapped=false;
  const item=new K.T.Mesh(geo,m);item.castShadow=false;parent.add(item);return item;
 }
 const hair=K.group();h.add(hair);
 const pp=[],ix=[],hc=[],T=K.T,N=46,M=13;
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
  const a=i/N*2*Math.PI,c=Math.cos(a),s=Math.sin(a),front=ss(.03,.83,s),u=j/M;
  const end=2.64-front*(.92+.38*ss(-.3,.65,c))+.13*front*Math.cos(a*4+.7),k=u*end,r=Math.sin(k);
 const blonde=new T.Color(0xd4bb80), darker=new T.Color(0xad925f),strand=.5+.5*Math.sin(6*a+.9*u);const mix=blonde.lerp(darker,.33*ss(.45,.82,strand)*ss(.18,.68,u)+.14*(1-front));hc.push(mix.r,mix.g,mix.b);
  const skirt=ss(.61,1,u)*(1-front);pp.push(.153*c*r+c*skirt*.041-.009*u,.228+.135*Math.cos(k)-skirt*.082,-.01+.135*s*r+s*skirt*.043);
  if(j<M){const p=j*N+i,q=j*N+(i+1)%N;ix.push(p,q,p+N,q,q+N,p+N);}
 }
 const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(pp,3));hg.setAttribute('color',new T.Float32BufferAttribute(hc,3));hg.setIndex(ix);const hm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});hm.userData.own=true;hair.add(new T.Mesh(hg,hm));
 loft(K,hair,[[.053,.008,.010,-.108,.082],[.107,.019,.022,-.108,.113],[.168,.031,.031,-.089,.125],[.222,.049,.037,-.062,.130],[.276,.063,.038,-.034,.116],[.321,.051,.028,-.009,.093],[.345,.027,.018,.016,.065]],blond);
 loft(K,hair,[[.090,.006,.008,.115,.060],[.136,.021,.024,.110,.092],[.186,.024,.027,.095,.114],[.244,.034,.033,.066,.122],[.303,.033,.028,.035,.090],[.340,.018,.017,.020,.070]],0xc8ad70);

 for(const q of [-1,1]){
  const paint=(col,xy,z)=>facet(col,xy.map(([x,y])=>[x*q,y]),z);
  // Brow casts naturally into a single narrow lower-facing eye opening.
  paint(0x8b5d50,[[.012,.185],[.051,.213],[.096,.212],[.099,.182],[.074,.157],[.045,.151],[.018,.165]],.004);
  paint(0xc5c5b5,[[.023,.178],[.058,.187],[.091,.190],[.078,.173],[.047,.164],[.030,.169]],.006);
  paint(0x4d7580,[[.045,.184],[.067,.188],[.073,.180],[.064,.169],[.048,.169],[.040,.176]],.009);
  paint(0x875b50,[[.027,.156],[.055,.156],[.089,.173],[.088,.155],[.058,.131],[.038,.137]],.0048);
  // Two broad cheek-fiber breaks are enough at real game resolution.
  paint(0xaf7968,[[.052,.153],[.070,.155],[.069,.143],[.056,.137],[.043,.138]],.006);
  paint(0xaf7968,[[.075,.159],[.092,.168],[.089,.154],[.071,.138],[.064,.141]],.006);
  paint(0x87554e,[[.049,.128],[.086,.125],[.073,.086],[.058,.061],[.052,.078]],.004);
  paint(0xb68b74,[[.072,.127],[.099,.139],[.087,.105],[.073,.082],[.063,.081]],.005);
 }
 facet(0x835b51,[[-.027,.113],[0,.103],[.024,.112],[.012,.102],[-.015,.099]],.004);
 const mouth=facet(0x65463e,[[-.046,.068],[-.026,.066],[0,.072],[.025,.066],[.046,.069],[.026,.058],[0,.061],[-.028,.058]],.006);
 facet(0xaa8373,[[-.044,.058],[0,.058],[.039,.057],[.028,.047],[0,.044],[-.028,.048]],.005);
 const jaw=K.group();jaw.position.set(0,.071,.119);h.add(jaw);
 facet(0x5e423f,[[-.051,.071],[.051,.071],[.041,.030],[.026,.016],[-.023,.018],[-.042,.035]],.023,jaw,.119,.071);
 facet(0xc8bd9f,[[-.039,.066],[.039,.066],[.029,.051],[-.025,.051]],.026,jaw,.119,.071);
 jaw.visible=false;b.jaw=jaw;
 // the hardening crystal (hidden): faceted shards over the right shin, both forearms, and the nape
 const cry=(par,n,r,y0,y1,z=0)=>{const G=K.group();for(let i=0;i<n;i++){const c=K.ball(r*(.8+((i*7)%5)*.07),i%2?CRY:CRY2,((i%3)-1)*r*.4,y0+(y1-y0)*i/(n-1),z+((i%2)-.5)*.02,0);c.scale.set(1,1.4,1);c.rotation.set(i*.5,i*.9,i*.3);c.castShadow=false;G.add(c)}G.visible=false;par.add(G);return G};
 b.cryShin=cry(b.lRk,7,.075,-.03,-.4,.012);b.cryArmL=cry(b.aLf,5,.065,-.03,-.24);b.cryArmR=cry(b.aRf,5,.065,-.03,-.24);b.cryNape=cry(b.body,4,.07,.72,.86,-.06);
 g.scale.setScalar(3.1);g.userData.b=b;return g}
F.ftitan={height:5.6,back:1.2,top:6.65,rest:{aR:.06,aL:.06,aRz:.3,aLz:-.3,aRf:-.18,aLf:-.18},build:K=>ftBuild(K)};
const FREST={...REST,...F.ftitan.rest};
// crystal grows bit by bit over d seconds (or falls away in pieces)
function grow(K,me,G,t0,d,on){const o0=me.o;K.at(t0,()=>{if(me.o!==o0||!G)return;G.visible=true;const kids=G.children;K.add(K.group(),(e)=>{if(me.o!==o0)return false;const k=clamp01(e.t/d);kids.forEach((c,i)=>{const v=clamp01(k*kids.length-i+(on?0:-.0));c.scale.setScalar(Math.max(.01,on?v:1-v))});if(!on&&k>=1)G.visible=false;
  if(!on&&Math.random()<.5){const s=fxBox(K,.06,.06,.06,CRY,.85);s.castShadow=false;s.position.copy(kids[Math.floor(Math.random()*kids.length)].getWorldPosition(K.V()));const v=K.V((Math.random()-.5)*1.2,Math.random(),(Math.random()-.5)*1.2);K.add(s,(e2,dt)=>{v.y-=7*dt;s.position.addScaledVector(v,dt);return s.position.y>.03&&e2.t<.7})}return k<1})})}
// heavy footfalls: dust and a small shake on each planted step
function stomp(K,me,t){K.at(t,()=>{const z=Math.max(1,(me.h||1.8)/3);K.dust(me.pos,z>1.5?8:4,.3*Math.min(2,z));K.impact(.03*Math.min(2,z),.6*Math.min(2,z))})}
// Hardened Kick: two long strides in, crystal climbing her shin as she plants, then a full punt: the leg goes far
// back, the hips whip round and the hardened shin sweeps low along the ground into the enemy and sends them flying
MV.ft_kick=(K,me,foe)=>{const o0=me.o;hold(K,me,2.2);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,2.05),0,.5,2.0)});stomp(K,me,.3);stomp(K,me,.55);
 grow(K,me,me.b.cryShin,.35,.3,true);
 swing(K,me,[[0,{lean:.12}],[.55,{crouch:.18,lean:.1,aR:-1.05,aRz:.08,aRf:-1.2,aL:-1.05,aLz:-.08,aLf:-1.2,twist:.35,lL:-.15,lR:.15}],
  [.72,{crouch:.05,lean:-.1,lR:.95,lRz:.05,lRk:1.1,lL:-.1,twist:.5,aR:.3,aRz:.35,aRf:-.6,aL:-1.3,aLz:.32,aLf:-.8,look:.05}],
  [.84,{lR:-.72,lRz:0,lRk:0,lL:.1,lean:-.12,twist:-.35,aR:.6,aRz:.4,aRf:-.4,aL:-1.15,aLz:.22,aLf:-1.1},'in'],[1.0,{lR:-1.45,lRz:0,lean:-.3,twist:-.4},'out'],
  [1.2,{lR:-.5,lRz:.15,lRk:1.0,lean:0,crouch:.1,twist:-.2}],[1.4,{lR:0,lRz:0,lRk:.3,crouch:.25,lean:.1,twist:0}],[1.8,FREST]],{hold:.05,rate:26});
 K.at(.86,()=>{if(me.o!==o0)return;K.impact(.16,3.4);K.knock(foe,1.7,.9,.5);spray(K,K.head(foe),0x9a1020,1);
  for(let j=0;j<10;j++){const s=fxBox(K,.08,.08,.08,j%2?CRY:CRY2,.9);s.castShadow=false;s.position.copy(K.head(foe));const v=K.V((Math.random()-.5)*3,Math.random()*2,(Math.random()-.5)*3);K.add(s,(e,dt)=>{v.y-=8*dt;s.position.addScaledVector(v,dt);return s.position.y>.03&&e.t<.7})}});
 stomp(K,me,1.42);grow(K,me,me.b.cryShin,1.6,.5,false);return .86};
// Crystal Hardening: she drops into her guard, the right hand clamped over her nape and the left forearm across her
// face; crystal creeps over both forearms and the nape and holds; then it cracks and falls away
MV.ft_harden=(K,me,foe)=>{const o0=me.o;hold(K,me,2.6);
 swing(K,me,[[0,FREST],[.3,{crouch:.28,lean:.25,look:-.15,aR:-2.6,aRz:.45,aRf:-2.1,aL:-1.6,aLz:.32,aLf:-1.5,lL:-.15,lR:.2}],[1.9,{crouch:.3,lean:.27,look:-.18,aR:-2.6,aRz:.45,aRf:-2.1,aL:-1.6,aLz:.32,aLf:-1.5,lL:-.15,lR:.2}],[2.4,FREST]],{rate:12});
 grow(K,me,me.b.cryArmL,.3,.45,true);grow(K,me,me.b.cryArmR,.35,.45,true);grow(K,me,me.b.cryNape,.4,.4,true);
 K.at(.4,()=>{if(me.o!==o0)return;const c=K.chest(me),Z=Math.max(1,(me.h||1.8)/3.1);for(let i=0;i<14;i++){const s=fxBox(K,.05*Z,.05*Z,.05*Z,0xf0f8ff,.8);s.castShadow=false;const a=Math.random()*6.28,r=(.6+Math.random()*.4)*Z;s.position.copy(c).add(K.V(Math.cos(a)*r,(Math.random()-.5)*1.2*Z,Math.sin(a)*r));const to=c.clone().add(K.V((Math.random()-.5)*.4,(Math.random()-.2)*.6,(Math.random()-.5)*.4));const fr=s.position.clone();
  K.add(s,(e)=>{s.position.lerpVectors(fr,to,ease(clamp01(e.t/.4)));s.material.opacity=.8*(1-clamp01((e.t-.3)/.15));return e.t<.45})}});
 grow(K,me,me.b.cryArmL,1.95,.45,false);grow(K,me,me.b.cryArmR,1.95,.45,false);grow(K,me,me.b.cryNape,2.0,.4,false);return .45};
// Titan-Calling Scream: she plants her feet, throws her head back and screams; rings of sound roll out across the
// field and Pure Titans come running past her and fall on the enemy, grabbing and biting, then lurch off
MV.ft_scream=(K,me,foe)=>{const o0=me.o;hold(K,me,3.2);const f=fwd(K,me),sd=K.V(f.z,0,-f.x);
 swing(K,me,[[0,FREST],[.3,{crouch:.15,lean:.1,aR:-.3,aRz:.5,aL:-.3,aLz:-.5,look:-.1}],[.5,{crouch:.08,lean:-.32,look:.55,aR:-.5,aRz:.8,aRf:-.4,aL:-.5,aLz:-.8,aLf:-.4,lL:-.1,lR:.1}],[1.6,{crouch:.08,lean:-.3,look:.55,aR:-.5,aRz:.8,aRf:-.4,aL:-.5,aLz:-.8,aLf:-.4}],[2.0,FREST]],{rate:12});
 K.at(.5,()=>{if(me.o!==o0)return;me.b.jaw.visible=true;K.impact(.08,1.4);K.add(K.group(),(e)=>{if(me.o!==o0)return false;if(e.t%.22<.02&&e.t<1.1){const p=K.head(me);K.ring(p,0xf4f0e8,(.6+e.t*.6)*2,.5,.55);K.flatRing(me.pos.clone().setY(.1),0xe8dcc8,1.8+e.t*2.6,.5,.35)}
  if(Math.random()<.3){const s=fxBox(K,.12,.12,.12,0xf0ece4,.5);s.castShadow=false;s.position.copy(K.head(me)).add(K.V((Math.random()-.5)*.3,0,(Math.random()-.5)*.3));K.add(s,(e2)=>{s.position.y+=.02;s.scale.setScalar(1+e2.t*3);s.material.opacity=.5*(1-e2.t/.6);return e2.t<.6})}
  if(e.t>1.15){me.b.jaw.visible=false;return false}return true})});
 // the Pure Titans answer: running in from the flanks, past her, onto the enemy
 const L=[['ptitan_a',1.2,.75],['ptitan_c',-1.3,.95]];
 L.forEach(([fig,x,t0],i)=>{const ent=me.pos.clone().addScaledVector(sd,x*2.8).addScaledVector(f,-1.6),spot=foe.pos.clone().addScaledVector(f,-1.9).addScaledVector(sd,x*1.0);
  const n=spawn(K,fig,ent,1);n.rate=12;n.full=true;n.o.visible=false;K.at(t0,()=>{n.o.visible=true});enterRun(K,n,ent,spot,t0,.8);
  K.at(t0+.8,()=>{if(!n.o.parent)return;n.pose={aR:-1.4,aRz:-.3,aL:-1.4,aLz:.3,lean:.35,look:-.1,crouch:.1}});
  K.at(t0+1.0+i*.15,()=>{if(!n.o.parent)return;n.pose={aR:-1.35,aRz:-.3,aL:-1.35,aLz:.3,lean:1.0,look:-.5,crouch:.22};K.impact(.08,1.6);K.knock(foe,.12,.02);spray(K,K.chest(foe),0x9a1020,1)});
  K.at(t0+1.5,()=>{if(n.o.parent)n.pose={...REST}});S3.ex(K,n,me,t0+1.7,'walk')});
 return 1.85};
S3.wins.ftitan=(K,me)=>{K.pose(me,{aR:-.2,aRz:.1,aL:-.2,aLz:-.1,look:.12,lean:-.05,crouch:.02})};
S3.groundFor=Object.assign(S3.groundFor||{},{'Female Titan':'shiganshina'});
S3.meta=Object.assign(S3.meta||{},{ft_kick:{d:.86,len:2.0},ft_harden:{d:.45,len:2.4,k:'quick'},ft_scream:{d:1.85,len:3.1,k:'big'}});

// ---------------- Pure Titan (the monster) ----------------
// Pure Titans (anime): naked, mindless, a fixed wide grin; slow lumbering walk. Titan Stomp: it lumbers in, lifts a
// foot high and brings it down on the enemy, the ground jumping under it. Steam Regeneration: steam pours off its body
// as its wounds close. Titan Grab: it reaches down, its hand closing round the enemy's middle from the side, lifts
// them to its gaping mouth and squeezes, then lets them drop.
function lumber(K,me,t0,d,n){for(let i=0;i<n;i++)stomp(K,me,t0+(i+1)*d/n)}
MV.titan_stomp=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.5),0,.7,2.1)});lumber(K,me,.05,.7,3);
 swing(K,me,[[0,{lean:.08}],[.8,{lean:-.05,look:-.2,aR:-.6,aRz:.5,aL:-.6,aLz:-.5,lR:-1.25,lL:.1}],[1.1,{lean:-.1,look:-.25,aR:-.7,aRz:.6,aL:-.7,aLz:-.6,lR:-1.35,lL:.12}],[1.22,{lean:.2,look:-.3,aR:-.2,aL:-.2,lR:-.1,lL:0},'in'],[1.7,{lean:.1,look:-.2}],[2.1,REST]],{rate:16});
 K.at(1.22,()=>{if(me.o!==o0)return;const at=foe.pos.clone();K.impact(.2,4);K.knock(foe,.3,.02);K.pose(foe,{crouch:.45,lean:.35,look:-.3},.8);spray(K,K.chest(foe),0x9a1020,1);K.dust(at,14,.4);K.flatRing(at.clone().setY(.1),0xb8a888,2.6,.6,.6);
  for(let i=0;i<8;i++){const c=fxBox(K,.9,.04,.1,0x2a2018,.9);c.castShadow=false;const a=i/8*6.28+Math.random()*.3;c.position.copy(at).add(K.V(Math.cos(a)*.6,.08,Math.sin(a)*.6));c.rotation.y=-a;K.add(c,(e)=>{c.material.opacity=.9*(1-clamp01((e.t-1)/.4));return e.t<1.4})}});
 return 1.22};
MV.titan_steam=(K,me,foe)=>{const o0=me.o;hold(K,me,2.4);
 swing(K,me,[[0,REST],[.3,{lean:-.1,look:.2,aR:-.3,aRz:.3,aL:-.3,aLz:-.3}],[1.9,{lean:-.12,look:.22,aR:-.3,aRz:.32,aL:-.3,aLz:-.32}],[2.2,REST]],{rate:10});
 K.at(.2,()=>{if(me.o!==o0)return;S3.sai.healGlow(K,me,0xf0e8e0,0,1.4,.25);K.add(K.group(),(e)=>{if(me.o!==o0)return false;for(let j=0;j<2;j++)if(Math.random()<.8){const s=fxBox(K,.22,.22,.22,j?0xf4f0ec:0xe0dcd8,.55);s.castShadow=false;s.position.copy(me.pos).add(K.V((Math.random()-.5)*.36*me.h,.4+Math.random()*(me.h||2.6)*.8,(Math.random()-.5)*.3*me.h));const v=K.V((Math.random()-.5)*.3,.9+Math.random()*.5,(Math.random()-.5)*.3);
   K.add(s,(e2,dt)=>{s.position.addScaledVector(v,dt);s.scale.setScalar(1+e2.t*2.2);s.rotation.y+=.02;s.material.opacity=.55*(1-e2.t/1.1);return e2.t<1.1})}return e.t<1.8})});
 return .9};
MV.titan_grab=(K,me,foe)=>{const o0=me.o;hold(K,me,3.0);let held=0;K.flag(me,'touch',1.0);
 K.at(.05,()=>{if(me.o!==o0)return;runTo(K,me,spotBy(K,me,foe,1.55),0,.6,2.6)});lumber(K,me,.05,.6,3);
 // reach down and across, the hand coming round the enemy's side; lift to the mouth; squeeze; drop
 swing(K,me,[[0,{lean:.08}],[.7,{lean:.85,crouch:.2,look:-.5,aR:-1.5,aRz:-.15}],[.9,{lean:1.0,crouch:.25,look:-.5,aR:-1.3,aRz:-.1}],[1.35,{lean:0,crouch:0,look:.05,aR:-1.75,aRz:-.4,aRf:-.35}],[2.0,{lean:.05,look:.05,aR:-1.8,aRz:-.4,aRf:-.5}],[2.15,{aR:-1.6,aRz:-.2,aRf:-.1,look:0}],[2.6,REST]],{rate:14});
 K.at(.92,()=>{if(me.o!==o0)return;held=1;K.flag(foe,'hold',2.0);K.flag(foe,'touch',2.0);K.flag(me,'touch',2.0);K.pose(foe,{aR:-.3,aRz:.5,aL:-.3,aLz:-.5,lL:-.2,lR:.2,look:.2},1.3);K.impact(.06,1.2);const base=foe.pos.clone();
  K.add(K.group(),(e)=>{if(me.o!==o0||!held)return false;const t=e.t;if(t<1.15){const h=K.hand(me,'aR');foe.pos.x+=(h.x-foe.pos.x)*.25;foe.pos.z+=(h.z-foe.pos.z)*.25;foe.pos.y+=((h.y-(foe.h||1.8)*.5)-foe.pos.y)*.25;foe.o.position.copy(foe.pos);foe.vel&&foe.vel.set(0,0,0);
    if(t>.5&&t<.95&&Math.random()<.2)spray(K,K.chest(foe),0x9a1020,1);return true}
   // let go: a fall back to the ground and the engine takes them home
   if(!held.y){held={y:foe.pos.y}}const u=t-1.15;foe.pos.y=Math.max(0,held.y-9*u*u);foe.o.position.copy(foe.pos);if(u>1||foe.pos.y<=0){foe.pos.y=0;foe.o.position.y=0;K.dust(foe.pos,6,.25);K.impact(.08,1.6);return false}return true})});
 K.at(1.55,()=>{if(me.o!==o0)return;K.impact(.1,2.2);K.knock(foe,.05,0)});
 return 1.55};
S3.wins.ptitan_a=(K,me)=>{K.pose(me,{aR:-.4,aRz:.4,aL:-.4,aLz:-.4,look:.25,lean:-.05})};
S3.groundFor['Pure Titan']='shiganshina';
Object.assign(S3.meta,{titan_stomp:{d:1.22,len:2.2},titan_steam:{d:.9,len:2.2,k:'quick'},titan_grab:{d:1.55,len:2.8,k:'big'}});
})();
