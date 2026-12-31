// SPIRITFORMS-1231 (the owner 12-31, "yes keep working"): Madara's Susanoo and four more fire moves, each drawn after its card picture.
// One body per move, never flames piled on each other, and no two moves share a shape (stage/fireforms.js included):
//   giant, ribs   Perfect Susanoo: it closes round him layer by layer: ribs, skeleton, flesh, armour, robe of flame, sword
//   breaker  Majestic Destroyer Flame: a wave of fire that swells from one thin breath, rears up and breaks
//   comet    Great Fireball: a ball of flat orange fire on a thin jet from the mouth; where it lands it bursts open into a ring
//   shroud, pyre, wings   King's Pteranodon Flames: fire that streams off him in the dive, and a pteranodon of fire where he strikes
//   ankh     Crossfire Hurricane: burning ankhs, and the great white and violet one of the card picture
// Noise and edge helpers come from stage/tide.js (adapted from GameDev-AI's Tide Cut, MIT; the notice is there).
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.tide||!S3.fire||!S3.pic)return;
const {V,mat,mats,c01,rr}=S3.tide,{pal,dirTo}=S3.pic,{embers,stand,FIRE}=S3.fire,X=S3.kit,P=S3.pictured,T3=()=>window.THREE;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);
const plain=(K,g,m,ro=4)=>{const x=new (T3().Mesh)(g,m);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.renderOrder=ro;return x};
// p = place on the plane in metres; box = x0,y0,x1,y1
const VS=`uniform vec4 box;varying vec2 p;void main(){p=mix(box.xy,box.zw,uv);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,0.,1.);}`;
const HEAD=`uniform float now,seed;uniform vec4 box;varying vec2 p;${FIRE}
float cap(vec2 q,vec2 a,vec2 b,float ra,float rb){vec2 v=q-a,l=b-a;float h=clamp(dot(v,l)/dot(l,l),0.,1.);return length(v-l*h)-mix(ra,rb,h);}
float border(){vec2 a=p-box.xy,b=box.zw-p;return min(min(a.x,b.x),b.y);}
`;
const sheet=(name,box,fs,un,tr)=>{mats[name]=()=>mat(VS,HEAD+fs,Object.assign({now:0,seed:0,box:new (T3().Vector4)(...box)},un),tr)};
const panel=(K,name,ro)=>{const m=mats[name]();m.uniforms.seed.value=rr(0,20);return [plain(K,new (T3().PlaneGeometry)(1,1),m,ro),m.uniforms]};

