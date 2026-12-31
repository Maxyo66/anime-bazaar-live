// FIREFORMS-1231 (the owner 12-31, after the water moves: "lets keep working then"): four fire moves, each its own body of fire built
// after its card picture. One continuous flame per move, never flames piled on each other, and no two moves share a shape:
//   ribbon   Hinokami Kagura: a great crescent of liquid fire, pale yellow cells with bold ink lines between orange streams
//   wheel    Hinokami Kagura: Fire Wheel: a white-hot line in a ring of dark red tongues, with a fat burning head
//   tiger    Rengoku's Flame Tiger: one flame in the shape of a leaping tiger, stripes, fangs and all
//   breath   Fire Dragon's Roar: a cone of streaming fire that opens out from the mouth
// Shapes move on the graphics card; a move costs two to four draw calls. Noise and edge helpers come from stage/tide.js
// (adapted from GameDev-AI's Tide Cut, MIT; the notice is there).
(()=>{
'use strict';const S3=window.STAGE3D;if(!S3||!S3.tide||!S3.pic)return;
const {V,mat,mats,inst,BRINE,c01,rr}=S3.tide,{pal,mid,dirTo}=S3.pic,X=S3.kit,TAU=Math.PI*2,P=S3.pictured,T3=()=>window.THREE;
const ease=k=>k*k*(3-2*k),out=k=>1-(1-k)*(1-k);
const FIRE=BRINE+`
const vec3 soot=vec3(.045,.008,.010),wine=vec3(.33,.018,.014),red=vec3(.74,.060,.016),flame=vec3(.98,.27,.020),amber=vec3(1.,.55,.05),gold=vec3(1.,.80,.17),straw=vec3(1.,.95,.47),white=vec3(1.,.99,.86);
`;
const NOISE=BRINE.split('\n').slice(0,3).join('\n'); // hash and noise alone, for vertex shaders
const plain=(K,g,m,ro=4)=>{const x=new (T3().Mesh)(g,m);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.renderOrder=ro;return x};
// the plane a figure of fire stands in: x = the way the move goes, y = up, tipped toward the camera by k
const stand=(K,f,k)=>{const T=T3(),n=V().crossVectors(f,K.V(0,1,0)).normalize();if(n.dot(X.toCam())<0)n.negate();n.lerp(X.toCam(),k).normalize();const y=K.V(0,1,0).addScaledVector(n,-n.y).normalize(),x=V().crossVectors(y,n).normalize();return{x,y,n,sg:x.dot(f)>0?1:-1,q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,n))}};
// ---- embers: flakes that are thrown, slow down in the air and drift up as they cool. One draw call for a whole move ----
const EMBER_VS=`
attribute vec4 iP,iV;attribute float iL;uniform float now;varying float k,h;
void main(){float a=now-iP.w;k=a/iL;h=fract(iP.x*7.3+iP.z*3.1+iP.w*5.7);float g=1.-exp(-a*3.2);vec3 c=iP.xyz+iV.xyz*g*.31+vec3(.10*sin(a*7.+h*40.),.55*a*a+.12*a,.10*cos(a*6.+h*30.))*smoothstep(.05,.3,a);
 float s=iV.w*smoothstep(0.,.06,k)*(1.-smoothstep(.45,1.,k));if(k<0.||k>1.||c.y<.02)s=0.;float r=h*6.+a*(5.+7.*h);mat2 m=mat2(cos(r),-sin(r),sin(r),cos(r));vec3 q=position;q.xy=m*q.xy;q.yz=m*q.yz;gl_Position=projectionMatrix*modelViewMatrix*vec4(c+q*s,1.);}`;
const EMBER_FS=`varying float k,h;void main(){vec3 c=mix(vec3(1.,.93,.50),vec3(1.,.55,.06),smoothstep(.0,.3,k+.2*h));c=mix(c,vec3(.80,.09,.02),smoothstep(.35,.8,k));gl_FragColor=vec4(c,1.);}`;
mats.ember=()=>mat(EMBER_VS,EMBER_FS,{now:0});
function embers(K,n,life){const T=T3(),m=mats.ember(),x=plain(K,inst(new T.OctahedronGeometry(1,0),n,{iP:4,iV:4,iL:1}),m,5);x.visible=false;let now=0,i=0;K.add(x,e=>{now=e.t;m.uniforms.now.value=now;return now<life});
 return (p,v,size,L)=>{const k=i++%n,A=x.geometry.attributes;A.iP.array.set([p.x,p.y,p.z,now],k*4);A.iV.array.set([v.x,v.y,v.z,size],k*4);A.iL.array[k]=L;A.iP.needsUpdate=A.iV.needsUpdate=A.iL.needsUpdate=true;x.geometry.instanceCount=Math.min(n,i);x.visible=true}}
