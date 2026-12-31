// TIDEFORMS-1230 (the owner 12-30: "Can we use this to improve other visuals?"): five more water moves, each its own body of water
// built after its card picture. None of them reuses Striking Tide's sheet or another one's shape:
//   wheel    Water Wheel: a turning hoop of long blue strands with white spray spikes all round its outer edge
//   dragon   Constant Flux: a rope of parallel streams that winds round Tanjiro and strikes as a dragon with a spiked mane
//   calm     Dead Calm: a dead-still pool, drops hanging in the air, then one hair-thin line of blue light
//   prison   Water Prison: a see-through ball with the white spiral painted across it
//   streams  Water Stream Fist: wide soft bands of light that follow the two hands
// The palette, noise, drops and splash crown come from stage/tide.js (adapted from GameDev-AI's Tide Cut, MIT; the notice is
// there). Shapes move on the graphics card; a move costs two to five draw calls.
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.tide||!S3.pic)return;
const D=S3.tide,{V,mat,mats,inst,BRINE,DROP_VS,DROP_FS,c01,rr}=D,{pal,mid,right,dirTo}=S3.pic,X=S3.kit,TAU=Math.PI*2,P=S3.pictured;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k),T3=()=>window.THREE;
const plain=(K,g,m,ro=4)=>{const x=new (T3().Mesh)(g,m);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.renderOrder=ro;return x};
// ---- drops: one draw call for a whole move. o.hang: they rise, hang in the air until o.fall seconds, then drop ----
const HANG_VS=DROP_VS.replace('uniform float now;','uniform float now,fall;').replace(/vec3 v=iV\.xyz;.*?c\.y-=4\.5\*a\*a;/,'float dn=max(0.,now-fall);vec3 v=vec3(0.,-9.*dn,0.);float up=1.-exp(-a*4.);vec3 c=iP.xyz+iV.xyz*up;c.y-=4.5*dn*dn;');
function drops(K,n,life,o={}){const T=T3(),m=o.hang?mat(HANG_VS,DROP_FS,{now:0,fall:o.fall}):mats.drop(),x=plain(K,inst(new T.SphereGeometry(1,8,6),n,{iP:4,iV:4,iL:1}),m,5);x.visible=false;let now=0,i=0;K.add(x,e=>{now=e.t;m.uniforms.now.value=now;return now<life});
 return (p,v,size,L)=>{const k=i++%n,A=x.geometry.attributes;A.iP.array.set([p.x,p.y,p.z,now],k*4);A.iV.array.set([v.x,v.y,v.z,size],k*4);A.iL.array[k]=L;A.iP.needsUpdate=A.iV.needsUpdate=A.iL.needsUpdate=true;x.geometry.instanceCount=Math.min(n,i);x.visible=true}}
function crown(K,p,size){const m=mats.crown(),x=plain(K,new (T3().PlaneGeometry)(1,1,120,9),m);x.position.copy(p).setY(.05);m.uniforms.size.value=size;m.uniforms.seed.value=Math.random()*6;K.add(x,e=>{m.uniforms.t.value=Math.max(.002,e.t/.62);return e.t<.62})}

// ================================================================== Water Wheel
const WHEEL_VS=`
uniform float R,wob;varying vec2 st;varying vec3 vp;
void main(){st=uv;float a=uv.x*6.2831853,v=uv.y,r=R*(.60+.56*v+.02*sin(a*5.+wob*9.));
 vec3 p=vec3(cos(a)*r,sin(a)*r,R*(.20*sin(v*2.6)-.10)*(1.+.25*sin(a*3.-wob*7.)));vec4 m=modelViewMatrix*vec4(p,1.);vp=m.xyz;gl_Position=projectionMatrix*m;}`;