// ================================================================== Perfect Susanoo
// It forms round him one layer at a time, as in the show (wiki: ribs, then the full skeleton, muscle and skin, then armour, and
// at last the robed giant): he stands inside it. Two drawings with him between them, one behind and one in front, and real ribs
// that close round his body. One arm draws the sword.
sheet('giant',[-4.3,-.1,4.3,6.1],`
uniform float skel,flesh,plate,fire,blade,fade,side,way;
vec3 c;float al,lin;
const vec3 deep=vec3(.014,.030,.27),mid=vec3(.035,.13,.70),sky=vec3(.10,.36,.98),pale=vec3(.62,.90,1.);
void put(float d,vec3 k,float a){float v=1.-cut(d,0.);c=mix(c,k,v*max(a,step(al,.01)));al=max(al,a*v);lin*=1.-v*a;}
void edge(float d,float w,float k){lin=max(lin,k*(1.-cut(abs(d),w)));}
// one long bone with its two knuckles
float bone(vec2 q,vec2 a,vec2 b,float r){return min(cap(q,a,b,r*.62,r*.55),min(length(q-a)-r,length(q-b)-r*.92));}
void main(){float y=p.y;vec2 a=vec2(abs(p.x),y),s=vec2(p.x*way,y);float ax=a.x;c=sky;al=0.;lin=0.;float halo=0.;
 float n=noise(vec2(p.x*1.5,y*1.15-now*1.9)+seed),m=noise(vec2(p.x*3.6,y*2.7-now*3.1)+seed*2.),w=noise(vec2(p.x*7.,y*5.-now*2.4)+seed),rag=.30*(m-.5)+.16*(w-.5);
 float gS=skel*5.2-.2-y+rag,gF=flesh*5.4-.3-y+rag,fib=noise(vec2(p.x*9.+1.5*sin(y*2.),y*1.3)+seed);
 vec2 h=a-vec2(0.,3.84);vec3 bon=mix(sky,pale,.35+.45*w),sinew=mix(mid,sky,cut(fib,.50)*.8);
 // arms: shoulder, elbow, hand. The one on the enemy's side lifts the sword, the other hangs ready with its fist closed
 vec2 k0=vec2(.80,2.98),k1=mix(vec2(1.42,2.10),vec2(1.62,2.42),blade),k2=mix(vec2(1.86,1.52),vec2(1.98,3.06),blade);
 if(side<.5){
  // ---- behind him: cloak of flame, trunk, sword arm, head
  float W=2.05*(1.-pow(clamp(y/4.75,0.,1.),1.6))-.35*max(0.,y-4.75),tong=noise(vec2(p.x*2.6+.9*sin(y*1.7-now*3.),y*.95-now*2.6)+seed+5.),e=W-ax+(1.05*pow(n,1.7)+.75*pow(tong,2.4)*smoothstep(.3,1.6,y))*(1.-.65*smoothstep(4.2,5.,y))+.22*(m-.5)-.30-(1.-fire)*2.3;
  e-=1.-smoothstep(0.,.35,border()+step(y,1.));halo=smoothstep(-.42,0.,e)*step(.01,fire);
  if(e>0.&&fire>0.){c=mix(mid,sky,smoothstep(.36,.72,.62*m+.38*w));c=mix(c,vec3(.22,.55,1.),.55*smoothstep(.58,.82,.5*m+.5*w));c=mix(c,deep,.45*smoothstep(.42,.18,.5*n+.5*w));c=mix(c,sky,1.-smoothstep(.0,.30,e));al=.9;
   if(y>.5&&ax>.45){float f=(y-3.75+1.05*(ax-.4)+.42*(ax-.4)*(ax-.4))/.50,i=floor(f+.5);if(i<1.&&i>-4.)lin=max(lin,.75*(1.-cut(abs(f-i),.045))*smoothstep(.5,.75,ax)*smoothstep(.08,.35,e));}}
  if(fire>0.)lin=max(lin,1.-cut(abs(e-.035),.030));
  // backbone, hips and shoulder blades
  if(gS>0.){float v=ax-.075-.035*sin(y*21.);v=max(v,max(y-3.5,.25-y));put(v,bon,.95);edge(v,.012,.8);float hip=max(abs(length((a-vec2(.34,.72))*vec2(1.,1.25))-.26)-.07,.0);put(hip-.001,bon,.9);float cl=bone(a,vec2(.10,3.12),vec2(.80,3.04),.085);put(cl,bon,.95);edge(cl,.012,.8);}
  // flesh over it: a trunk of long fibres
  float R=mix(.98,.50,pow(clamp(y/3.2,0.,1.),1.5))+.38*exp(-pow((y-2.85)/.42,2.)),r=ax-R;r=max(r,y-3.36);
  if(gF>0.){put(r,mix(sinew,mix(deep,mid,.4*m),plate),.80);edge(r,.020,1.);}
  if(gF>0.)edge(max(r,-gF+.02),.0,0.);
  // both arms: bone, then muscle, then bands of armour
  for(int j=0;j<2;j++){vec2 z=j==0?s:vec2(-s.x,y),a1=j==0?k1:vec2(1.44,2.12),a2=j==0?k2:vec2(1.66,1.34);float bn=min(bone(z,k0,a1,.115),min(bone(z,a1,a2,.10),length(z-a2)-.12)),f1=cap(z,k0,a1,.21,.17),f2=cap(z,a1,a2,.17,.12),hn=length(z-a2)-.17,sh=length(z-k0);
   if((skel-.45)*5.6>sh){put(bn,bon,.95);edge(bn,.012,.8);}
   if((flesh-.35)*5.>sh){float ff=min(min(f1,f2),hn);put(ff,mix(sinew,mid,plate*.8),.92);edge(ff,.020,1.);
    if(plate>.45){lin=max(lin,.85*(1.-cut(abs(fract(dot(z-k0,normalize(a1-k0))*5.)-.5),.08))*step(f1,0.));lin=max(lin,.85*(1.-cut(abs(fract(dot(z-a1,normalize(a2-a1))*5.)-.5),.08))*step(f2,0.)*step(0.,hn));}
    vec2 d=normalize(a2-a1);float ac=dot(z-a2,vec2(-d.y,d.x)),kn=dot(z-a2,d);if(hn<0.){for(int i=0;i<3;i++)lin=max(lin,.8*(1.-cut(abs(ac-.075*float(i-1)),.010))*step(-.02,kn));lin=max(lin,.8*(1.-cut(abs(kn+.02),.010)));}}}
  // the sword: a long curved blade of the same fire, drawn upward
  if(blade>.35){float an=mix(.80,1.30,smoothstep(.3,1.,blade)),L=2.45*smoothstep(.35,1.,blade);vec2 u=vec2(cos(an),sin(an)),q=vec2(dot(s-k2,u),dot(s-k2,vec2(-u.y,u.x)));float z=q.x/max(L,.05),bow=q.y-.20*z*z,wd=.105*(1.-pow(clamp(z,0.,1.),7.)),bl=max(abs(bow)-wd,max(.16-q.x,q.x-L)),lk=.42*pow(noise(vec2(q.x*2.6-now*7.,seed)),1.8)*smoothstep(.1,.5,z)*(1.-smoothstep(.70,1.,z));
   float fl=max(max(bow-wd-lk,-bow),max(.2-q.x,q.x-L));put(fl,mix(mid,sky,m),.85);put(bl,mix(sky,pale,cut(bow,-.01)),1.);if(bl<0.)c=mix(c,vec3(.93,.99,1.),1.-cut(abs(bow+.03),.026));edge(bl,.014,1.);
   float gd=max(abs(q.x-.17)-.035,abs(q.y)-.19),hl=max(abs(q.y)-.045,max(q.x-.15,-.42-q.x));put(min(gd,hl),deep,1.);edge(min(gd,hl),.014,1.);float hs=length(s-k2)-.17;put(hs,mid,1.);edge(hs,.018,1.);if(hs<0.)for(int i=0;i<3;i++)lin=max(lin,.8*(1.-cut(abs(q.x-.075*float(i-1)),.010)));}
  // the skull, tusks and all
  float cr=min(length((h-vec2(0.,.08))*vec2(1.,.94))-.38,max(ax-.25+.16*max(0.,-h.y-.30),max(-h.y-.56,h.y)));
  if(gS>0.){put(cr,bon,1.);edge(cr,.016,1.);float so=length((h-vec2(.155,-.02))*vec2(1.,1.15))-.105,no=max(ax-.05-.25*(-h.y-.12),max(-h.y-.23,h.y+.12));put(min(so,no),deep*.6,1.);
   float ey=length(h-vec2(.15,-.02))-.034;c=mix(c,vec3(1.,.42,.30),1.-cut(ey,.02));if(h.y<-.30&&cr<0.){lin=max(lin,1.-cut(abs(h.y+.40),.012));lin=max(lin,.8*(1.-cut(abs(fract(ax*13.)-.5),.10))*step(-.49,h.y));}float tk=cap(h,vec2(.15,-.46),vec2(.27,-.16),.040,.006);put(tk,pale,1.);edge(tk,.010,.6);}
  // face and hood close over it, from the crown down
  float gP=y-(5.4-2.5*smoothstep(.45,1.,plate))+rag*.6;
  if(gP>0.){float hood=min(max(length(h*vec2(1.12,.80))-.60,-.62-h.y),cap(a,vec2(.26,4.30),vec2(.50,5.02+.05*sin(now*3.)),.15,.012));put(hood,mix(mid,sky,.35+.4*m),1.);
   if(hood<0.)for(int i=0;i<2;i++)lin=max(lin,.7*(1.-cut(abs(h.y-.62+float(i)*.17+ax*(1.1+.5*float(i))),.013))*step(.22,h.y+ax*.5)*step(.10,ax));edge(hood,.022,1.);
   float fc=max(ax-.33*sqrt(clamp(1.-pow((h.y+.12)/.40,2.),0.,1.))*(1.-.35*smoothstep(0.,-.5,h.y)),max(h.y-.16+.35*ax,-.52-h.y));put(fc,mix(deep*.5,deep,smoothstep(-.3,.0,fc)),1.);
   if(fc<0.){float ns=cap(h,vec2(0.,-.10),vec2(0.,-.33),.030,.058);if(ns<0.)c=mid;edge(ns,.012,.9);lin=max(lin,.9*(1.-cut(cap(h,vec2(.05,-.02),vec2(.25,.09),.018,.010),0.)));float ey=max(length((h-vec2(.145,-.075))*vec2(.72,1.45))-.062,h.y+.075-.45*(ax-.14)-.055);c=mix(c,vec3(1.,.36,.26),1.-cut(ey,.0));c=mix(c,vec3(1.,.86,.72),1.-cut(ey,-.026));
    lin=max(lin,.8*(1.-cut(cap(h,vec2(.12,-.43),vec2(.20,-.24),.022,.004),0.)));}edge(fc,.016,1.);
   float g=length((h-vec2(0.,.37))*vec2(1.25,.9))-.115;put(g,vec3(.16,.72,.66),1.);edge(g,.016,1.);}
 }else{
  // ---- in front of him, so thin that he shows through: skin, the plates of the armour, flames at the hem
  float R=mix(1.02,.56,pow(clamp(y/3.2,0.,1.),1.5))+.36*exp(-pow((y-2.85)/.42,2.)),r=max(ax-R,y-3.30);
  if(gF>0.){put(r,mix(sinew,sky,.3),.26);edge(max(r,-gF),.018,.7);}
  // plates: rows of the breastplate from the waist up, then the two shoulder guards
  float row=(y-.62-.16*ax*ax)/.36,i=floor(row),up=smoothstep(.07*i,.07*i+.12,plate);
  if(row>0.&&i<7.&&up>0.&&r<0.){float fy=fract(row),d=max(r,abs(fy-.5)*.36-.18*up);put(d,mix(deep,mid,.35+.65*fy),.36);float seam=min(fy,1.-fy)*.36;lin=max(lin,1.-cut(seam,.016));lin=max(lin,.55*(1.-cut(abs(fract((ax/R)*3.5+.5*mod(i,2.))-.5),.035)));lin=max(lin,1.-cut(abs(r+.02),.022));}
  float sg=smoothstep(.42,.70,plate);if(sg>0.){vec2 q=a-vec2(1.16,2.92+.5*(1.-sg));q=vec2(q.x*.92+q.y*.39,-q.x*.39+q.y*.92);float d=max(abs(q.x)-.36-.10*(.4-q.y),abs(q.y+.06)-.40);put(d,mix(deep,mid,.6+.4*m),.90*sg);if(d<0.)lin=max(lin,.95*sg*(1.-cut(abs(fract(q.y*4.6+.2)-.5),.075)));edge(d,.022,sg);}
  // flames that lap up in front of his feet
  float hm=(.12+.75*pow(noise(vec2(p.x*2.6,y*1.1-now*2.8)+seed+3.),1.5)+.25*(m-.5))*fire-y,hw=1.-smoothstep(1.1,1.9,ax);if(fire>0.&&hm>0.){float v=smoothstep(0.,.28,hm)*hw;c=mix(c,mix(sky,mid,v),v);al=max(al,.75*v);lin*=1.-v;}
 }
 // the bright front of a layer as it closes over the one below
 float fr=max((1.-smoothstep(0.,.22,abs(gS)))*step(skel,.99),(1.-smoothstep(0.,.26,abs(gF)))*step(flesh,.99))*step(.01,skel);c=mix(c,pale,.8*fr*step(.01,al));
 float k=clamp(lin,0.,1.);c=mix(c,pale,k);al=max(al,k*.95);
 float gone=fade*1.25-.12,rip=.6*n+.4*m;if(rip<gone)discard;c=mix(c,pale,(1.-cut(rip,gone+.06))*step(.01,fade));
 al*=side<.5?smoothstep(.36,.95,y+.22*m):smoothstep(-.02,.22,y);if(al<.02){if(halo<.02)discard;c=sky;}al=max(al,.34*halo*halo*smoothstep(.2,.9,y)*(1.-fade)*(1.-side));gl_FragColor=vec4(c,al);}`,{skel:0,flesh:0,plate:0,fire:0,blade:0,fade:0,side:0,way:1},1);