// ---- the burning sword: one flame lying along the blade and licking off its back ----
const SHEATH_FS=`
uniform float now,o,seed;varying vec2 st;${FIRE}
void main(){float x=st.x,y=(st.y-.34)*3.,n=noise(vec2(x*5.-now*7.,y*1.6-now*2.)+seed),m=noise(vec2(x*11.-now*11.,y*3.)+seed*2.);float w=.30*pow(sin(3.1416*clamp(x*.92+.05,0.,1.)),.55)*o,up=.75*o*(n*.8+m*.5)*smoothstep(.0,.25,x)*(1.-smoothstep(.93,1.,x));
 float d=y<0.?-y-w*.8:y-w*.7-up;if(d>0.)discard;float k=clamp(-d/(w*.8+.001),0.,1.);vec3 c=mix(red,flame,cut(k,.20));c=mix(c,amber,cut(k,.48));c=mix(c,straw,cut(k+.2*(m-.5),.80));gl_FragColor=vec4(c,1.);}`;
const FLAT_VS=`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
mats.sheath=()=>mat(FLAT_VS,SHEATH_FS,{now:0,o:0,seed:0});
// who = {b,o}; alive() says whether that figure is still the one on stage
function sheath(K,b,t0,t1,alive){if(!b||!b.blade)return;K.at(t0,()=>{if(!alive())return;const T=T3(),L=b.bladeLen||.74,m=mats.sheath(),x=plain(K,new T.PlaneGeometry(1,1),m,4),u=m.uniforms,p=V(),q=V(),d=V(),y=V(),n=V(),cam=X.toCam(),M=new T.Matrix4();u.seed.value=Math.random()*9;let py=null;
 // placed at the moment of drawing: the hands and the sword are corrected after the effects have run
 x.onBeforeRender=()=>{if(!b.blade.parent)return;b.blade.localToWorld(p.set(0,.02,0));b.blade.localToWorld(q.set(0,-L*1.06,0));d.copy(q).sub(p);const len=d.length();d.divideScalar(len||1);y.crossVectors(cam,d);if(y.lengthSq()<1e-4){if(py)y.copy(py)}y.normalize();if(py?y.dot(py)<0:y.y<0)y.negate();py=y.clone();n.crossVectors(d,y);
  x.quaternion.setFromRotationMatrix(M.makeBasis(d,y,n));x.scale.set(len,.46,1);x.position.copy(p).lerp(q,.5).addScaledVector(y,.06).addScaledVector(cam,.04);x.matrixWorld.compose(x.position,x.quaternion,x.scale)};
 K.add(x,e=>{if(!alive()||!b.blade.parent)return false;const t=e.t+t0;u.now.value=t;u.o.value=out(c01(e.t/.18))*(1-ease(c01((t-t1+.2)/.2)));return t<t1})})}

// ================================================================== Hinokami Kagura
const BOW_VS=`
uniform float R,W,a0,a1,now;varying vec2 st;
void main(){st=uv;float u=uv.x,v=uv.y,a=mix(a0,a1,u),w=W*pow(sin(3.14159*clamp(u*.90+.07,0.,1.)),.72),r=R*(1.+.035*sin(u*9.-now*5.))+(v-.42)*w;
 vec3 p=vec3(cos(a)*r,sin(a)*r,.26*w*sin(v*3.1416)+.10*sin(u*7.+now*4.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const BOW_FS=`
uniform float now,seed,head,tail,torn,len,thin;varying vec2 st;${FIRE}
void main(){float u=st.x,y=st.y,x=u*len;if(u>head)discard;
 // the drawing: long poured cells. Two slow warps make them swell, pinch and hook like ink in water
 vec2 q=vec2(x*.62-now*.95,y*mix(2.1,1.2,thin))+seed;q+=.62*vec2(noise(q*1.15+now*.35),noise(q*1.3+7.-now*.3));q+=.22*vec2(noise(q*2.7),noise(q*2.9+3.));float f=noise(q*vec2(1.25,1.9)),g=noise(q*vec2(1.7,3.4)+11.);
 float e=min(y-.05,.95-y),lick=.30*pow(noise(vec2(x*1.9-now*3.2,seed+step(.5,y)*5.)),1.5)+.10*noise(vec2(x*5.-now*6.,seed+y*3.));e-=lick*(y>.5?1.:.55);
 // it tears open from the tail and round the ends
 float rip=.75*f+.25*g,cutt=torn*1.15+.9*(1.-smoothstep(0.,.10,u-tail))-.02,hd=(1.-smoothstep(0.,.05,head-u))*step(head,.995);if(e<0.||rip<cutt||e<hd*.28)discard;
 vec3 c=mix(flame,red,cut(g,.66));c=mix(c,amber,cut(f,.40)*.75);float cell=cut(f,.505);c=mix(c,straw,cell);c=mix(c,vec3(1.,.985,.66),cut(f,.63));c=mix(c,flame,cell*cut(g,.72));
 c=mix(c,soot,line(f-.505,.020+.020*g));c=mix(c,soot,line(g-.72,.012)*cell);c=mix(c,wine,line(g-.66,.018)*(1.-cell));
 c=mix(c,flame,1.-cut(e,.085));c=mix(c,red,1.-cut(e,.045));c=mix(c,soot,1.-cut(e,.020));c=mix(c,wine,(1.-cut(rip,cutt+.045))*step(.001,torn+step(u-tail,.1)));
 gl_FragColor=vec4(c,1.);}`;
mats.bow=()=>mat(BOW_VS,BOW_FS,{R:1.8,W:1,a0:0,a1:1,now:0,seed:0,head:0,tail:-1,torn:0,len:6,thin:0});
// where the cut lands, the same liquid fire stands up round the enemy in one ring and falls away in hooks
const POUR_VS=`
uniform float t,size,seed;varying vec2 st;varying float H;
void main(){st=uv;float a=uv.x*6.2831853,b=uv.y,rise=1.-exp(-t*9.),k=a+seed,f=.62+.24*sin(3.*k+1.3)+.16*sin(5.*k-2.*t)+.10*cos(8.*k+t*3.);H=f;float jump=sin(3.14159*pow(clamp(t,0.,1.),.62));
 float r=.16+rise*(.50+.34*t)+b*b*.42*jump+.04*sin(6.*k+b*5.-t*8.);a+=b*b*(.55+.5*t)+.12*sin(b*4.+k*2.-t*6.);vec3 p=vec3(cos(a)*r,1.55*b*f*jump,sin(a)*r);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*size,1.);}`;
const POUR_FS=`
uniform float t,seed;varying vec2 st;varying float H;${FIRE}
void main(){float b=st.y,n=9.,x=st.x*n;vec2 q=vec2(x*.62+b*.4,b*1.5-t*2.2)+seed;q+=.5*vec2(noise(q*1.3),noise(q*1.5+4.));vec2 w=vec2(mod(q.x,64.),q.y);float f=noise(w*vec2(1.3,1.5));
 float s=x+.22*sin(b*5.+x*.7+t*7.),i=floor(s),d=9.;for(int j=-1;j<=1;j++){float k=i+float(j),h=hash(vec2(mod(k,n),seed)),y=b/(.62+.38*h),cx=k+.5+.24*(h-.5)+.34*y*y;d=min(d,abs(s-cx)-.60*pow(max(0.,1.-y),.72)+step(1.,y)*9.);}
 float e=-d-1.15*smoothstep(.45,1.,t)*(.45+.55*f)*(.35+b);if(e<0.)discard;
 vec3 c=mix(flame,amber,cut(f,.42));c=mix(c,straw,cut(f+.22*(.5-b),.53));c=mix(c,soot,line(f+.22*(.5-b)-.53,.022));c=mix(c,flame,1.-cut(e,.11));c=mix(c,red,1.-cut(e,.07));c=mix(c,soot,1.-cut(e,.028));gl_FragColor=vec4(c,1.);}`;
mats.pour=()=>mat(POUR_VS,POUR_FS,{t:0,size:1,seed:0});
P.hinokami=(K,me,foe,d)=>{const T=T3(),f=dirTo(me.pos,foe.pos),o0=me.o,em=embers(K,150,2.4),S=stand(K,f,.42),H=foe.h||1.8;sheath(K,me.b,.05,1.2,()=>me.o===o0);
 // one great downward crescent, from behind his raised sword over and down through the enemy, and a thin streamer outside it
 K.at(d-.15,()=>{const c=mid(me.pos,foe.pos,.56).setY(1.22),G=new T.Group();G.position.copy(c);G.quaternion.copy(S.q);if(S.sg<0)G.scale.x=-1;const L=[];
  for(const [R,W,a0,a1,thin,lag] of [[1.66,1.58,2.75,-1.02,0,0],[2.50,.40,2.35,-.62,1,.05]]){const m=mats.bow(),u=m.uniforms;Object.assign(u.R,{value:R});u.W.value=W;u.a0.value=a0;u.a1.value=a1;u.thin.value=thin;u.len.value=R*(a0-a1);u.seed.value=rr(0,20);G.add(plain(K,new T.PlaneGeometry(1,1,90,8),m,thin?5:4));L.push([u,lag])}
  let sp=0;const at=a=>{const p=V().set(Math.cos(a)*1.7*S.sg,Math.sin(a)*1.7,0).applyQuaternion(S.q).add(c);p.y=Math.max(.1,p.y);return p};
  K.add(G,e=>{for(const [u,lag] of L){const t=e.t-lag;u.now.value=e.t;u.head.value=1.002*ease(c01(t/.20));u.tail.value=-.12+1.0*Math.pow(c01((t-.30)/.42),1.4);u.torn.value=.62*ease(c01((t-.26)/.44))}
   while(sp<e.t&&e.t<.5){sp+=.008;const h=ease(c01(e.t/.20)),a=2.75-3.77*h*Math.random(),p=at(a),v=p.clone().sub(c).normalize().multiplyScalar(rr(1,5));em(p,v,rr(.012,.034),rr(.35,.8))}
   return e.t<.76})});
 K.at(d,()=>{const m=mats.pour(),x=plain(K,new T.PlaneGeometry(1,1,96,12),m,4),u=m.uniforms;x.position.copy(foe.pos).setY(.04);u.size.value=1.3*Math.min(1.5,Math.max(1,H/1.8));u.seed.value=rr(0,6);K.add(x,e=>{u.t.value=e.t/.72;return e.t<.72});const p=K.chest(foe);for(let i=0;i<46;i++)em(p.clone().add(K.V(rr(-.3,.3),rr(-.7,.3),rr(-.3,.3))),K.V(rr(-5,5),rr(1,7),rr(-5,5)),rr(.014,.042),rr(.45,1))})};

// ================================================================== Hinokami Kagura: Fire Wheel
const RING_VS=`
uniform float R,head,back,now,lift;varying vec2 st;varying float hd;
void main(){st=uv;float a=uv.x*6.2831853,behind=(back<1.?head-uv.x:fract(back-uv.x))*6.2831853;hd=exp(-pow(max(0.,behind-.10)/.55,2.));if(back>=1.)hd=max(hd,exp(-pow((6.2831853-behind)/.20,2.)));float w=mix(1.10,1.50,hd)*lift,v=uv.y-.42;
 float r=R*(1.+.02*sin(a*5.-now*9.))+v*w;float t=3.72-a;vec3 p=vec3(cos(t)*r,sin(t)*r,.10*sin(a*3.+now*5.));vec4 q=modelMatrix*vec4(p,1.);q.y=max(q.y,.05+.02*uv.y);gl_Position=projectionMatrix*viewMatrix*q;}`;
const RING_FS=`
uniform float now,seed,head,burn,len;varying vec2 st;varying float hd;${FIRE}
// one row of torn tongues leaning back along the ring; returns how far they reach at x
float tongues(float x,float n,float sd){float s=x*n,i=floor(s),r=0.;for(int j=-1;j<=1;j++){float k=i+float(j),h=hash(vec2(mod(k,n),sd)),z=s-k-.15-.5*h;r=max(r,(.35+.65*h)*(z<0.?0.:max(0.,1.-z*(.75+.5*h))));}return r;}
void main(){float u=st.x,x=u*len,y=(st.y-.42)*2.;if(u>head)discard;float b=(head-u)*len,n=noise(vec2(x*1.7+now*3.,y*2.6)+seed),m=noise(vec2(x*4.4+now*6.,y*6.)+seed);
 float o=.17+.34*hd+(.95*pow(noise(vec2(x*1.25+now*3.4,seed)),1.7)+.42*tongues(u-now*.03,15.,seed)*noise(vec2(x*.8,seed+4.)))*(1.-.5*hd)+.16*(m-.5),i=-(.13+.36*hd+.42*pow(noise(vec2(x*1.6+now*3.,seed+8.)),1.8)*(1.-.6*hd))-.10*(n-.5);
 float round=1.-smoothstep(0.,.42,b);if(head<1.){o*=sqrt(max(0.,1.-round*round));i*=sqrt(max(0.,1.-round*round));}
 float w=.55+.45*n,e=y>0.?o-y:y-i;float dead=burn*1.25-.12;if(e<0.||w*.7+.3*m<dead)discard;
 float str=noise(vec2(x*1.1+now*3.2,y*8.+n*1.5)+seed*3.),lit=e*.9-abs(y)*.30+.42*(str-.5)+.30*hd;vec3 c=mix(wine,red,cut(lit,-.10));c=mix(c,flame,cut(lit,.10));c=mix(c,amber,cut(lit,.27)*.8);
 // the fat head: orange and gold with white strokes that follow the turn
 float g=hd*smoothstep(.05,.30,e);c=mix(c,flame,cut(g,.25));c=mix(c,amber,cut(g+.35*(n-.5),.52));c=mix(c,gold,cut(g+.5*(n-.5),.80));
 // the white-hot line of the blade's edge runs the whole way round
 float bend=y-.02-.10*(noise(vec2(x*.9,seed))-.5),lw=.042+.022*sin(x*1.7+seed)+.03*hd;c=mix(c,flame,1.-cut(abs(bend),lw+.085));c=mix(c,amber,1.-cut(abs(bend),lw+.035));c=mix(c,white,1.-cut(abs(bend),lw));
 for(int j=0;j<3;j++){float yy=-.26+.24*float(j)+(j>0?.12:0.)+.06*sin(x*1.3+float(j)*2.),s=noise(vec2(x*.8+now*2.,float(j)*9.+seed));c=mix(c,white,(1.-cut(abs(y-yy),.030*smoothstep(.45,.62,s)))*smoothstep(.45,.75,hd));}
 c=mix(c,soot,1.-cut(e,.040));c=mix(c,wine,(1.-cut(w*.7+.3*m,dead+.05))*step(.01,burn));gl_FragColor=vec4(c,1.);}`;
mats.ring=()=>mat(RING_VS,RING_FS,{R:1.5,head:0,back:0,now:0,lift:0,seed:0,burn:0,len:9});
P.fire_wheel=(K,me,foe,d)=>{const T=T3(),f=dirTo(me.pos,foe.pos),o0=me.o,em=embers(K,190,2.6),S=stand(K,f,.36),H=foe.h||1.8;sheath(K,me.b,.05,1.15,()=>me.o===o0);
 // the ring stands round the enemy. He vaults over along it with the burning head at his sword; once he is past, it runs on
 // under the enemy's feet, closes, and the whole wheel draws in on them and burns out
 const t0=d-.36,R0=Math.max(1.5,H*.84),c=foe.pos.clone().setY(R0*1.10),G=new T.Group(),m=mats.ring(),u=m.uniforms,x=plain(K,new T.PlaneGeometry(1,1,150,6),m,4);G.add(x);G.quaternion.copy(S.q);G.position.copy(c);if(S.sg<0)G.scale.x=-1;u.seed.value=rr(0,20);let sp=t0;
 const at=(k,r)=>{const a=3.72-k*TAU,p=V().set(Math.cos(a)*r*S.sg,Math.sin(a)*r,0).applyQuaternion(S.q).add(G.position);p.y=Math.max(.08,p.y);return p};
 K.at(t0,()=>K.add(G,e=>{const t=e.t+t0,k=t<d?.80*Math.pow(c01(e.t/(d-t0)),1.45):.80+1.25*(t-d)/.64+.25*out(c01((t-d)/.12)),z=ease(c01((t-d-.17)/.30)),r=R0*(1-.40*z);u.now.value=t;u.head.value=Math.min(1.001,k);u.back.value=k;u.R.value=r;u.lift.value=.35+.65*c01(k*7);u.len.value=r*TAU;u.burn.value=ease(c01((t-d-.24)/.40));
  while(sp<t&&t<d+.34){sp+=.006;const q=t<d?k-.10*Math.random():Math.random(),p=at(q,r),v=p.clone().sub(G.position).normalize().multiplyScalar(rr(.6,4.5));em(p,v,rr(.012,.034),rr(.35,.85))}
  return t<d+.64}));
 K.at(d+.2,()=>{const p=K.chest(foe);for(let i=0;i<40;i++)em(p.clone().add(K.V(rr(-.4,.4),rr(-.7,.5),rr(-.4,.4))),K.V(rr(-4,4),rr(2,7),rr(-4,4)),rr(.014,.040),rr(.5,1))})};

// ================================================================== Rengoku: Flame Tiger
const TIGER_FS=`
uniform float now,seed,run,jaw,burn,pitch;varying vec2 st;${FIRE}
float cap(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 q=p-a,l=b-a;float h=clamp(dot(q,l)/dot(l,l),0.,1.);return length(q-l*h)-mix(ra,rb,h);}
float join(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float tri(vec2 p,vec2 a,vec2 b,vec2 c){vec2 e0=b-a,e1=c-b,e2=a-c,v0=p-a,v1=p-b,v2=p-c;float s=sign(e0.x*e2.y-e0.y*e2.x);return -min(min(s*(v0.x*e0.y-v0.y*e0.x)/length(e0),s*(v1.x*e1.y-v1.y*e1.x)/length(e1)),s*(v2.x*e2.y-v2.y*e2.x)/length(e2));}
vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
// a leg: hip, knee and paw; a = swing, k = how far it is folded
float leg(vec2 p,vec2 h,float a,float k,float l,float r){vec2 kn=h+l*vec2(sin(a),-cos(a)),pw=kn+l*.95*vec2(sin(a-k),-cos(a-k));return min(join(cap(p,h,kn,r*1.45,r),cap(p,kn,pw,r,r*.72),.06),cap(p,pw,pw+vec2(.12,.02),r*.95,r*.8));}
void main(){vec2 p=(st-vec2(.5))*vec2(5.4,3.9);
 // the wind of the leap: everything behind the skin streams back and up in tongues
 float n=noise(vec2(p.x*1.7+p.y*.5,p.y*4.6-p.x*1.3)+vec2(now*6.5,-now*1.6)+seed),m=noise(vec2(p.x*4.2+p.y,p.y*9.-p.x*2.5)+vec2(now*10.,-now*3.)+seed);
 vec2 hip=vec2(-.82,.06+.10*sin(run)),sh=vec2(.42,.14-.06*sin(run)),hd=sh+vec2(.66,.42);
 float body=join(cap(p,hip,vec2(-.25,.10+.05*sin(run+1.)),.29,.20),cap(p,vec2(-.25,.12+.05*sin(run+1.)),sh+vec2(.02,.03),.20,.37),.16);body=join(body,cap(p,sh+vec2(.10,.10),hd-vec2(.10,.05),.33,.27),.16);
 vec2 h=turn(p-hd,-.10+pitch)/1.34;float sk=join(length(h*vec2(1.,1.05))-.315,cap(h,vec2(.14,-.01),vec2(.41,-.03),.185,.13),.10);sk=join(sk,cap(h,vec2(-.05,-.20),vec2(-.16,-.26),.17,.13),.10);
 vec2 j=turn(h-vec2(.02,-.16),-jaw*.62);float jw=min(cap(j,vec2(.04,-.05),vec2(.36,-.05),.085,.060),cap(h,vec2(-.04,-.16),vec2(.05,-.20),.13,.09));float ear=min(tri(h,vec2(-.25,.18),vec2(-.07,.26),vec2(-.22,.35)),tri(h,vec2(-.02,.24),vec2(.11,.22),vec2(.04,.33)))-.045;
 float lg=min(leg(p,sh+vec2(.02,-.12),.95+.42*sin(run),.25-.3*sin(run),.44,.115),leg(p,hip+vec2(-.02,-.06),-.95-.35*sin(run),-.55-.25*sin(run),.47,.125)),far=min(leg(p,sh+vec2(.14,-.05),1.28+.34*sin(run+.7),.10,.42,.10),leg(p,hip+vec2(.08,-.02),-.55-.40*sin(run+.7),-.60,.45,.11));
 vec2 t0=hip+vec2(-.24,.10),t1=t0+vec2(-.38,.12+.08*sin(run*1.3)),t2=t1+vec2(-.30,.34);float tail=join(cap(p,t0,t1,.095,.08),cap(p,t1,t2,.08,.11),.08);
 float near=join(join(body,lg,.10),tail,.08),hdS=min(sk,ear)*1.34,hdD=min(hdS,jw*1.34),d=min(min(join(near,hdS,.10),jw*1.34),far);
 float back=smoothstep(.3,-.9,p.x-hd.x+.2),up=smoothstep(-.35,.45,p.y),face=smoothstep(.02,.30,h.x);float lick=(.66*pow(n,1.9)*(.25+.75*max(back,up))+.12*(m-.4))*(1.-.90*face*step(-.9,h.y))*(.18+.82*smoothstep(-.95,-.25,p.y))*(1.-.85*smoothstep(.10,.34,h.y)*smoothstep(-.6,-.2,h.x));vec2 rim2=vec2(2.7,1.95)-abs(p);lick*=smoothstep(.02,.45,min(rim2.x,rim2.y));
 float gp=max(max(h.y+.10,-(j.y+.02)),max(.0-h.x,length(h-vec2(.1,-.15))-.27));d=min(d,gp*1.34);hdD=min(hdD,gp*1.34);float e=-(d-lick);float w=.6*n+.4*m,dead=burn*1.2-.1;if(e<0.||w<dead)discard;float in1=-d;
 vec3 c=mix(red,flame,cut(e,.085));c=mix(c,amber,cut(in1+.12*(n-.5),-.015));c=mix(c,gold,cut(in1+.16*(n-.5),.095));c=mix(c,straw,cut(in1+.2*(m-.5)-.18*(p.y-.05)*(1.-face),.235));
 if(far<near&&far<hdD)c=mix(c,red,.62);
 // stripes: dark wedges that hang from the back and wrap the legs, bent along the body
 float s=p.x*4.6+.9*sin(p.y*3.2+1.)+.35*(n-.5),str=abs(fract(s)-.5),wd=.17*smoothstep(-.42,.25,p.y+.12*sin(floor(s)*2.4)-.08)*step(in1,.30+.1*sin(floor(s)*4.))+.10*step(lg,.0)*step(p.y,-.18);float inB=step(near,.0)*step(.03,hdD);c=mix(c,wine,(1.-cut(str,wd))*inB*cut(in1,.0)*step(.004,wd));
 // the head: ears, brow, cheek stripes, eye, nose, open mouth and fangs
 if(hdD<.02){float ma=max(max(-(h.y-(-.13+.02*sin(h.x*9.))),h.x*-1.+.03),0.);c=mix(c,straw,(1.-cut(length((h-vec2(.36,-.06))*vec2(1.,1.5))-.15,0.)));float gap=max(h.y+.13,-(j.y-.005));gap=max(gap,.05-h.x);if(gap<0.)c=mix(vec3(.30,.01,.02),soot,smoothstep(.1,.4,h.x));
  c=mix(c,wine,1.-cut(tri(h,vec2(-.22,.23),vec2(-.11,.27),vec2(-.21,.35)),0.));
  for(int i=0;i<3;i++){float fi=float(i);vec2 a=vec2(-.30+.03*fi,.02-.11*fi),b=vec2(-.10,.03-.08*fi);c=mix(c,wine,1.-cut(cap(h,a,b,.030,.004),0.));}
  for(int i=0;i<3;i++){float fi=float(i);c=mix(c,wine,1.-cut(cap(h,vec2(-.10+.10*fi,.30-.02*fi),vec2(-.03+.09*fi,.20-.01*fi),.024,.004),0.));}
  float eye=max(length((h-vec2(.135,.080))*vec2(1.,1.35))-.068,(h.y-.098+.42*(h.x-.13)));c=mix(c,soot,1.-cut(eye,.018));c=mix(c,white,1.-cut(eye,-.004));c=mix(c,red,1.-cut(length((h-vec2(.150,.070))*vec2(1.5,1.))-.026,0.));c=mix(c,soot,1.-cut(cap(h,vec2(.03,.165),vec2(.25,.060),.032,.014),0.));
  c=mix(c,soot,1.-cut(length((h-vec2(.505,.015))*vec2(1.,1.2))-.052,0.));c=mix(c,wine,1.-cut(cap(h,vec2(.50,-.03),vec2(.40,-.09),.012,.008),0.));
  c=mix(c,soot,(1.-cut(abs(jw),.010))*step(.06,j.x)*step(j.y,-.0));
  float fg=min(tri(h,vec2(.36,-.12),vec2(.47,-.12),vec2(.425,-.32)),tri(h,vec2(.20,-.12),vec2(.27,-.12),vec2(.24,-.21)));fg=min(fg,min(tri(j,vec2(.28,-.02),vec2(.38,-.02),vec2(.34,.15)),tri(j,vec2(.14,-.01),vec2(.21,-.01),vec2(.175,.08))));c=mix(c,soot,1.-cut(fg,.012));c=mix(c,white,1.-cut(fg,0.));}
 c=mix(c,mix(wine,soot,cut(in1,-.16)),1.-cut(e,.020));c=mix(c,straw,(1.-cut(w,dead+.07))*step(.02,burn));gl_FragColor=vec4(c,1.);}`;
mats.tiger=()=>mat(FLAT_VS,TIGER_FS,{now:0,seed:0,run:0,jaw:0,burn:0,pitch:0});
P.rengoku=(K,me,foe,d)=>{const T=T3(),p0=pal(K,me,foe),em=embers(K,190,3.2),H=foe.h||1.8;if(!p0)return;sheath(K,p0.userData.b,.45,1.3,()=>!!p0.parent);
 K.at(d-.42,()=>{const from=p0.position.clone(),f=dirTo(from,foe.pos),S=stand(K,f,.34),m=mats.tiger(),u=m.uniforms,G=new T.Group(),x=plain(K,new T.PlaneGeometry(5.4,3.9),m,5),cam=X.toCam(),z0=1.18*Math.min(1.6,Math.max(1,H/1.9));G.add(x);G.quaternion.copy(S.q);u.seed.value=rr(0,20);
  const a=from.clone().addScaledVector(f,.9).setY(1.0),b=foe.pos.clone().addScaledVector(f,-.95).addScaledVector(cam,.55);b.y=Math.max(1.15,H*.62);let sp=0;
  // it is born small on the swinging sword, stretches out in one bound and comes down on the enemy with its jaws open
  K.add(G,e=>{const t=e.t,k=c01(t/.42),q=k<1?Math.pow(k,1.25):1,z=z0*(.22+.78*out(c01(t/.24)));G.position.lerpVectors(a,b,q);G.position.y+=Math.sin(k*Math.PI)*.62;if(t>.42)G.position.addScaledVector(f,1.0*out(c01((t-.42)/.34)));G.scale.set(z*S.sg,z,z);
   x.rotation.z=.26-.50*k;u.now.value=t;u.run.value=-1.4+k*4.4;u.jaw.value=.15+1.0*ease(c01((t-.14)/.22))-.75*ease(c01((t-.42)/.07));u.pitch.value=.10-.22*k;u.burn.value=Math.pow(c01((t-.52)/.36),1.1);
   while(sp<t&&t<.7){sp+=.006;const o=V().set(rr(-1.3,.7)*S.sg,rr(-.3,.6),0).multiplyScalar(z).applyQuaternion(S.q).add(G.position);em(o,f.clone().multiplyScalar(-rr(.5,3)).add(K.V(rr(-1,1),rr(.5,3),rr(-1,1))),rr(.012,.036),rr(.35,.85))}
   return t<.90})});
 K.at(d,()=>{const p=K.chest(foe);for(let i=0;i<60;i++)em(p.clone().add(K.V(rr(-.4,.4),rr(-.7,.4),rr(-.4,.4))),K.V(rr(-6,6),rr(1,8),rr(-6,6)),rr(.016,.048),rr(.5,1.1))})};

// ================================================================== Fire Dragon's Roar
const CONE_VS=`
uniform float now,L,wide,run,seed;varying vec2 st;varying vec3 N;${NOISE}
void main(){st=uv;float s=uv.x,a=uv.y*6.2831853,g=.055+wide*pow(s,.82);float q=s*L,b=noise(vec2(q*1.5-now*9.,3.+seed))*.5+noise(vec2(q*1.1-now*8.,cos(a)*1.3+5.+seed))*.7;float r=g*(.80+.42*b)*(1.-.35*smoothstep(run-.16,run+.02,s));
 vec3 p=vec3(q,cos(a)*r,sin(a)*r);p.y+=.10*s*sin(q*1.4-now*7.);N=normalMatrix*vec3(-.25,cos(a),sin(a));vec4 w=modelMatrix*vec4(p,1.);w.y=max(w.y,.05);gl_Position=projectionMatrix*viewMatrix*w;}`;
const CONE_FS=`
uniform float now,L,run,tail,seed,o;varying vec2 st;varying vec3 N;${FIRE}
void main(){float s=st.x,q=s*L,a=st.y,face=abs(normalize(N).z);float a2=abs(a-.5)*2.;
 // everything is drawn out along the breath: gold sheets with torn orange-red smears racing through them
 float n=noise(vec2(q*.95-now*10.5,a2*7.)+seed),m=noise(vec2(q*.55-now*12.,a2*15.+n*1.4)+seed*2.),r=noise(vec2(q*2.6-now*15.,a2*24.)+seed);
 float end=min(run,1.)-s-.20*n-.12*m,st0=s-tail-.10*n;float rag=face-.16-.44*smoothstep(.10,.6,s)*(.6*m+.4*r);
 if(end<0.||st0<0.||rag<0.)discard;
 vec3 c=mix(amber,gold,smoothstep(.28,.62,n+.25*(face-.5)));c=mix(c,straw,smoothstep(.55,.80,.6*n+.4*r+.18*face));
 float sm=.62*m+.38*r-.10*(1.-s);c=mix(c,flame,smoothstep(.47,.55,sm));c=mix(c,vec3(.80,.13,.02),smoothstep(.56,.62,sm)*smoothstep(.08,.3,s));c=mix(c,vec3(.42,.05,.02),smoothstep(.655,.70,sm)*smoothstep(.2,.5,s));
 c=mix(c,white,(1.-smoothstep(.0,.22,s))*.85*smoothstep(.2,.6,face));c=mix(c,flame,1.-smoothstep(.02,.13,rag));c=mix(c,red,1.-smoothstep(.0,.045,rag));c=mix(c,flame,1.-smoothstep(.0,.06,min(end,st0)));
 gl_FragColor=vec4(c,o*smoothstep(0.,.03,rag)*smoothstep(0.,.03,min(end,st0)));}`;
mats.cone=()=>mat(CONE_VS,CONE_FS,{now:0,L:6,wide:1,run:0,tail:-.2,seed:0,o:1},1);
const coneGeo=()=>new (T3().PlaneGeometry)(1,1,64,28);
P.dragon_roar=(K,me,foe,d)=>{const T=T3(),em=embers(K,220,3),H=foe.h||1.8,o0=me.o;
 // the breath drawn in first: embers run from the air into the open mouth
 K.at(d-.25,()=>{const f0=dirTo(me.pos,foe.pos),mouth=()=>K.head(me).addScaledVector(f0,.17).add(K.V(0,-.03,0)),to=K.chest(foe),a=mouth(),D=a.distanceTo(to),L=D+3.0,m=mats.cone(),u=m.uniforms,x=plain(K,coneGeo(),m,5),dir=V(),y=V(),z=V(),M=new T.Matrix4();u.L.value=L;u.wide.value=1.32*Math.min(1.5,Math.max(1,H/1.9));u.seed.value=rr(0,20);const hit=Math.min(.97,D/L+.18);let sp=0;
  K.add(x,e=>{if(me.o!==o0)return false;const t=e.t,p=mouth();dir.copy(to).sub(p).normalize();y.copy(K.V(0,1,0)).addScaledVector(dir,-dir.y).normalize();z.crossVectors(dir,y);x.position.copy(p);x.quaternion.setFromRotationMatrix(M.makeBasis(dir,y,z));
   u.now.value=t;u.run.value=t<.25?hit*Math.pow(t/.25,.85):hit+(1.3-hit)*out(c01((t-.25)/.22));u.tail.value=-.2+1.5*Math.pow(c01((t-.80)/.42),1.25);
   while(sp<t&&t<1.0){sp+=.0055;const k=Math.min(u.run.value,1)*Math.sqrt(Math.random()),w=1.1*Math.pow(k,.8),o=p.clone().addScaledVector(dir,k*L).addScaledVector(y,rr(-.7,1)*w).addScaledVector(z,rr(-1,1)*w);if(k>.12)em(o,dir.clone().multiplyScalar(rr(4,14)).add(K.V(rr(-1.5,1.5),rr(0,3.5),rr(-1.5,1.5))),rr(.014,.042),rr(.35,.9))}
   return t<1.24})});
 K.at(d,()=>X.slabs(K,foe.pos,13,2.3,1.4,1.5,0x5c5058,{full:1}))};
S3.fire={embers,sheath,stand,FIRE};
// compiled while the stage mounts, only for the fighters who own these moves (the roar belongs to nobody, so it is always there)
const warm0=S3.kitWarm;S3.kitWarm=s=>{const L=warm0(s),c=(s&&s.cfg)||{};L.push(mats.cone(),mats.ember());if(/^tanjiro/.test(c.a||'')||/^tanjiro/.test(c.b||''))L.push(mats.bow(),mats.pour(),mats.ring(),mats.tiger(),mats.sheath());return L};
})();