const WHEEL_FS=`
uniform float seed,now,head,torn;varying vec2 st;varying vec3 vp;${BRINE}
// one row of spray spikes: long, thin, swept back against the turn
float spikes(vec2 q,float n,float base,float hi,float sd){float s=q.x*n+(q.y-base)*n*.16,i=floor(s),d=1.;for(int j=-1;j<=1;j++){float k=i+float(j),h=hash(vec2(mod(k,n),sd)),y=(q.y-base)/(hi*(.45+.75*h));d=min(d,abs(s-k-.5-.3*(h-.5))-.62*pow(max(0.,1.-y),1.25)+step(1.,y)*2.);}return d;}
void main(){float y=st.y,x=st.x,run=x*6.2831853;float back=mod(head-x,1.);if(head<1.&&x>head)discard;
 float w=noise(vec2(run*1.6,y*3.)+seed),str=noise(vec2(run*1.3-now*3.,y*34.+w*3.+seed)),fine=noise(vec2(run*2.4-now*4.,y*78.+w*4.));
 float t=.62*str+.38*fine;
 vec3 c=mix(navy,blue,cut(t,.27));c=mix(c,vec3(.03,.36,.78),cut(t,.42));c=mix(c,lake,cut(t,.58));c=mix(c,glass,cut(t,.70));c=mix(c,rim,cut(t,.80));
 c=mix(c,ink,line(str-.33,.018)*.8);c*=.86+.22*smoothstep(.0,.5,y);
 c=mix(c,navy,(1.-cut(y+.05*w,.09))*.8);
 float a=spikes(vec2(x,y+.05*(w-.5)),30.,.50,.44,seed),b=spikes(vec2(x+.013,y),46.,.42,.26,seed+3.),in1=spikes(vec2(x+.5/30.,.52-y),24.,.30,.20,seed+7.);
 float d=min(a,b);c=mix(c,ink,cut(-d,-.10)*cut(y,.42));c=mix(c,vec3(.55,.88,1.),cut(-d,.0)*cut(y,.42));c=mix(c,pearl,cut(-d,.10)*cut(y,.42));
 bool body=y<.56+.05*w&&y>.035+.05*w;if(!body&&d>.10)discard;
 float shred=noise(vec2(run*3.,y*7.)+seed*2.)*.7+.3*fine;if(shred<torn*1.15-.12)discard;c=mix(c,pearl,1.-cut(shred,torn*1.15-.03+step(torn,.001)*-1.));
 gl_FragColor=vec4(c,1.);}`;
mats.wheel=()=>mat(WHEEL_VS,WHEEL_FS,{R:1,wob:0,seed:0,now:0,head:0,torn:0});
P.water_wheel=(K,me,foe,d)=>{const f=dirTo(me.pos,foe.pos),o0=me.o,m=mats.wheel(),T=T3(),w=plain(K,new T.PlaneGeometry(1,1,150,8),m),u=m.uniforms,dr=drops(K,170,1.6),q0=new T.Quaternion();u.seed.value=Math.random()*9;
 // the hoop stands in the plane he somersaults in, tipped a little toward the camera so it reads as a wheel and not a line
 const ax=V().crossVectors(f,K.V(0,1,0)).normalize();if(ax.dot(X.toCam())<0)ax.negate();const n=ax.clone().lerp(X.toCam(),.38).normalize(),up=K.V(0,1,0).addScaledVector(n,-n.y).normalize(),sx=V().crossVectors(up,n);q0.setFromRotationMatrix(new T.Matrix4().makeBasis(sx,up,n));
 const sgn=sx.dot(f)>0?-1:1,c=K.chest(me),t0=.24,end=d+.44,S=1.46;let sprayed=0;
 const at=a=>c.clone().addScaledVector(sx,Math.cos(a)*S*1.05).addScaledVector(up,Math.sin(a)*S*1.05);
 K.at(t0,()=>K.add(w,e=>{const t=e.t+t0;if(t<d+.02&&me.o===o0)c.copy(me.pos).add(K.V(0,(me.h||1.76)*.56,0));else c.addScaledVector(f,(e.dt||.016)*1.5);
  const g=out(c01((t-t0)/.16)),turn=sgn*(t-t0)*13;w.position.copy(c);w.quaternion.copy(q0);w.rotateZ(turn);if(sgn>0)w.scale.x=-1;u.R.value=S*(.55+.45*g);u.now.value=t;u.wob.value=t;u.head.value=c01((t-t0)/.2)*1.001;u.torn.value=c01((t-d-.03)/.4);
  while(sprayed<t&&t<d+.1){sprayed=Math.max(sprayed,t0)+.007;const a=Math.random()*TAU,p=at(a),v=p.clone().sub(c).multiplyScalar(rr(.6,1.8)).add(V().crossVectors(n,p.clone().sub(c)).multiplyScalar(sgn*rr(2,4)));dr(p,v,rr(.012,.032),rr(.3,.55))}
  return t<end}));
 // it comes down on the enemy: a splash on the ground and a wave of drops thrown on ahead
 K.at(d,()=>{crown(K,foe.pos,1.05);const p=K.chest(foe);for(let i=0;i<60;i++){const v=f.clone().multiplyScalar(rr(1,4.6)).add(K.V(rr(-1.7,1.7),rr(.6,4),rr(-1.7,1.7)));dr(p.clone().add(K.V(rr(-.3,.3),rr(-.5,.5),rr(-.3,.3))),v,rr(.018,.05),rr(.4,.75))}})};