// the ribs: seven pairs of bones that grow from the back round to the front, one pair after the other
mats.ribs=()=>mat(`attribute vec2 g;varying vec2 q;varying vec3 N,E,w;void main(){q=g;w=position;vec4 e=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;E=-e.xyz;gl_Position=projectionMatrix*e;}`,
 `uniform float grow,soft,fade,seed,now;varying vec2 q;varying vec3 N,E,w;${FIRE}
void main(){float o=grow*1.9-q.x*.9-q.y;if(o<0.)discard;float rip=.6*noise(w.xy*2.4+seed)+.4*noise(w.zy*5.);if(rip<fade*1.25-.12)discard;float f=abs(dot(normalize(N),normalize(E)));vec3 c=mix(vec3(.035,.15,.74),vec3(.16,.46,1.),smoothstep(.10,.55,f));c=mix(c,vec3(.58,.88,1.),smoothstep(.62,.95,f));c=mix(c,vec3(.93,.99,1.),1.-smoothstep(0.,.14,o));gl_FragColor=vec4(c,mix(.96,.10,soft));}`,{grow:0,soft:0,fade:0,seed:0,now:0},1);
let ribGeo=null;const ribs=()=>{if(ribGeo)return ribGeo;const T=T3(),P0=[],N0=[],G0=[],I0=[],n=30,k=7,RX=[.80,.93,1.0,1.02,.98,.86,.66];for(let i=0;i<7;i++)for(const s of [-1,1]){const base=P0.length/3,at=u=>{const a=u*Math.PI*.93+.05,r=RX[i];return new T.Vector3(s*r*Math.sin(a),.62+i*.31+.22*Math.sin(a*.8)-.34*u*u,-r*.86*Math.cos(a))};
 for(let a=0;a<=n;a++){const u=a/n,c=at(u),t=at(Math.min(1,u+.01)).sub(at(Math.max(0,u-.01))).normalize(),x=new T.Vector3().crossVectors(t,new T.Vector3(0,1,0)).normalize(),y=new T.Vector3().crossVectors(x,t),r=.074*(1-.55*Math.pow(u,3))*(u>.985?.3:1);for(let b=0;b<=k;b++){const h=b/k*TAU0,d=x.clone().multiplyScalar(Math.cos(h)*.8).addScaledVector(y,Math.sin(h)*1.15);P0.push(c.x+d.x*r,c.y+d.y*r,c.z+d.z*r);d.normalize();N0.push(d.x,d.y,d.z);G0.push(i/6,u)}}
 for(let a=0;a<n;a++)for(let b=0;b<k;b++){const v=base+a*(k+1)+b;I0.push(v,v+k+1,v+1,v+1,v+k+1,v+k+2)}}
 const g=ribGeo=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P0,3));g.setAttribute('normal',new T.Float32BufferAttribute(N0,3));g.setAttribute('g',new T.Float32BufferAttribute(G0,2));g.setIndex(I0);return g};