// ================================================================== Constant Flux
// a round rope of water: parallel streams with ink between them, bright along the top, a ragged white fringe at the tail
const ROPE_VS=`
uniform float a0,a1,now,rad;attribute vec3 ctr;varying vec2 st;varying vec3 N;varying float env;
void main(){st=uv;float s=uv.x,k=clamp((a1-s)/.05,0.,1.),b=clamp((s-a0)/.22,0.,1.);env=min(s-a0,a1-s);float r=rad*(.30+.70*b)*(.72+.28*k)*(1.+.10*sin(s*46.-now*15.)+.05*sin(s*93.+now*21.+uv.y*12.566));if(env<0.)r=0.;
 vec3 n=position-ctr;N=normalMatrix*n;gl_Position=projectionMatrix*modelViewMatrix*vec4(ctr+n*r,1.);}`;
const ROPE_FS=`
uniform float a0,now,seed,len;varying vec2 st;varying vec3 N;varying float env;${BRINE}
void main(){if(env<0.)discard;float s=st.x*len,th=st.y+s*.055,face=abs(normalize(N).z);float lanes=th*13.+.35*sin(s*2.2-now*8.),i=floor(lanes),q=abs(fract(lanes)-.5),h=hash(vec2(mod(i,13.),seed));
 float flow=noise(vec2(s*2.6-now*9.+h*17.,h*9.)),t=.5*h+.5*flow;
 vec3 c=mix(blue,vec3(.03,.42,.80),cut(t,.30));c=mix(c,lake,cut(t,.44));c=mix(c,glass,cut(t,.60));c=mix(c,rim,cut(t,.76));
 c=mix(c,ink,cut(q,.43));c=mix(c,pearl,cut(flow,.78)*(1.-cut(q,.17)));c=mix(c,ink,1.-cut(face,.26));
 float tail=1.-smoothstep(0.,.14,st.x-a0),tear=noise(vec2(s*3.,th*9.)+seed)*.6+.4*flow;if(tear<tail*1.1-.15)discard;c=mix(c,pearl,(1.-cut(tear,tail*1.1-.02))*step(.02,tail));
 gl_FragColor=vec4(c,1.);}`;