const TAU0=Math.PI*2,step=(t,a,b)=>ease(c01((t-a)/(b-a)));
P.susanoo=(K,me,foe)=>{const f=foe&&foe!==me?dirTo(me.pos,foe.pos):V().set(1,0,0),S=stand(K,f,1),cam=X.toCam(),G=K.group(),[back,u]=panel(K,'giant',2),[front,v]=panel(K,'giant',6),R=plain(K,ribs(),mats.ribs(),5),r=R.material.uniforms;
 for(const m of [back.material,front.material])m.depthWrite=false;v.seed.value=u.seed.value;v.side.value=1;u.way.value=v.way.value=S.sg;r.seed.value=rr(0,20);back.quaternion.copy(S.q);front.quaternion.copy(S.q);R.rotation.y=Math.atan2(cam.x,cam.z);back.position.copy(cam).multiplyScalar(-.45);front.position.copy(cam).multiplyScalar(1.15);back.scale.setScalar(.86);front.scale.setScalar(.86);G.add(back,R,front);
 K.add(G,e=>{const t=e.t;G.position.copy(me.pos);u.now.value=v.now.value=r.now.value=t;const L={skel:c01((t-.26)/.36),flesh:c01((t-.58)/.34),plate:c01((t-.88)/.42),fire:out(c01((t-1.16)/.34)),blade:ease(c01((t-1.34)/.34)),fade:step(t,2.10,2.52)};for(const k in L)u[k].value=v[k].value=L[k];
  r.grow.value=c01((t-.02)/.42);r.soft.value=.45*step(t,.62,.9)+.55*step(t,.95,1.3);r.fade.value=L.fade;return t<2.52})};

// ================================================================== Majestic Destroyer Flame
sheet('breaker',[-.3,-.15,10.4,5.4],`
uniform float front,tail,my,puff,high;
void main(){float x=p.x,y=p.y;vec2 q=vec2(x,y-my);float th=atan(q.y,max(x,.02)),r=length(q);
 float n=noise(vec2(x*1.1-now*5.2,y*1.5-now*1.4)+seed),m=noise(vec2(x*2.7-now*8.,y*3.4-now*3.)+seed*2.),big=noise(vec2(x*.55-now*2.2,seed));
 // one thin breath from the lips that swells, runs along the ground and rears up at its head like a breaking wave
 float s=clamp(x/max(front,.5),0.,1.3),lo=mix(my-.05,-.05,smoothstep(.15,2.3,x))+.42*pow(noise(vec2(x*2.2-now*6.,seed+8.)),1.6)*smoothstep(.8,2.6,x),hi=my+.05+.13*min(x,1.2)+(high-my)*pow(smoothstep(.02,.92,s),1.5)*smoothstep(.4,3.4,x);
 float up=.15+smoothstep(.5,3.,x);hi+=up*(1.05*pow(n,1.8)+.30*(m-.5)+.45*(big-.4));lo+=.05*(m-.5);
 float edge=front-.95+1.25*smoothstep(high*.22,high*.86,y)+.55*(1.-smoothstep(0.,high*.30,y))-.55*smoothstep(high*.8,high*1.2,y)+.55*(noise(vec2(y*1.7+now*3.,seed+3.))-.5)+.40*(m-.5);
 float back=x-tail-.9*(n-.3),e=min(min(y-lo,(hi-y)*.75),min(edge-x,back));e=min(e,x+.02);e-=1.-smoothstep(0.,.4,min(border(),3.)+step(x,.5));
 // pale smoke rolling out from under it
 float pd=9.;vec2 pc=vec2(0.);if(puff>0.)for(int i=0;i<6;i++){float fi=float(i),h=hash(vec2(fi,seed)),rad=(.34+.28*h)*smoothstep(0.,.35,puff-fi*.03)*(1.-smoothstep(.72,1.,puff)),d=length(p-vec2(front*.50+fi*.62+.5*puff-.3,.12+.34*h+.35*puff))-rad;if(d<pd){pd=d;pc=vec2(h,rad);}}
 bool sm=pd<0.;if(e<0.&&!sm)discard;
 // sheets of gold torn along the way the fire runs, on a body of orange
 vec2 w=vec2(r*.72-now*4.6,th*3.4+y*.35);w+=.55*vec2(noise(w*1.4+seed),noise(w*1.7+5.));float f=noise(w*vec2(1.2,2.1)+seed),g=noise(w*vec2(2.6,4.6)+9.),v=.68*f+.32*g+.05*smoothstep(.5,1.,s);
 vec3 c=mix(vec3(.90,.20,.018),vec3(1.,.40,.025),smoothstep(.25,.65,n));c=mix(c,vec3(1.,.60,.045),cut(v,.48));c=mix(c,vec3(1.,.80,.15),cut(v,.565));c=mix(c,vec3(1.,.90,.36),cut(v,.66));c=mix(c,vec3(.80,.12,.015),cut(noise(w*vec2(1.5,2.6)+1.1*vec2(noise(w*2.1+3.),noise(w*2.4+8.))+m*.5+20.),.70)*smoothstep(1.,3.,x));
 c=mix(c,straw,1.-smoothstep(.2,1.7,x));c=mix(c,flame,1.-cut(e,.10));c=mix(c,red,1.-cut(e,.040));
 if(sm){float sh=noise(p*3.1+pc.x*9.);vec3 k=mix(vec3(.90,.74,.66),vec3(.58,.38,.33),cut(sh-.35*(p.y-.2),.66));k=mix(k,vec3(.48,.24,.18),1.-cut(-pd,.030));c=k;}
 gl_FragColor=vec4(c,1.);}`,{front:0,tail:-1,my:1.5,puff:0,high:4});