mats.rope=()=>mat(ROPE_VS,ROPE_FS,{a0:0,a1:0,now:0,rad:.2,seed:0,len:10});
function rope(K,pts,rad,seg=200,side=12){const T=T3(),cv=new T.CatmullRomCurve3(pts),N=(seg+1)*(side+1),pos=new Float32Array(N*3),ct=new Float32Array(N*3),uv=new Float32Array(N*2),ix=[],nm=V(),bn=V(),tn=V(),p=V(),last=V().set(.3,1,.2);cv.arcLengthDivisions=seg*2;
 for(let i=0,k=0;i<=seg;i++){cv.getPointAt(i/seg,p);cv.getTangentAt(i/seg,tn);nm.copy(last).addScaledVector(tn,-last.dot(tn)).normalize();last.copy(nm);bn.crossVectors(tn,nm);for(let j=0;j<=side;j++,k++){const a=j/side*TAU,c=Math.cos(a),s=Math.sin(a);ct.set([p.x,p.y,p.z],k*3);pos.set([p.x+nm.x*c+bn.x*s,p.y+nm.y*c+bn.y*s,p.z+nm.z*c+bn.z*s],k*3);uv.set([i/seg,j/side],k*2);if(i<seg&&j<side){const q=side+1;ix.push(k,k+q,k+1,k+1,k+q,k+q+1)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('ctr',new T.BufferAttribute(ct,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);const m=mats.rope();m.uniforms.rad.value=rad;m.uniforms.seed.value=Math.random()*9;m.uniforms.len.value=cv.getLength();const x=plain(K,g,m);x.userData.curve=cv;return x}
// the dragon of the picture: blue scaled face, open jaws with teeth, green eye, and a mane that is nothing but white spray
function fluxHead(K){const T=T3(),g=new T.Group(),lay=(L,c,z)=>{const s=new T.Shape();L.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const m=new T.Mesh(new T.ShapeGeometry(s),K.BM(c,1));m.material.side=T.DoubleSide;m.castShadow=false;m.position.z=z;m.renderOrder=6;g.add(m)};
 const mane=(k,j)=>{const L=[[.25*k,.5*k]];for(let i=0;i<9;i++){const u=(i+.5)/9*2-1,b=Math.PI-u*1.45+j*.2,t=b-.02,far=(1.95-.75*u*u+(i%2?.28:0))*k,m=Math.PI-((i+1)/9*2-1)*1.45;L.push([-.25+Math.cos(t)*far*1.12-.35*k*Math.abs(u),-.02+Math.sin(t)*far*.72]);if(i<8)L.push([-.3+Math.cos(m)*.78*k,Math.sin(m)*.62*k])}L.push([.1*k,-.62*k],[-.2,0]);return L};
 lay(mane(1.07,0),0x06182e,-.03);lay(mane(1,0),0xf2fcff,-.02);lay(mane(.66,.2),0x6fd4f6,-.01);
 const U=[[-.85,.12],[-.7,.55],[-.25,.62],[.1,.52],[.42,.46],[.62,.56],[.86,.46],[1.18,.34],[1.24,.14],[1.04,.04],[.5,.0],[.1,-.04],[-.4,-.22]],J=[[-.62,-.2],[-.1,-.2],[.3,-.3],[.7,-.44],[1.0,-.5],[1.02,-.64],[.6,-.7],[.1,-.62],[-.4,-.5]],sc=(L,k,x,y)=>L.map(p=>[p[0]*k+x,p[1]*k+y]);
 lay(sc(U,1.08,-.02,-.01),0x06182e,0);lay(sc(J,1.1,-.02,.03),0x06182e,0);lay(U,0x1467c4,.01);lay(J,0x1467c4,.01);lay([[-.6,.3],[-.2,.52],[.4,.4],[1.1,.28],[.5,.24],[-.1,.26]],0x5fd0f8,.02);lay([[-.35,-.38],[.2,-.42],[.9,-.58],[.3,-.56]],0x5fd0f8,.02);
 for(const [x,y,s] of [[.35,.02,-1],[.62,.03,-1],[.92,.06,-1.25],[.45,-.36,1],[.8,-.46,1.1]])lay([[x-.08,y],[x+.09,y],[x+.03,y+.2*s]],0xf6fdff,.03);
 lay([[.02,.3],[.34,.36],[.26,.2]],0x04121f,.03);lay([[.07,.3],[.29,.34],[.23,.23]],0x5cf08e,.04);return g}
P.constant_flux=(K,me,foe,d)=>{const c=me.pos.clone(),b=foe.pos.clone(),f=dirTo(c,b),L=[],a0=Math.atan2(f.z,f.x),H=(foe.h||1.8);
 for(let i=0;i<=44;i++){const k=i/44,a=a0+Math.PI*.2-k*TAU*2.2,r=.98+.22*k;L.push(c.clone().add(K.V(Math.cos(a)*r,.24+k*1.55+Math.sin(k*20)*.05,Math.sin(a)*r)))}
 const e0=L[L.length-1],p1=e0.clone().addScaledVector(e0.clone().sub(L[L.length-2]).normalize(),1.5).add(K.V(0,.75,0)),p2=mid(e0,b,.72).setY(2.9),near=b.clone().addScaledVector(f,-.5).setY(H*.72);for(let i=1;i<=14;i++){const k=i/14,q=1-k;L.push(e0.clone().multiplyScalar(q*q*q).addScaledVector(p1,3*q*q*k).addScaledVector(p2,3*q*k*k).addScaledVector(near,k*k*k))}
 const hit=L.length-1,s=right();for(let i=1;i<=20;i++){const k=i/20,a=Math.atan2(-f.z,-f.x)-k*TAU*1.15,r=.5+.42*ease(Math.min(1,k*2.5));L.push(b.clone().add(K.V(Math.cos(a)*r,H*(.72-.46*k),Math.sin(a)*r)))}
 const x=rope(K,L,.2,230,12),u=x.material.uniforms,cv=x.userData.curve,h=fluxHead(K),dr=drops(K,220,2.3),lens=cv.getLengths(L.length-1),kHit=lens[hit]/lens[lens.length-1],t0=.12,end=d+.72;let sp=0;
 // slow winding first, then it lets go: the last stretch to the enemy is the fast one
 const run=t=>t<d-.2?.72*kHit*ease(c01((t-t0)/(d-.2-t0))*.5+.0)*2:t<d?.72*kHit+(.28*kHit)*Math.pow((t-d+.2)/.2,1.5):kHit+(1-kHit)*out(c01((t-d)/.34));
 const G=new (T3().Group)();G.add(x,h);K.at(t0,()=>K.add(G,e=>{const t=e.t+t0,k=run(t),tail=Math.max(0,k-.62)+(t>d+.12?(1-Math.max(0,k-.62))*Math.pow(c01((t-d-.12)/.58),1.3):0);u.now.value=t;u.a1.value=k;u.a0.value=Math.min(k,tail);u.rad.value=.17+.09*c01(t/d);
  const p=cv.getPointAt(Math.min(.999,k)),q=cv.getPointAt(Math.max(0,k-.012)),v=p.clone().sub(q),R=s,cu=V().crossVectors(X.toCam(),R),an=Math.atan2(v.dot(cu),v.dot(R)),z=.42*out(c01(e.t/.25))*(1-ease(c01((t-d-.22)/.2)))*(.8+.35*c01(t/d));h.visible=z>.01;h.position.copy(X.off(p,.22));h.quaternion.copy(K.s.cam.quaternion);h.rotateZ(an);h.scale.set(z,Math.abs(an)>Math.PI/2?-z:z,z);
  while(sp<t&&t<d+.4){sp=Math.max(sp,t0)+.011;const w=v.clone().normalize().multiplyScalar(rr(.4,2.6)).add(K.V(rr(-1.2,1.2),rr(.1,1.9),rr(-1.2,1.2)));dr(cv.getPointAt(Math.max(0,k-Math.random()*.3)).add(K.V(rr(-.18,.18),rr(-.1,.2),rr(-.18,.18))),w,rr(.012,.034),rr(.3,.6))}
  return t<end}));
 K.at(d,()=>{crown(K,b,1.2);const p=K.chest(foe);for(let i=0;i<64;i++){const v=K.V(rr(-2.4,2.4),rr(.6,4.4),rr(-2.4,2.4)).addScaledVector(f,rr(0,2));dr(p.clone(),v,rr(.018,.05),rr(.4,.8))}})};

// ================================================================== Dead Calm
const POOL_FS=`
uniform float now,open,shut,seed,slit,rag;uniform vec2 cutd;uniform vec4 hits;varying vec2 st;${BRINE}
void main(){vec2 p=(st-.5)*2.;float r=length(p);r+=rag*(.34*(noise(p*2.6+seed)-.35)+.10*(noise(p*8.+seed)-.5));if(r>open)discard;float sm=noise(p*vec2(1.6,5.)+seed);
 vec3 c=mix(vec3(.012,.070,.165),vec3(.020,.16,.33),cut(sm+.25*(1.-r),.62));c=mix(c,vec3(.05,.36,.60),cut(noise(p*vec2(2.2,15.)+seed*3.),.80)*.7);
 // the surface answers each attack with a single thin ring that is gone again at once
 for(int i=0;i<4;i++){float h=i==0?hits.x:i==1?hits.y:i==2?hits.z:hits.w,a=now-h;if(a>0.&&a<.34){float R=a*2.6;c=mix(c,rim,line(r-R,.010)*(1.-a/.34));}}
 if(rag>0.){float e=noise(p*vec2(3.,5.)+seed-now*.5);c=mix(vec3(.03,.27,.55),vec3(.05,.44,.74),cut(e,.45));c=mix(c,glass,cut(e,.66));c=mix(c,rim,cut(noise(p*9.+now),.78));c=mix(c,pearl,cut(r-open,-.09-.05*e));}c=mix(c,glass,line(r-open+.035,.008));c=mix(c,pearl,line(r-open+.010,.012));
 // the cut opens the pool along one straight line
 float sd=abs(dot(p,vec2(-cutd.y,cutd.x)));if(slit>0.){float g=.16*slit*(1.-r*r);if(sd<g)discard;c=mix(c,pearl,1.-cut(sd,g+.022));}
 float al=.80*(1.-shut);gl_FragColor=vec4(c,al);}`;
const FLAT_VS=`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const EDGE_FS=`
uniform float k;varying vec2 st;void main(){float x=st.x,y=abs(st.y-.5)*2.,run=smoothstep(0.,.12,k)*1.06,tail=clamp((k-.34)/.66,0.,1.);if(x>run||x<tail*tail)discard;float w=.9*pow(sin(3.14159*clamp(x,.001,.999)),.45)*(1.-.75*tail);
 float a=1.-smoothstep(w*.55,w,y);if(a<.02)discard;vec3 c=mix(vec3(.02,.12,.85),vec3(.16,.50,1.),1.-smoothstep(.2*w,.62*w,y));c=mix(c,vec3(.88,.97,1.),1.-smoothstep(.08*w,.24*w,y));gl_FragColor=vec4(c,a);}`;
mats.pool=()=>{const m=mat(FLAT_VS,POOL_FS,{now:0,open:0,shut:0,seed:0,slit:0,rag:0,cutd:new (T3().Vector2)(1,0),hits:new (T3().Vector4)(9,9,9,9)},1);m.depthWrite=false;return m};
mats.edge=()=>{const m=mat(FLAT_VS,EDGE_FS,{k:0},1);m.depthWrite=false;return m};
mats.hang=()=>mat(HANG_VS,DROP_FS,{now:0,fall:1});
P.giyu=(K,me,foe,d)=>{const T=T3(),t0=.42;K.at(t0,()=>{const o=pal(K,me,foe);if(!o)return;const c=o.position.clone().setY(.055),m=mats.pool(),u=m.uniforms,S=2.05,x=plain(K,new T.PlaneGeometry(1,1),m,1);x.rotation.x=-Math.PI/2;x.position.copy(c);x.scale.setScalar(S*2);u.seed.value=Math.random()*9;u.hits.value.set(.77,.91,1.05,1.19);
  // his cut runs level through the enemy, square to the way they face each other
  const f=dirTo(me.pos,foe.pos),s=right(),dir=s.clone().addScaledVector(f,-s.dot(f)*.35).setY(0).normalize();u.cutd.value.set(dir.x,-dir.z);
  K.add(x,e=>{const t=e.t+t0;u.now.value=t;u.open.value=.995*out(c01(e.t/.3));u.slit.value=out(c01((t-d-.05)/.2));u.shut.value=ease(c01((t-d-.24)/.36));return t<d+.62});
  // drops lift off the still water and simply stop in the air until he has cut
  const dr=drops(K,46,d-t0+.75,{hang:1,fall:d-t0+.05});for(let i=0;i<46;i++){const a=i*2.4,r=S*.9*Math.sqrt((i+.5)/46);if(r<.45)continue;dr(c.clone().add(K.V(Math.cos(a)*r,.02,Math.sin(a)*r)),K.V(0,rr(.25,1.7),0),rr(.016,.036),3)}
  K.at(d-t0-.03,()=>{const e=mats.edge(),b=plain(K,new T.PlaneGeometry(4.6,.17),e,6),n=X.toCam(),y=V().crossVectors(n,dir).normalize();b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(dir,y,V().crossVectors(dir,y)));b.position.copy(X.off(K.chest(foe),.55));K.add(b,q=>{e.uniforms.k.value=q.t/.46;return q.t<.46})})})};

// ================================================================== Water Prison
const BALL_VS=`
uniform float now;varying vec3 N,vP;void main(){vec3 p=position;p*=1.+.026*sin(p.x*5.+now*4.)+.022*sin(p.y*6.-now*5.)+.018*sin(p.z*7.+now*6.);vP=p;N=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const BALL_FS=`
uniform float now,o,seed,wind;varying vec3 N,vP;${BRINE}
void main(){vec3 n=normalize(N);float f=n.z;vec2 q=n.xy+vec2(0.,.20);float r=length(q),th=atan(q.y,q.x)/6.2831853,w=noise(vP.xy*3.2+seed+now*.35);
 float cur=noise(vP.xy*vec2(2.3,4.8)+vec2(w*1.4-now*.3,now*.5)+seed);
 vec3 c=mix(vec3(.02,.20,.48),vec3(.05,.46,.76),smoothstep(-.8,.7,n.y+.5*(w-.5)));c=mix(c,vec3(.25,.80,.95),cut(cur,.66)*.7);float a=.40+.10*cut(cur,.66);
 float edge=1.-smoothstep(.0,.52,f);a=mix(a,.86,edge);c=mix(c,vec3(.36,.86,.98),edge*.55);
 // the painted spiral: a brush line that winds out from low in the middle, thick and thin
 float turns=r*2.65-th-now*.42+.035*sin(th*31.4+now*3.)+.05*(w-.5),s=abs(fract(turns)-.5),wd=(.055+.050*noise(vec2(th*9.,floor(turns-th)*3.1+seed)))*(.65+.5*r);
 float ln=(1.-cut(s,wd))*cut(wind*1.45,r)*smoothstep(.0,.05,r);c=mix(c,pearl,ln);a=mix(a,.94,ln);
 c=mix(c,rim,line(f-.20,.035));a=mix(a,.95,line(f-.20,.035));float gl=1.-cut(length((n.xy-vec2(-.46,.56))*vec2(1.,1.7)),.12);c=mix(c,vec3(1.),gl);a=max(a,gl*.95);
 gl_FragColor=vec4(c,a*o);}`;
mats.ball=()=>{const m=mat(BALL_VS,BALL_FS,{now:0,o:1,seed:0,wind:0},1);m.side=T3().FrontSide;m.depthWrite=false;return m};
// called by MV.kisame_prison, which keeps the enemy afloat in it: C centre, R radius
const ball=(K,R)=>{const m=mats.ball(),x=plain(K,new (T3().SphereGeometry)(1,40,28),m,6);m.uniforms.seed.value=Math.random()*9;x.scale.setScalar(.05);x.userData.tick=(t)=>{const k=out(c01(t/.3));m.uniforms.now.value=t;m.uniforms.wind.value=c01((t-.1)/.55);x.scale.setScalar(Math.max(.05,R*k))};return x};
P.kisame_prison=(K,me,foe,d)=>{const H=foe.h||1.8,R=H*.76,A=foe.pos.clone().setY(0),dr=drops(K,190,3.4);
 // three ropes of water climb round the enemy from the ground and close over the head; the ball forms where they meet
 for(let i=0;i<3;i++)K.at(.42+i*.05,()=>{const L=[];for(let j=0;j<=22;j++){const k=j/22,a=i/3*TAU+k*TAU*.95,r=R*(1.35-.25*k)*Math.sqrt(Math.max(.02,1-Math.pow(k,5)));L.push(A.clone().add(K.V(Math.cos(a)*r,.05+k*(H*.5+.22+R),Math.sin(a)*r)))}const x=rope(K,L,.085,70,8),u=x.material.uniforms;K.add(x,e=>{u.now.value=e.t;u.a1.value=out(c01(e.t/.34));u.a0.value=ease(c01((e.t-.3)/.26))*u.a1.value;return e.t<.56})});
 for(let i=0;i<36;i++)K.at(.45+i*.012,()=>{const a=Math.random()*TAU;dr(A.clone().add(K.V(Math.cos(a)*R*1.25,.08,Math.sin(a)*R*1.25)),K.V(-Math.cos(a)*rr(.2,.9),rr(2,5.2),-Math.sin(a)*rr(.2,.9)),rr(.014,.038),rr(.4,.7))});
 K.at(2.45,()=>{crown(K,A,1.5);const pm=mats.pool(),pu=pm.uniforms,pd=plain(K,new (T3().PlaneGeometry)(1,1),pm,1);pd.rotation.x=-Math.PI/2;pd.position.copy(A).setY(.055);pd.scale.setScalar(R*3.3);pu.seed.value=Math.random()*9;pu.rag.value=1;K.add(pd,e=>{pu.now.value=e.t;pu.open.value=.98*out(c01(e.t/.4));pu.shut.value=ease(c01((e.t-.7)/.7));return e.t<1.4});for(let i=0;i<90;i++){const a=Math.random()*TAU,z=rr(-1,1),q=Math.sqrt(1-z*z)*R;dr(A.clone().add(K.V(Math.cos(a)*q,H*.5+.22+z*R*.9,Math.sin(a)*q)),K.V(Math.cos(a)*rr(.4,2.2),rr(-.6,2),Math.sin(a)*rr(.4,2.2)),rr(.02,.055),rr(.45,.8))}})};

// ================================================================== Water Stream Fist
const SILK_FS=`
uniform float now,seed,o;varying vec2 st;varying float ag;${BRINE}
void main(){float x=st.x,y=abs(st.y-.5)*2.,n=noise(vec2(x*2.1-now*2.4,st.y*2.6)+seed),m=noise(vec2(x*1.1-now*3.4,st.y*9.+n*2.)+seed);
 float body=(1.-smoothstep(.30,1.,y+.25*(n-.5)))*(.55+.45*n);vec3 c=mix(vec3(.010,.050,.26),vec3(.03,.24,.74),smoothstep(.18,.75,body*(.6+.7*m)));
 float th=1.-smoothstep(0.,.10,abs(y-.50-.32*(n-.5)));c=mix(c,vec3(.22,.62,1.),th*.75);float co=1.-smoothstep(0.,.07,abs(st.y-.5-.22*(n-.5)));c=mix(c,vec3(.55,.87,1.),co*.6);
 vec2 g=vec2(x*1.6-now*.9,st.y*3.),ce=floor(g),q=fract(g)-.5;float h=hash(ce+seed),s=(1.-smoothstep(0.,.10,abs(q.x)*.55+abs(q.y)*.35))*step(.70,h);c=mix(c,vec3(.93,.99,1.),s);
 float a=max(body*.80,max(th*.55*body*2.,s*body*1.6))*o*ag;if(a<.01)discard;gl_FragColor=vec4(c,min(.92,a));}`;
const SILK_VS=`attribute float age;varying vec2 st;varying float ag;void main(){st=uv;ag=age;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
mats.silk=()=>{const m=mat(SILK_VS,SILK_FS,{now:0,seed:0,o:1},1);m.depthWrite=false;return m};
// a wide band through a list of points {p, t}: fades with age at the tail and swells in the middle
function silk(K,max){const T=T3(),g=new T.BufferGeometry(),pos=new Float32Array(max*6),uv=new Float32Array(max*4),age=new Float32Array(max*2),ix=[];for(let i=0;i<max-1;i++){const k=i*2;ix.push(k,k+1,k+2,k+2,k+1,k+3)}for(const [n,a,s] of [['position',pos,3],['uv',uv,2],['age',age,1]])g.setAttribute(n,new T.BufferAttribute(a,s).setUsage(T.DynamicDrawUsage));g.setIndex(ix);g.setDrawRange(0,0);const m=mats.silk();m.uniforms.seed.value=Math.random()*9;const x=plain(K,g,m,5),t=V(),sd=V(),pr=V(),cam=X.toCam();
 x.userData.draw=(L,w,fade)=>{const n=Math.min(max,L.length);let s=L.off||0;for(let i=0;i<n;i++){const a=L[Math.max(0,i-1)].p,b=L[Math.min(n-1,i+1)].p,p=L[i].p;if(i)s+=p.distanceTo(L[i-1].p);t.copy(b).sub(a);sd.crossVectors(t,cam);if(sd.lengthSq()<1e-7)sd.copy(pr);else sd.normalize();if(i&&sd.dot(pr)<0)sd.negate();pr.copy(sd);const k=i/Math.max(1,n-1),z=w*(.18+.82*Math.sin(Math.PI*Math.pow(k,.75)*.94+.12))/2;pos.set([p.x+sd.x*z,p.y+sd.y*z,p.z+sd.z*z,p.x-sd.x*z,p.y-sd.y*z,p.z-sd.z*z],i*6);uv.set([s,0,s,1],i*4);const f=fade(L[i],k);age[i*2]=age[i*2+1]=f}
  for(const k of ['position','uv','age'])g.attributes[k].needsUpdate=true;g.setDrawRange(0,Math.max(0,n-1)*6)};return x}
P.garou_fist=(K,me,foe,d)=>{const o0=me.o,cam=X.toCam(),dr=drops(K,70,2),f=dirTo(me.pos,foe.pos),s=right();
 // the bands trail from both hands through the whole kata, held a little behind the arms so his body stays readable
 for(const arm of ['aR','aL']){const x=silk(K,64),L=[];L.off=0;let last=-1;K.add(x,e=>{const t=e.t;x.material.uniforms.now.value=t;if(me.o===o0&&t>.05&&t<d+.42&&t-last>.014){last=t;const p=K.hand(me,arm).addScaledVector(cam,-.16);if(!L.length||p.distanceTo(L[L.length-1].p)>.012)L.push({p,t})}while(L.length&&(t-L[0].t>.52||L.length>64)){if(L[1])L.off+=L[1].p.distanceTo(L[0].p);L.shift()}
   for(const q of L)q.p.y+=(e.dt||.016)*.12;x.visible=L.length>2;if(x.visible)x.userData.draw(L,.54,q=>1-ease(c01((t-q.t)/.52)));return t<d+1})}
 // the redirected force: three long bands swing in from the hands, round the enemy and out past them, one after another
 [[.0,.55,1.25,1],[.13,-.75,1.05,-1],[.26,.1,1.45,1]].forEach(([w,tilt,r,q],i)=>K.at(Math.max(.02,d-.16+w),()=>{const c=K.chest(foe),h=K.hand(me,i%2?'aL':'aR'),L=[],N=44,cv=[h];for(let j=0;j<=16;j++){const k=j/16,a=Math.PI+q*(k*TAU*.92-.35);cv.push(c.clone().addScaledVector(s,Math.cos(a)*r*Math.sign(s.dot(f)||1)*(1+.35*k)).add(K.V(0,Math.sin(a)*r*.62+tilt*(k-.5)*1.1,0)).addScaledVector(cam,Math.sin(a+.7)*.75))}const C=new (T3().CatmullRomCurve3)(cv);for(let j=0;j<N;j++)L.push({p:C.getPoint(j/(N-1)),k:j/(N-1)});const x=silk(K,N);x.userData.draw(L,.66,()=>1);K.add(x,e=>{const z=out(c01(e.t/.26)),b=ease(c01((e.t-.2)/.42)),A=x.geometry.attributes.age;for(let j=0;j<N;j++){const k=j/(N-1),v=c01((z-k)*9)*c01((k-b*1.15)*5+1);A.array[j*2]=A.array[j*2+1]=v}A.needsUpdate=true;x.material.uniforms.now.value=e.t*1.6;return e.t<.66})}));
 for(const [t,n] of [[d,20],[d+.14,34]])K.at(t,()=>{const p=K.chest(foe).addScaledVector(f,-.15);for(let i=0;i<n;i++){const v=f.clone().multiplyScalar(rr(.8,3.4)).add(K.V(rr(-1.5,1.5),rr(.1,2.4),rr(-1.5,1.5)));dr(p.clone(),v,rr(.012,.034),rr(.35,.6))}})};
D.rope=rope;D.ball=ball;D.drops=drops;D.splash=crown;
// compiled while the stage mounts, only for the fighters who own these moves
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{},is=r=>r.test(c.a||'')||r.test(c.b||'');if(is(/^tanjiro/))L.push(mats.wheel(),mats.rope(),mats.pool(),mats.edge(),mats.hang());if(is(/^kisame/))L.push(mats.ball(),mats.pool(),mats.rope(),mats.drop(),mats.crown());if(is(/^garou/))L.push(mats.silk(),mats.drop());return L};
})();