P.madara_fire=(K,me,foe,d)=>{const em=embers(K,230,3.2),o0=me.o,H=foe.h||1.8,t0=d-.35;
 K.at(t0,()=>{const f=dirTo(me.pos,foe.pos),mouth=()=>K.head(me).addScaledVector(f,.17).add(K.V(0,-.04,0)),S=stand(K,f,.30),[x,u]=panel(K,'breaker',5),D=mouth().setY(0).distanceTo(foe.pos.clone().setY(0)),cam=X.toCam();x.quaternion.copy(S.q);u.high.value=Math.min(4.4,Math.max(3.1,H*1.55));let sp=0;
  K.add(x,e=>{if(me.o!==o0&&e.t<.3)return false;const t=e.t,m=mouth();u.my.value=m.y/S.y.y;x.position.copy(m).addScaledVector(S.y,-u.my.value);x.scale.x=S.sg;u.now.value=t;const k=t<.35?(D+.55)*Math.pow(t/.35,1.35):D+.55+2.5*out(c01((t-.35)/.6));u.front.value=k;u.tail.value=-1.2+(D+5.4)*Math.pow(c01((t-.62)/.72),1.5);u.puff.value=c01((t-.42)/.95);
   while(sp<t&&t<1.05){sp+=.005;const q=Math.sqrt(Math.random())*k,o=m.clone().addScaledVector(f,q).setY(rr(.1,1+2.6*q/(D+1))).addScaledVector(cam,.25);if(q>.8)em(o,f.clone().multiplyScalar(rr(2,8)).add(K.V(rr(-1,1),rr(1,6),rr(-1,1))),rr(.014,.044),rr(.4,1.1))}
   return t<1.38})});
 K.at(d,()=>X.slabs(K,foe.pos,17,3,1.6,1.6,0x5a4644))};

// ================================================================== Great Fireball
sheet('comet',[-9,-2.9,2.9,2.9],`
uniform float r,back,burst;
void main(){float a=atan(p.y,p.x),l=length(p),n=noise(vec2(p.x*1.5+now*8.,p.y*2.6)+seed),m=noise(vec2(p.x*3.6+now*13.,p.y*6.4)+seed*2.);float e,v;
 if(burst<=0.){float c=sqrt(max(0.,r*r-p.y*p.y)),row=noise(vec2(p.y*4.6/max(r,.2)+seed,now*2.4)),lag=r*(.15+1.5*pow(row,1.5))*(.7+.6*m)*(1.-.6*pow(abs(p.y)/max(r,.01),3.));
  // round in front, torn into streaks behind, and the thin breath that feeds it
  float ball=min(min(r*1.02-abs(p.y)-.03,p.x+c+lag),c-p.x);ball=max(ball,r-l+.05*(m-.5));float jw=.055+.30*r*pow(clamp(1.+p.x/max(back,.1),0.,1.),1.6)+.05*(m-.5);float jet=min(jw-abs(p.y),min(p.x+back,-p.x));e=max(ball,jet);
  vec2 s=vec2(asin(clamp(p.x/max(r,.01),-1.,1.))*1.1+now*4.6,asin(clamp(p.y/max(r,.01),-1.,1.))*2.7);s.y=p.y/max(r,.2)*2.9;if(p.x<0.)s.x=p.x/max(r,.2)*1.1+now*4.6;v=.65*noise(s+seed)+.35*noise(s*vec2(1.9,2.7)+7.)+.10*smoothstep(-.5,1.,p.x/max(r,.1));}
 else{float k=burst,o=r*(1.+1.35*(1.-exp(-3.4*k))),i=o*(-.30+1.30*pow(clamp(k,0.,1.),.62));vec2 c=vec2(cos(a),sin(a));float t1=noise(c*2.3+vec2(seed,-k*1.6)),t2=noise(c*5.6+vec2(l*1.2-k*7.,seed));o+=.75*(1.-k*.4)*(pow(t1,1.4)*1.2-.35)+.32*(t2-.5);i+=.95*(noise(c*2.7+vec2(seed+4.+l*.7,k*2.))-.42);e=min(o-l,l-i+1.2*(1.-smoothstep(.02,.24,k)));e-=.5*k*k*(t2+.1);
  vec2 s=p*(1.35-.5*k)-c*k*1.5;s+=.9*vec2(noise(s*1.2+seed),noise(s*1.3+9.));v=.62*noise(s*1.5+seed)+.38*noise(s*3.4+7.)+.12*(1.-smoothstep(.1,.7,e));}
 e-=1.-smoothstep(0.,.3,min(border(),p.y-box.y));if(e<0.)discard;
 vec3 c=mix(vec3(.80,.13,.015),vec3(.96,.27,.020),cut(v,.36));c=mix(c,vec3(1.,.44,.040),cut(v,.46));c=mix(c,vec3(1.,.62,.09),cut(v,.60));c=mix(c,vec3(1.,.83,.30),cut(v,.72));
 if(burst<=0.)c=mix(c,vec3(1.,.72,.16),(1.-smoothstep(.0,.30,e))*smoothstep(.1,.9,p.x/max(r,.1)));c=mix(c,vec3(.86,.16,.015),1.-cut(e,.050));gl_FragColor=vec4(c,1.);}`,{r:.1,back:1,burst:0});
P.great_fireball=(K,me,foe,d)=>{const t0=.65,L=Math.max(.2,d-t0),em=embers(K,190,3),o0=me.o,H=foe.h||1.8,R=1.12*Math.min(1.5,Math.max(1,H/1.9));
 K.at(t0,()=>{const T=T3(),f0=dirTo(me.pos,foe.pos),mouth=()=>K.head(me).addScaledVector(f0,.17).add(K.V(0,-.04,0)),from=mouth(),to=K.chest(foe).setY(Math.max(1.05,H*.56)),[x,u]=panel(K,'comet',5),M=new T.Matrix4(),dir=V(),y=V(),n=V(),c=V(),cam=X.toCam(),hit=L;let sp=0;
  K.add(x,e=>{const t=e.t,k=c01(t/hit);if(t<hit&&me.o!==o0)return false;const a=t<hit?mouth():from;c.copy(a).lerp(to,.10+.90*Math.pow(k,1.25)).addScaledVector(cam,.75*k);dir.copy(c).sub(a).normalize();y.crossVectors(cam,dir).normalize();n.crossVectors(dir,y);x.quaternion.setFromRotationMatrix(M.makeBasis(dir,y,n));x.position.copy(c);
   u.now.value=t;u.r.value=R*(.14+.86*Math.pow(k,.8));u.back.value=c.distanceTo(a);u.burst.value=t<hit?0:.001+(t-hit)/.62;
   while(sp<t&&t<hit+.1){sp+=.008;const o=c.clone().add(K.V(rr(-1,1),rr(-1,1),rr(-1,1)).normalize().multiplyScalar(u.r.value));em(o,dir.clone().multiplyScalar(-rr(0,3)).add(K.V(rr(-1,1),rr(0,3),rr(-1,1))),rr(.012,.038),rr(.35,.8))}
   return t<hit+.62})});
 K.at(d,()=>{const p=K.chest(foe);for(let i=0;i<60;i++){const v=K.V(rr(-1,1),rr(-.4,1),rr(-1,1)).normalize();em(p.clone().addScaledVector(v,.7),v.multiplyScalar(rr(5,13)),rr(.016,.046),rr(.45,1.1))}X.slabs(K,foe.pos,13,2.3,1.3,1.5,0x5c5058)})};

// ================================================================== King's Pteranodon Flames
// a flame that closes over a standing figure while it changes shape
sheet('pyre',[-1.7,-.05,1.7,4.6],`
uniform float k;
void main(){float y=p.y,h=3.9*sin(3.1416*pow(k,.60)),z=y/max(h,.05),sw=.16*sin(y*2.4-now*13.)*z,x=p.x-sw,n=noise(vec2(p.x*2.1,y*1.5-now*9.)+seed),m=noise(vec2(p.x*5.,y*3.6-now*14.)+seed);
 float w=1.02*pow(max(0.,1.-z),.62)*(.62+.38*smoothstep(0.,.22,z))*smoothstep(0.,.15,k)+(.50*n+.22*m-.34)*(.3+z),e=min(w-abs(x),y+.05);if(z>1.25||e<0.||k<=0.)discard;
 float v=e*1.15+.42*(n-.5)-.10*z;vec3 c=mix(red,flame,cut(e,.05));c=mix(c,amber,cut(v,.20));c=mix(c,gold,cut(v,.38));c=mix(c,straw,cut(v,.60));gl_FragColor=vec4(c,1.);}`,{k:0});
function pyre(K,p,size=1){const f=V().set(1,0,0),S=stand(K,f,.5),[x,u]=panel(K,'pyre',5);x.quaternion.copy(S.q);x.position.copy(p).addScaledVector(X.toCam(),1.25).setY(Math.max(.03,p.y));x.scale.setScalar(size);K.add(x,e=>{u.now.value=e.t;u.k.value=c01(e.t/.84);return e.t<.84})}
// the fire that streams off his back and wings as he comes down: one band laid along the way he flew
const TRAIL_VS=`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
mats.shroud=()=>mat(TRAIL_VS,`uniform float now,seed,o,len;varying vec2 st;${FIRE}
void main(){float s=st.x,q=s*len,y=abs(st.y-.5)*2.,sd=step(.5,st.y)*7.,n=noise(vec2(q*1.5-now*7.5,sd+st.y*2.4)+seed),m=noise(vec2(q*3.6-now*12.,sd+st.y*6.)+seed);
 float fork=noise(vec2(st.y*6.+seed,now*1.5)),w=(.30+.62*smoothstep(0.,.22,s))*(1.-.55*s)*o+(.70*n+.42*m-.54)*(.35+s),e=min(w-y,(1.-s)*1.6-.9*fork-.3*n+.1);e=min(e,s*6.+.2);if(e<0.||o<=0.)discard;
 float str=noise(vec2(q*.8-now*8.,st.y*11.+n)+seed),v=e*.8+.55*(str-.5)-.18*s;vec3 c=mix(red,flame,cut(e,.07));c=mix(c,amber,cut(v,.12));c=mix(c,gold,cut(v,.30));c=mix(c,straw,cut(v,.50));gl_FragColor=vec4(c,1.);}`,{now:0,seed:0,o:0,len:3});
sheet('wings',[-4.3,-.1,4.3,5.9],`
uniform float open,flap,burn;
void main(){float n=noise(vec2(p.x*1.5,p.y*1.4-now*4.6)+seed),m=noise(vec2(p.x*3.8,p.y*3.4-now*8.)+seed*2.);vec2 h=p;float ax=abs(p.x);
 // the body stands on the enemy like a pillar and runs up into a neck
 float body=min(cap(p,vec2(0.,.0),vec2(0.,1.9),.62-.20*open,.40),cap(p,vec2(0.,1.9),vec2(.10,2.95),.36,.20));
 // wings: a long arm bent at the wrist, skin hung from it in three deep scallops
 float span=.6+2.9*open,q=ax/span,yy=p.y-flap*ax*ax*.16-(1.-open)*.4,top=1.95+1.35*sqrt(clamp(q*1.25,0.,1.))+.62*q-.95*q*q,low=1.02+.55*q+2.05*q*q*q+.40*abs(sin(q*9.4248))*(1.-.5*q),wing=max(max(yy-top,low-yy),ax-span);wing=max(wing,-ax+.0);float d=min(body,wing*.8);
 // the head turned to the side: heavy beak, long crest swept back
 vec2 hp=vec2(.12,3.10);d=min(d,length(p-hp)-.25);d=min(d,cap(p,hp+vec2(.10,.03),hp+vec2(1.05,-.20),.17,.02));d=min(d,cap(p,hp+vec2(.10,-.10),hp+vec2(.82,-.42),.10,.018));d=min(d,cap(p,hp+vec2(-.05,.10),hp+vec2(-.98,.74),.19,.02));
 float near=step(length((p-hp)*vec2(.75,1.2)),.75),lick=(.62*pow(n,1.7)+.20*(m-.4))*(1.-.82*near);lick*=smoothstep(0.,.5,border());float e=lick-d,w=.6*n+.4*m,dead=burn*1.5-.12;if(e<0.||w<dead||open<=0.||p.y<0.)discard;float i=-d;
 vec3 c=mix(red,flame,cut(e,.075));c=mix(c,amber,cut(i+.14*(n-.5),-.02));c=mix(c,gold,cut(i+.22*(n-.5),.11));c=mix(c,straw,cut(i+.24*(m-.5),.27));
 // finger bones and the ink of the head
 if(wing<0.&&body>.02){float rib=abs(sin(q*9.4248));c=mix(c,flame,(1.-cut(rib,.10))*step(.15,q));c=mix(c,straw,1.-cut(abs(yy-top+.09),.05));}
 float eye=max(length((p-hp-vec2(.05,.05))*vec2(1.,1.5))-.085,(p.y-hp.y-.09+.4*(p.x-hp.x)));c=mix(c,soot,1.-cut(eye,.0));c=mix(c,wine,1.-cut(cap(p,hp+vec2(.12,-.09),hp+vec2(.95,-.29),.030,.008),0.));
 c=mix(c,wine,1.-cut(e,.022));c=mix(c,straw,(1.-cut(w,dead+.06))*step(.02,burn));gl_FragColor=vec4(c,1.);}`,{open:0,flap:0,burn:0});
P.king_flame=(K,me,foe,d)=>{const T=T3(),em=embers(K,230,3.4),H=foe.h||1.8,cam=X.toCam();
 K.at(d-.62,()=>{const N=28,g=new T.PlaneGeometry(1,1,N,6),m=mats.shroud(),x=plain(K,g,m,5),u=m.uniforms,A=g.attributes.position,way=[],a=V(),y=V(),c=V();u.seed.value=rr(0,20);let sp=0;const Wd=1.25;
  K.add(x,e=>{const t=e.t,p=K.chest(me);way.unshift(p);let L=0,i=1;for(;i<way.length;i++){L+=way[i].distanceTo(way[i-1]);if(L>3.4)break}way.length=Math.min(way.length,i+1);L=Math.max(.05,Math.min(L,3.4));u.now.value=t;u.len.value=L;u.o.value=out(c01(t/.16))*(1-ease(c01((t-.80)/.26)));
   // walk back along the path in even steps; each rib faces the camera
   let j=0,run=0;for(let k=0;k<=N;k++){const want=L*k/N;while(j<way.length-2&&run+way[j].distanceTo(way[j+1])<want){run+=way[j].distanceTo(way[j+1]);j++}const q=way[Math.min(j+1,way.length-1)],s=way[j].distanceTo(q)||1;c.copy(way[j]).lerp(q,c01((want-run)/s));if(way.length>1){a.copy(way[Math.max(0,j-1)]).sub(way[Math.min(way.length-1,j+2)]);const b=y.clone();y.crossVectors(cam,a);if(y.lengthSq()<1e-6)y.copy(b);y.normalize();if(k&&y.dot(b)<0)y.negate()}
    for(let r=0;r<=6;r++){const v=.5-r/6,z=r*(N+1)+k;A.setXYZ(z,c.x+y.x*v*2*Wd-cam.x*.45,Math.max(.05,c.y+y.y*v*2*Wd-cam.y*.45),c.z+y.z*v*2*Wd-cam.z*.45)}}A.needsUpdate=true;
   while(sp<t&&t<.85){sp+=.008;const o=way[Math.floor(Math.random()*way.length)];em(o.clone().add(K.V(rr(-.6,.6),rr(-.4,.6),rr(-.6,.6))),K.V(rr(-1.5,1.5),rr(0,3),rr(-1.5,1.5)),rr(.014,.040),rr(.4,.9))}
   return t<1.06})});
 K.at(d,()=>{const S=stand(K,dirTo(me.home||me.pos,foe.pos),.42),[x,u]=panel(K,'wings',4),z=Math.min(1.2,Math.max(.86,H/2.15)),p=foe.pos.clone();let sp=0;x.quaternion.copy(S.q);x.position.copy(p).addScaledVector(cam,-.55).setY(.03);x.scale.set(z*S.sg,z,z);
  // the fire of the strike stands up behind the enemy, opens its wings once, beats them, and burns away
  K.add(x,e=>{const t=e.t;u.now.value=t;u.open.value=out(c01(t/.24));u.flap.value=.9-1.5*ease(c01((t-.05)/.30))+1.1*ease(c01((t-.40)/.36));u.burn.value=Math.pow(c01((t-.62)/.42),1.1);
   while(sp<t&&t<.8){sp+=.006;em(p.clone().addScaledVector(S.x,rr(-3,3)*u.open.value).setY(rr(.2,3.6)),K.V(rr(-2,2),rr(1,6),rr(-2,2)),rr(.014,.044),rr(.4,1.1))}return t<1.05});
  X.slabs(K,foe.pos,18,2.9,1.7,1.6,0x5a4644)})};

// ================================================================== Crossfire Hurricane
sheet('ankh',[-2.0,-1.75,2.0,2.35],`
uniform float cool,burn,grow;
void main(){float n=noise(vec2(p.x*2.1,p.y*1.7-now*5.)+seed),m=noise(vec2(p.x*5.2,p.y*4.4-now*9.)+seed*2.),b=noise(vec2(p.x*3.1,p.y*3.1-now*1.6)+seed);vec2 q=p+vec2(.05*sin(p.y*5.-now*11.),0.);
 float ax=abs(q.x),y=q.y;float loop=abs(length((q-vec2(0.,.66))*vec2(1.10,.88))-.43)-.155,bar=max(abs(y)-.13-.12*pow(ax/.95,2.),ax-.95),stem=max(ax-.13-.13*pow(clamp(-y/1.35,0.,1.),2.),max(y-.2,-y-1.38)),d=min(loop,min(bar,stem));
 float hole=1.-smoothstep(.16,.34,length((q-vec2(0.,.66))*vec2(1.10,.88))),lick=(.46*pow(n,1.6)+.14*(m-.4))*(1.-.85*hole)*smoothstep(0.,.35,min(border(),p.y-box.y));float e=lick-d,w=.6*n+.4*b,dead=burn*1.25-.12;e=min(e,(grow*4.2-1.9-p.y)+.5*n);if(e<0.||w<dead)discard;float i=-d+.10*(b-.5)+.05*(m-.5);
 vec3 c=mix(red,flame,cut(e,.05));c=mix(c,amber,cut(i,-.06));c=mix(c,gold,cut(i,.02));c=mix(c,white,cut(i,.085));
 // the great one burns the way the card shows it: white-hot and billowing, with a violet rim
 vec3 v=mix(vec3(.10,.012,.34),vec3(.26,.045,.80),cut(e,.05));v=mix(v,vec3(.55,.17,.96),cut(i,-.10));v=mix(v,vec3(.86,.58,1.),cut(i,-.015));v=mix(v,vec3(1.,.95,1.),cut(i+.16*(b-.5),.045));v=mix(v,vec3(.90,.76,1.),smoothstep(.55,.75,.5*b+.5*m)*cut(i,.045)*.8);
 c=mix(c,v,cool);gl_FragColor=vec4(c,1.);}`,{cool:0,burn:0,grow:2});
// one burning ankh to be thrown; it always faces the camera
function ankh(K,size){const [x,u]=panel(K,'ankh',5),G=K.group();G.add(x);x.scale.setScalar(size);let t=0;G.userData.live=dt=>{t+=dt;u.now.value=t;x.quaternion.copy(K.cam?K.cam.quaternion:x.quaternion);x.rotation.z+=.16*Math.sin(t*13);x.scale.setScalar(size*(.45+.55*out(c01(t/.14))))};G.userData.live(0);return G}
P.crossfire_hurricane=(K,me,foe,d)=>{const em=embers(K,170,3.2),H=foe.h||1.8,cam=X.toCam();
 for(let i=0;i<3;i++)K.at(d+i*.12,()=>{const p=K.chest(foe).add(K.V((i-1)*.3,(i-1)*.15,0));for(let j=0;j<22;j++)em(p,K.V(rr(-1,1),rr(-.3,1),rr(-1,1)).normalize().multiplyScalar(rr(3,9)),rr(.014,.040),rr(.4,.9))});
 // the three blows join into one great ankh that flares up over the enemy
 K.at(d+.27,()=>{const S=stand(K,dirTo(me.pos,foe.pos),.5),[x,u]=panel(K,'ankh',4),z=.98*Math.min(1.35,Math.max(1,H/1.9));u.cool.value=1;x.quaternion.copy(S.q);x.position.copy(foe.pos).addScaledVector(cam,-.6).setY(1.45*z);K.add(x,e=>{const t=e.t;u.now.value=t*.8;u.grow.value=out(c01(t/.20))*1.2;x.scale.setScalar(z*(1+.10*out(c01(t/.6))));u.burn.value=Math.pow(c01((t-.42)/.40),1.1);return t<.83})})};

S3.spirit={pyre,ankh};
// each plays with its own copy of the stage's hands, so the ground breaks in the way that belongs to that move
for(const id of ['madara_fire','great_fireball','king_flame','crossfire_hurricane']){const fn=P[id];P[id]=(K,me,foe,d,o)=>{const Q=Object.create(K);Q.mv=id;Q.dirv=dirTo(me.pos,foe.pos);return fn(Q,me,foe,d,o)}}
// compiled while the stage mounts, only for the fighters who own these moves (the fireball belongs to nobody)
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{},has=n=>[c.a,c.b].some(v=>(v||'').startsWith(n));L.push(mats.comet());if(has('madara'))L.push(mats.giant(),mats.ribs(),mats.breaker());if(has('king'))L.push(mats.pyre(),mats.shroud(),mats.wings());if(has('jotaro'))L.push(mats.ankh());return L};
})();
