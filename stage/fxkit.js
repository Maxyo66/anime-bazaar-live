// FXKIT-1223 (the owner 12-23: "i want the pictured anime attack to be animed as such"): anime-style energy, fire, smoke, slash
// and lightning for the battle stage. The old effects were flat-coloured balls, tubes and egg-shaped shells; these draw the
// same shapes the way the shows do: a white-hot heart, a saturated rim, currents running through it, licking edges.
// Two parts:
//  1. S3.kitK(K,s) is called by stage3d's makeK: it replaces K.glow / K.ring / K.flatRing / K.aura with the new look.
//     Same arguments, same return values (.material.opacity, .scale...), so every move that uses them keeps its motion.
//  2. S3.kit.* are building blocks for the attacks themselves (vortex, flame, blast, slash, bolt, spikes, giant fist...).
// Rules kept: nothing strobes (every pattern drifts, brightness never jumps), an aura or a fire is ONE continuous shape with
// licking edges (never stacked flames), no text, all colours come from the move. One shader program per kind, compiled
// while the stage mounts, so a first use never stalls a frame.
(()=>{
const S3=window.STAGE3D;
const c01=k=>Math.max(0,Math.min(1,k)),ss=(a,b,x)=>{const t=c01((x-a)/(b-a));return t*t*(3-2*t)};
const NOISE='float kH(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}'+
 'float kN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(kH(i),kH(i+vec3(1,0,0)),f.x),mix(kH(i+vec3(0,1,0)),kH(i+vec3(1,1,0)),f.x),f.y),mix(mix(kH(i+vec3(0,0,1)),kH(i+vec3(1,0,1)),f.x),mix(kH(i+vec3(0,1,1)),kH(i+vec3(1,1,1)),f.x),f.y),f.z);}'+
 'float kF(vec3 p){return kN(p)*.6+kN(p*2.1+7.)*.28+kN(p*4.3+3.)*.12;}';
let S=null; // the mounted stage
const T0=()=>S.LU.abT;
// ---- energy skin for plain coloured balls and tubes: patched onto MeshBasicMaterial so .color / .opacity keep working ----
// kind 0 = ball (hot heart, bright rim, drifting currents), 1 = tube along z (currents run down its length, soft sides)
function skin(m,kind){const hot={value:1};m.userData.kHot=hot;
 m.onBeforeCompile=sh=>{sh.uniforms.kT=T0();sh.uniforms.kHot=hot;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vKN,vKP,vKW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvKN=normalMatrix*normal;vKP=position;vKW=(modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float kT,kHot;varying vec3 vKN,vKP,vKW;'+NOISE)
   .replace('#include <output_fragment>',(kind?
    // tube: soft sides, streaks racing away from the shooter
    '{float nz=abs(normalize(vKN).z);float an=atan(vKP.y,vKP.x);float fl=kF(vec3(vKW*1.7)-vec3(0.,0.,0.)+vec3(cos(an)*1.5,sin(an)*1.5,vKP.z*6.-kT*7.));float st=smoothstep(.45,.75,fl);'+
    'float lum=dot(outgoingLight,vec3(.3,.59,.11));vec3 hi=mix(outgoingLight,vec3(1.),.62);outgoingLight=mix(outgoingLight*(.86+.2*fl),hi,st*.55*kHot);diffuseColor.a*=smoothstep(0.,.42,nz)*(.8+.3*st);}\n':
    // ball: a rim that glows and, on a solid one, a heart that burns white; thin shells are clear in the middle
    '{float nz=abs(normalize(vKN).z);float f=1.-nz;vec3 q=normalize(vKP+1e-4);float sw=atan(q.z,q.x);float cur=kF(q*2.6+vec3(sin(sw+kT*1.7)*.8,kT*.9,cos(sw+kT*1.7)*.8));'+
    'float lum=dot(outgoingLight,vec3(.3,.59,.11));float solid=smoothstep(.45,.8,diffuseColor.a);float dark=1.-smoothstep(.06,.2,lum);'+
    'vec3 hi=mix(outgoingLight,vec3(1.),.75);vec3 so=mix(outgoingLight*(.82+.3*cur),hi,smoothstep(.35,1.,nz+cur*.35-.2)*.8*kHot*(1.-dark));so=mix(so,mix(outgoingLight,vec3(.75,.6,1.),.55),dark*pow(f,2.5)*.8);'+
    'vec3 sh=mix(outgoingLight,hi,pow(f,3.)*.7*(1.-dark)+smoothstep(.55,.8,cur)*.25);float sa=mix(.42,1.45,pow(f,1.6))*(.72+.55*cur);'+
    'outgoingLight=mix(sh,so,solid);diffuseColor.a*=mix(sa,1.,solid);diffuseColor.a=min(diffuseColor.a,1.);}\n')+'#include <output_fragment>')};
 m.customProgramCacheKey=()=>'abkit'+kind;return m}
// ---- quads with their own shader (auras, fire, vortex, slash...) ----
const VS='varying vec2 vU;varying vec3 vW;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const HEAD='uniform float kT,o,a,b,c,seed;uniform vec3 c0,c1,c2;varying vec2 vU;varying vec3 vW;'+NOISE;
const FRAG={
 // a standing flame-edged energy aura: one teardrop silhouette whose edge breaks into upward licks. c0 body, c1 rim, c2 outline
 // a = spikiness, b = how filled the body is, c = lick speed
 // (the edge is flowing noise that climbs, so it reads as one moving body of energy, never as glass shards)
 aura:'float lk(float y,float sd,float t,float f){float v=y*f-t;float i=floor(v),u=fract(v);float h=.45+.55*kH(vec3(i,sd,seed));return pow(u,1.6)*smoothstep(1.,.86,u)*h;}void main(){float y=vU.y,x=(vU.x-.5)*2.;float t=kT*c,sway=(kN(vec3(y*2.2-t*.9,seed,1.))-.5)*.22*y;float q=x+sway,ax=abs(q),sd=q<0.?1.:2.;'+
  'float yy=y-ax*.55;float w=.50*smoothstep(-.12,.2,y)*pow(max(0.,1.-y*1.02),.62);float l=(lk(yy,sd,t*1.05,3.1)*.30+lk(yy+.37,sd+4.,t*1.6,5.3)*.17)*(.35+y*.9)*a;'+
  'float tp=pow(1.-abs(fract(q*3.1+seed+.3*sin(t*.7))*2.-1.),1.4);float d=(w+l-ax)/.52-smoothstep(.55+.33*tp*a,.72+.33*tp*a,y+(kN(vec3(q*4.,t*1.3,seed))-.5)*.16)*1.3;if(d<0.)discard;'+
  'float fl=kF(vec3(q*4.5,y*2.2-t*1.7,seed+kT*.3));float rim=1.-smoothstep(.02,.34+.22*fl,d);float str=smoothstep(.5,.78,kN(vec3(q*10.,y*1.5-t*2.3,seed+4.)));'+
  'vec3 col=mix(mix(c1,c2,.5*b+.12),c0,smoothstep(.0,.55,d));col=mix(c1,col,smoothstep(0.,.10,d));col=mix(col,c2,str*.55+rim*.3*smoothstep(.05,.16,d));float al=mix(b*(.5+.55*fl),.92,rim)+str*.25*(b+.15);al*=smoothstep(-.01,.10,y)*smoothstep(0.,.05,d);gl_FragColor=vec4(col,min(1.,al)*o);}',
 // a drawn impact star: a few long uneven points round a hollow heart (a = points, b = hollow 0..1)
 star:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x)/6.28318+.5,k=an*a+seed,i=floor(k),f=abs(fract(k)-.5)*2.;float h=kH(vec3(mod(i-floor(seed),a),3.,1.));float R=mix(.30,.62+.38*h,pow(1.-f,2.4));float d=R-r;if(d<0.||r<b*R)discard;float e=1.-smoothstep(0.,.07,d);vec3 col=mix(c2,c1,smoothstep(.45,1.,r/R));col=mix(col,c0,e);gl_FragColor=vec4(col,o);}',
 // fire: one continuous body, dark-red ragged edge -> orange -> yellow -> pale heart (or any three colours)
 fire:'void main(){float y=vU.y,x=(vU.x-.5)*2.;float n=kF(vec3(x*2.1,y*2.3-kT*c*1.6,seed)),n2=kN(vec3(x*5.5,y*4.6-kT*c*2.7,seed+9.));'+
  'float xx=x+(n-.5)*.55*y+(kN(vec3(y*2.,kT*c*.9,seed))-.5)*.35*y;float w=mix(.66,.05,pow(y,.85))*(1.+.35*sin(y*9.-kT*c*5.+seed)*y);float tongues=pow(1.-abs(fract(xx*1.9+seed)*2.-1.),1.5)*.34;'+
  'float h=1.-abs(xx)/max(.05,w+.18*(n2-.3))-smoothstep(.62+tongues,1.0,y+.22*(n-.4))*1.6;if(h<.02)discard;h=h*.8+(n-.45)*.9*(.35+y);h=clamp(h,0.,1.);'+
  'vec3 col=mix(c0,c1,smoothstep(.06,.24,h));col=mix(col,c2,smoothstep(.3,.5,h));col=mix(col,mix(c2,vec3(1.),.7),smoothstep(.62,.8,h)*b);float al=smoothstep(.0,.05,h+.04)*smoothstep(0.,.05,y+.02);gl_FragColor=vec4(col,al*o);}',
 // a spinning disc of energy arms being pulled in (a>0) or thrown out (a<0): c0 dark, c1 body, c2 bright. b = arms
 // a wall of fire of any width: one unbroken sheet with a ragged, climbing top (a = width / height of the sheet)
 firewall:'void main(){float y=vU.y,x=vU.x*a,e=min(vU.x,1.-vU.x);float sd=smoothstep(0.,.22,e);float w=x*3.1+.45*sin(y*4.-kT*c*1.6+seed)*y;float n=kF(vec3(w,y*1.5-kT*c*1.25,seed)),n2=kN(vec3(w*2.7,y*3.4-kT*c*2.7,seed+9.));float top=(.5+.42*kN(vec3(x*1.9,kT*c*.55,seed+4.)))*(.35+.65*sd);float h=(1.-y/top)*.95+(n-.5)*1.05+(n2-.5)*.4-(1.-sd)*.55-smoothstep(.72,1.,y)*.9;if(h<.06)discard;vec3 col=mix(c0,c1,smoothstep(.06,.26,h));col=mix(col,c2,smoothstep(.55,.9,h)*b);gl_FragColor=vec4(col,o*smoothstep(0.,.16,y+(n2-.5)*.12)*smoothstep(.06,.14,h));}',
 vortex:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x);float sp=an*b+log(r+.06)*4.2*a+kT*c*sign(a+.0001);float n=kF(vec3(cos(an)*2.*r,sin(an)*2.*r,kT*.5+seed));'+
  'float arm=.5+.5*sin(sp+n*3.2);arm=smoothstep(.35,.95,arm);float core=1.-smoothstep(.10,.30,r);float fade=1.-smoothstep(.55,1.,r+.18*(n-.5));'+
  'vec3 col=mix(c0,c1,smoothstep(.1,.7,arm+n*.3));col=mix(col,c2,arm*(1.-smoothstep(.1,.75,r)));col=mix(col,c2,core);float al=max(core,(.25+.75*arm)*fade);gl_FragColor=vec4(col,al*o);}',
 // light bursting out of a point: uneven rays round a bright heart. a = ray count, b = heart size, c = turn speed
 rays:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x)/6.28318+.5+kT*c*.03;float k=an*a,i=floor(k),f=abs(fract(k)-.5)*2.;float h=kH(vec3(mod(i,a),seed,3.));'+
  'float len=.35+.65*h;float ray=(1.-smoothstep(0.,.75*(1.-r*.75),f))*(1.-smoothstep(len*.7,len,r));float heart=1.-smoothstep(b*.5,b,r);float al=max(heart,ray*(1.-r*.35));if(al<.01)discard;vec3 col=mix(c0,c1,smoothstep(.0,.55,ray*(1.-r)+heart));col=mix(col,c2,heart);gl_FragColor=vec4(col,al*o);}',
 // a blade's crescent: uv.x runs along the cut, uv.y from the inside to the cutting edge. a = how far the head has swept
 // (0..1.4), b = tail length
 slash:'void main(){float u=vU.x,v=vU.y;float hd=a-u;if(hd<0.)discard;float tail=1.-smoothstep(b*.35,b,hd);float n=kF(vec3(u*7.-kT*1.5,v*2.6,seed));float ed=1.-smoothstep(0.,.18,1.-v);'+
  'float body=smoothstep(.0,.75,v-.35*(n-.4)-(1.-tail)*.55);float al=body*tail*smoothstep(0.,.05,u)*smoothstep(1.,.93,u);if(al<.01)discard;vec3 col=mix(c0,c1,smoothstep(.25,.7,v+n*.25-.12));col=mix(col,c2,ed);gl_FragColor=vec4(col,al*o);}',
 // ink-edged smoke puff / cloud: a lumpy ball shaded in two tones, eaten away as it fades. a = eaten 0..1
 puff:'void main(){vec2 p=(vU-.5)*2.;float d=-1.;float li=0.;for(int i=0;i<6;i++){float f=float(i),an=f*1.047+seed*3.,q=i==0?0.:.36+.12*sin(seed*7.+f*2.),r=i==0?.62:.40+.1*sin(seed*5.+f*3.7);vec2 v=p-vec2(cos(an),sin(an))*q;float e=r-length(v);if(e>d){d=e;li=(v.y*.85-v.x*.3)/r;}}'+
  'float n=kF(vec3(p*1.9,seed+kT*.35));if(d<0.||n<a*.95)discard;li=smoothstep(-.55,.35,li+(n-.5)*.7);vec3 col=mix(c0,c1,li);col=mix(col,c2,smoothstep(.75,1.,li+(n-.5)*.4)*.8);gl_FragColor=vec4(col,smoothstep(0.,.16,d)*o);}',
 // flowing ribbon of fire: uv.x runs head->tail along the path, uv.y across. a..b = the stretch showing (0..1), c = speed
 rfire:'void main(){float u=vU.x,v=(vU.y-.5)*2.;if(u<a||u>b)discard;float L=max(.001,b-a),k=(u-a)/L;float en=smoothstep(0.,.35,k)*(.12+.88*smoothstep(1.,.80,k));float n=kF(vec3(vW*1.5+vec3(0.,-kT*1.9,0.)));float n2=kN(vec3(u*15.-kT*c*2.4,v*1.8,seed));'+
  'float w=en*(.5+.55*n)*(.78+.3*n2);float h=1.-abs(v+(n-.5)*.35)/max(.04,w);if(h<0.)discard;h=clamp(h*.88+(n2-.5)*.34,0.,1.);vec3 col=mix(c0,c1,smoothstep(.08,.26,h));col=mix(col,c2,smoothstep(.34,.55,h));col=mix(col,mix(c2,vec3(1.),.7*smoothstep(.25,.75,dot(c2,vec3(.34)))),smoothstep(.66,.86,h));gl_FragColor=vec4(col,smoothstep(0.,.06,h+.05)*o);}',
 // flowing ribbon of water, drawn like a woodblock wave: dark, mid and pale blue currents with a crest of white foam
 rwater:'void main(){float u=vU.x,v=(vU.y-.5)*2.;if(u<a||u>b)discard;float L=max(.001,b-a),k=(u-a)/L;float en=smoothstep(0.,.3,k)*(.55+.45*smoothstep(1.,.95,k));float n=kN(vec3(u*15.-kT*c*2.4,seed,2.));float cl=pow(abs(sin(u*46.-kT*c*5.+seed)),.6);'+
  'float w=en*(.62+.2*n),up=w*(1.+.26*cl);if(v>up||v<-w)discard;float q=(v+w)/(2.*w);float cur=kN(vec3(u*22.-kT*c*3.4,q*3.2,seed)),fil=smoothstep(.62,.7,kN(vec3(u*30.-kT*c*4.6,q*7.,seed+5.)));vec3 col=mix(c0,c1,smoothstep(.0,.75,q*.75+cur*.4));col=mix(col,mix(c1,c2,.4),fil*.55*smoothstep(.15,.6,q));float foam=smoothstep(.0,.07,v-w*(.80-.22*cl*n-.1*cur));foam=max(foam,smoothstep(.88,.97,k)*step(.42,cur+q*.35));col=mix(col,c2,foam*.95);gl_FragColor=vec4(col,(.80+.2*foam)*o);}',
 // a jet of energy leaving a point and widening: u along, v across; ragged end
 jet:'void main(){float y=vU.y,x=(vU.x-.5)*2.;float n=kF(vec3(x*2.4,y*2.6-kT*c*2.4,seed));float w=mix(.22,.8,pow(y,.7));float h=1.-abs(x+(n-.5)*.3)/w-smoothstep(.55,1.,y+.35*(n-.45))*1.5;if(h<.02)discard;h=clamp(h*.9+(n-.45)*.7,0.,1.);vec3 col=mix(c0,c1,smoothstep(.05,.28,h));col=mix(col,c2,smoothstep(.36,.6,h));col=mix(col,mix(c2,vec3(1.),.8),smoothstep(.7,.9,h));gl_FragColor=vec4(col,smoothstep(0.,.07,h)*o);}',
 // a black hole: dead-black heart, a blazing thin ring, light dragged round it. a = heart size, c = turn speed
 hole:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x);float n=kF(vec3(cos(an)*2.4,sin(an)*2.4,r*5.-kT*.4+seed)),sp=kN(vec3(cos(an+kT*c*.25+r*5.)*3.,sin(an+kT*c*.25+r*5.)*3.,seed));float q=(r-a)/(1.-a);float ring=exp(-pow((r-a-.035)/.03,2.))*(.65+.6*sin(an+1.)*.5+.3*n);float disc=q<0.?0.:pow(1.-q,2.2)*(.25+.9*smoothstep(.35,.8,sp));'+
  'vec3 col=mix(c0,c1,clamp(disc*1.5,0.,1.));col=mix(col,c2,clamp(ring+disc*.5*sp,0.,1.));float al=r<a?1.:clamp(max(ring,disc*1.25),0.,1.);if(r<a)col=mix(vec3(.004,.003,.012),c2,clamp(ring,0.,1.));gl_FragColor=vec4(col,al*o);}',
 // a magic circle: rings, spokes and a star drawn in light (no letters). a = points of the star, b = turn speed
 glyph:'float ln(float d,float w){return 1.-smoothstep(w*.5,w,abs(d));}void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x)+kT*b,A=6.28318/a;float s=max(max(ln(r-.96,.022),ln(r-.84,.014)),max(ln(r-.5,.014),ln(r-.2,.02)));float k=abs(mod(an,A)-A*.5);float pl=cos(k)*r;s=max(s,ln(pl-.5*cos(A*.5)*1.62,.014)*step(r,.84));float k2=abs(mod(an+A*.5-kT*b*2.,A)-A*.5);s=max(s,ln(cos(k2)*r-.5*cos(A*.5),.012)*step(r,.5));'+
  'float t=abs(fract((an-kT*b*1.7)*a*4./6.28318)-.5);s=max(s,step(.32,t)*step(.86,r)*step(r,.935)*.75);s=max(s,ln(sin(k)*r,.012)*step(.5,r)*step(r,.84)*.7);float g=.10*(1.-r)+.05;gl_FragColor=vec4(mix(c0,c2,s),max(s,g)*o);}',
 // a wall of hexagons, brightest at its rim and where it is struck (a = how hard it is being struck 0..1)
 hex:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;vec2 q=p*5.2,s=vec2(1.,1.732),h=s*.5,A=mod(q,s)-h,B=mod(q-h,s)-h,g=dot(A,A)<dot(B,B)?A:B;vec2 id=q-g;g=abs(g);float e=max(dot(g,normalize(s)),g.x);float ln=smoothstep(.40,.48,e);float n=kH(vec3(id,seed));float pu=.5+.5*sin(kT*2.+n*6.28);float rim=smoothstep(.62,1.,r);float hit=a*(1.-smoothstep(0.,.75,length(id)/5.2));float al=clamp(ln*(.45+.5*rim)+pu*.16+rim*.25+hit*.55,0.,1.)*smoothstep(1.,.95,r);gl_FragColor=vec4(mix(c0,c2,clamp(ln*.6+hit,0.,1.)),al*o);}',
 // the smear behind a swung blade: x = how old (0 new .. 1 gone), y = across it (1 = the point's path)
 edge:'void main(){float g=vU.x,v=vU.y;float n=kN(vec3(v*11.,g*2.2+seed,seed));float e=smoothstep(.78,.96,v)*(1.-smoothstep(.985,1.,v)*.4);float body=pow(v,1.6)*(.42+.58*smoothstep(.3,.75,n));float al=pow(1.-g,1.25)*clamp(e+body*.85,0.,1.);gl_FragColor=vec4(mix(mix(c0,c1,v),c2,clamp(e*(1.-g*.7)+(1.-g)*(1.-g)*.35*v,0.,1.)),al*o);}',
 // a column of light: bright core, soft sides, drifting streaks, fading at the top and bottom
 shaft:'void main(){float x=abs(vU.x-.5)*2.,y=vU.y;float n=kF(vec3(vU.x*7.,y*.8-kT*c*.4,seed));float s=pow(max(0.,1.-x),1.3)*(.72+.5*n)*smoothstep(0.,.05,y)*(1.-smoothstep(.72,1.,y));vec3 col=mix(c0,c1,clamp(1.6-x*2.,0.,1.));gl_FragColor=vec4(col,clamp(s,0.,1.)*o);}',
 // a glowing snow crystal: six feathered arms inside two thin hexagons (Akaza's compass)
 flake:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float an=atan(p.y,p.x)+kT*b*.2;float k=mod(an,1.0472)-.5236;vec2 q=vec2(cos(k),abs(sin(k)))*r;float w=.022;float s=1.-smoothstep(w*.5,w*1.4,q.y);for(int i=1;i<4;i++){float x=.22*float(i);vec2 z=q-vec2(x,0.);float d=abs(z.x*.866-z.y*.5),l=z.x*.5+z.y*.866;s=max(s,(1.-smoothstep(w*.4,w*1.3,d))*step(0.,l)*step(l,.26-.045*float(i)));}float hx=q.x;s*=step(r,.93);s=max(s,1.-smoothstep(.006,.022,abs(hx-.30)));s=max(s,1.-smoothstep(.006,.022,abs(hx-.84)));float g=.22*(1.-r);gl_FragColor=vec4(mix(c1,c2,s*.7),max(s,g)*o);}',
 // a glaring eye that opens, with ringed iris: c0 dark, c1 iris, c2 light
 eye:'void main(){vec2 p=(vU-.5)*2.;float open=smoothstep(0.,1.,o);float lid=.56*(1.-p.x*p.x);float d=lid-abs(p.y);if(d<0.)discard;float r=length(p)*2.05;float ir=1.-smoothstep(.93,1.,r);float an=atan(p.y,p.x);float fib=kN(vec3(cos(an)*9.,sin(an)*9.,r*3.));vec3 iris=mix(c0,c1,smoothstep(.2,.8,r)*.6+fib*.5);iris=mix(iris,c0,step(.02,.09-abs(fract(r*3.2)-.5)*.5)*.75);iris=mix(iris,vec3(.01),1.-smoothstep(.20,.27,r));vec3 col=mix(mix(vec3(.96,.93,.94),c1,.12),iris,ir);col=mix(c0*.4,col,smoothstep(.0,.07,d));col+=c2*(1.-smoothstep(.0,.09,length(p-vec2(-.13,.15))))*.9;gl_FragColor=vec4(col,o);}',
 // a targeting reticle: two rings, four ticks closing in
 reticle:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.)discard;float w=.03;float s=1.-smoothstep(w*.4,w,abs(r-.86));float an=atan(p.y,p.x)+kT;s=max(s,(1.-smoothstep(w*.4,w,abs(r-.6)))*step(.35,fract(an*.6366)));s=max(s,(1.-smoothstep(w*.4,w,min(abs(p.x),abs(p.y))))*step(.42,r));gl_FragColor=vec4(mix(c1,c2,s*.4),s*o);}',
 // the inside of a spirit form: slow currents climbing through a body of light
 ghost:'void main(){float n=kF(vec3(vU.x*1.6,vU.y*1.5-kT*c*.8,seed));vec3 col=mix(c0,c1,smoothstep(.25,.7,n));col=mix(col,c2,smoothstep(.62,.8,n)*.6);gl_FragColor=vec4(col,(b+(1.-b)*smoothstep(.3,.7,n))*o);}',
 // a soft pool of coloured light (never a hard edge)
 halo:'void main(){float r=length((vU-.5)*2.);if(r>1.)discard;float k=1.-r;gl_FragColor=vec4(mix(c0,c1,k),pow(k,1.8)*o);}',
 // thin ring that is thickest and brightest at its outer edge and breaks up as it spreads. a = inner radius
 ring:'void main(){vec2 p=(vU-.5)*2.;float r=length(p);if(r>1.||r<a)discard;float an=atan(p.y,p.x);float k=(r-a)/(1.-a);float n=kN(vec3(cos(an)*3.5,sin(an)*3.5,seed))*.6+kN(vec3(cos(an)*9.,sin(an)*9.,seed+2.))*.4;float al=pow(k,2.6)*smoothstep(1.,.955,r)*(.45+.9*n);vec3 col=mix(c0,vec3(1.),pow(k,7.)*.75);gl_FragColor=vec4(col,min(1.,al)*o);}'
};
const DEF={firewall:{a:2.5,b:1,c:1.3},aura:{a:1,b:.3,c:1.5},fire:{a:1,b:1,c:1.3},vortex:{a:1,b:3,c:5},rays:{a:22,b:.28,c:1},slash:{a:0,b:.8,c:1},puff:{a:0,b:1,c:1},ring:{a:.72,b:1,c:1},rfire:{a:0,b:1,c:1.4},rwater:{a:0,b:1,c:1.3},jet:{a:1,b:1,c:1.4},halo:{a:1,b:1,c:1},hole:{a:.42,b:1,c:1},glyph:{a:6,b:.5,c:1},hex:{a:0,b:1,c:1},edge:{a:0,b:1,c:1},shaft:{a:0,b:1,c:1},flake:{a:6,b:1,c:1},eye:{a:0,b:1,c:1},reticle:{a:0,b:1,c:1},star:{a:11,b:0,c:1},ghost:{a:0,b:.6,c:1}};
function mat(kind,cols,p={}){const T=S.T,d=DEF[kind];const C=x=>new T.Color(x==null?0xffffff:x);
 const m=new T.ShaderMaterial({uniforms:{kT:T0(),o:{value:p.o??1},a:{value:p.a??d.a},b:{value:p.b??d.b},c:{value:p.c??d.c},seed:{value:p.seed??Math.random()*10},c0:{value:C(cols[0])},c1:{value:C(cols[1]??cols[0])},c2:{value:C(cols[2])}},vertexShader:VS,fragmentShader:HEAD+FRAG[kind],transparent:true,depthWrite:false,side:T.DoubleSide});
 m.userData.own=true;m.color=m.uniforms.c1.value;Object.defineProperty(m,'opacity',{get(){return m.uniforms.o.value},set(v){if(m.uniforms)m.uniforms.o.value=v},configurable:true});return m}
let GEO={};
const BIT={};
const quad=(bottom)=>{const k=bottom?'qb':'q';if(!GEO[k]){GEO[k]=new S.T.PlaneGeometry(1,1);if(bottom)GEO[k].translate(0,.5,0)}return GEO[k].clone()};
const mesh=(g,m)=>{const o=new S.T.Mesh(g,m);o.castShadow=o.receiveShadow=false;return o};
let cP,cQ,cS;const cInit=()=>{if(!cP){cP=new S.T.Vector3();cQ=new S.T.Quaternion();cS=new S.T.Vector3()}};
const faceCam=o=>{o.quaternion.copy(S.cam.quaternion)}; // flat to the screen
const yawOf=()=>Math.atan2(S.camBase.x,S.camBase.z);    // upright, turned to the camera
const toCam=()=>S.camBase.clone().normalize();
const kit=S3.kit={c01,ss,mat,skin,mesh,quad,faceCam,yaw:yawOf,toCam,
 // a column of light standing in the world, centred like a box of the same size; it turns to the camera by itself
 shaft(w,h,col,o=.8){const m=mesh(quad(false),mat('shaft',[col,new S.T.Color(col).lerp(new S.T.Color(0xffffff),.6).getHex()],{o}));m.geometry.scale(w*2,h,1);m.rotation.y=yawOf();m.renderOrder=3;return m},
 // a bubble of energy on any mesh: clear in the middle, bright at the rim, with slow currents (never a flat coloured ball)
 bubble(col,o=.6){const T=S.T,C=new T.Color(col);const m=new T.ShaderMaterial({uniforms:{kT:T0(),o:{value:o},c0:{value:C},seed:{value:Math.random()*10}},transparent:true,depthWrite:false,vertexShader:'varying vec3 vN,vP;void main(){vN=normalize(normalMatrix*normal);vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:HEAD.replace('varying vec2 vU;varying vec3 vW;','')+'varying vec3 vN,vP;void main(){float f=1.-abs(normalize(vN).z);float n=kF(vP*2.6+vec3(0.,-kT*.7,seed));float a=pow(f,2.2)*1.15+.1+.22*smoothstep(.5,.75,n);gl_FragColor=vec4(mix(c0,vec3(1.),clamp(pow(f,5.)*.85+smoothstep(.66,.8,n)*.3,0.,1.)),clamp(a,0.,1.)*o);}'});
  m.userData.own=true;m.color=C;Object.defineProperty(m,'opacity',{get(){return m.uniforms.o.value},set(v){if(m.uniforms)m.uniforms.o.value=v},configurable:true});return m},
 // screen-flat sprite of one of the shaders, size w x h (centre at its position)
 sprite(kind,w,h,cols,p){const o=mesh(quad(false),mat(kind,cols,p));o.scale.set(w,h||w,1);faceCam(o);o.renderOrder=(p&&p.ro)||3;return o},
 // upright sprite standing on its position (fires, pillars)
 stand(kind,w,h,cols,p){const o=mesh(quad(true),mat(kind,cols,p));o.scale.set(w,h,1);o.rotation.y=yawOf();o.renderOrder=(p&&p.ro)||3;return o},
 set(o,k,v){o.material.uniforms[k].value=v;return o},
 // play a sprite: fn(e,k) each frame with k 0..1 over dur
 play(K,o,dur,fn){K.add(o,e=>{const k=e.t/dur;fn&&fn(e,Math.min(1,k),o);return k<1});return o},
 // camera-side offset, to draw something just in front of (d>0) or behind (d<0) a body without hiding wrong
 off(p,d){return p.clone().addScaledVector(toCam(),d)},
 // ---- fire: a standing flame. cols default to real fire ----
 FIRE:[0xc62a0c,0xff7a14,0xffd23c],
 flame(K,p,w,h,dur,o={}){const f=kit.stand('fire',w,h,o.cols||kit.FIRE,{c:o.speed||1.3,b:o.hot??1});f.position.copy(p);const w0=w,h0=h;
  return kit.play(K,f,dur,(e,k)=>{const g=ss(0,o.in||.18,k)*(1-ss(1-(o.out||.3),1,k)*.85);f.scale.set(w0*(.55+.45*g),h0*g+.01,1);f.material.opacity=(o.o||.97)*(1-ss(.8,1,k));f.rotation.y=yawOf();if(o.at)f.position.copy(o.at(e))})},
 // a whole front of fire, w wide and h high, standing across the field
 firewall(K,p,w,h,dur,o={}){const f=kit.stand('firewall',w,h,o.cols||kit.FIRE,{a:w/h*1.15,c:o.speed||1.3,b:o.hot??1,ro:o.ro});f.position.copy(p);return kit.play(K,f,dur,(e,k)=>{const g=ss(0,o.in||.18,k)*(1-ss(1-(o.out||.3),1,k)*.9);f.scale.set(w*(.7+.3*g),h*g+.01,1);f.material.opacity=(o.o||.97)*(1-ss(.82,1,k));f.rotation.y=yawOf()})},
 // ---- smoke ----
 // ---- a small loose bit of an effect: round when it is small and chunky, a tapered needle when long and thin, else a box ----
 // a round boiling body (sun, magma ball, ki): real sphere, currents crawling over it, bright cracks; op and color work like any material
 magma(cols,o=1){const T=S.T,C=cols.map(c=>new T.Color(c)),m=new T.ShaderMaterial({uniforms:{kT:T0(),o:{value:o},c0:{value:C[0]},c1:{value:C[1]},c2:{value:C[2]},seed:{value:Math.random()*10}},transparent:true,vertexShader:'varying vec3 vN,vP;void main(){vN=normalize(normalMatrix*normal);vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:HEAD.replace('varying vec2 vU;varying vec3 vW;','')+'varying vec3 vN,vP;void main(){float f=abs(normalize(vN).z);float n=kF(vP*2.7+vec3(seed,-kT*.45,kT*.2)),q=kF(vP*6.+vec3(kT*.5,seed,0.));float v=smoothstep(.28,.72,n*.7+q*.3);vec3 c=mix(c0,c1,smoothstep(.1,.55,v));c=mix(c,c2,smoothstep(.6,.95,v)+pow(1.-f,4.)*.5);gl_FragColor=vec4(c,o);}'});m.userData.own=true;m.color=C[1];
  Object.defineProperty(m,'opacity',{get(){return m.uniforms.o.value},set(v){if(m.uniforms)m.uniforms.o.value=v},configurable:true});return m},
 puffAt(w,c,o,x,y,z){const m=kit.cloud(w,c,o);m.position.set(x,y,z);return m},
 get T(){return S.T},
 // a figure of light standing on the field: o.body = outline points [x,y] (metres, feet at 0, +x = the way it faces), o.dark /
 // o.lite = flat shapes on top (eyes, teeth, seams). at(e) = its foot; it grows in, stands dur, thins out. flips to face dir
 spirit(K,at,o,cols,dur){const T=S.T,g=K.group(),sh=P=>{const q=new T.Shape();P.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));return new T.ShapeGeometry(q)},A=typeof at==='function'?at:()=>at,L=[];
  const put=(P,m,z,k=1)=>{const w=mesh(sh(P),m);w.position.z=z;w.scale.set(k,k,1);w.renderOrder=3+Math.round(z*20);w.userData.o=m.opacity;L.push(w);g.add(w);return w};
  const cx=o.body.reduce((a,p)=>a+p[0],0)/o.body.length,cy=o.body.reduce((a,p)=>a+p[1],0)/o.body.length;const rim=put(o.body,mat('ghost',[cols[1],cols[2],0xffffff],{o:.9,b:.85}),-.04,1);rim.scale.set(1.07,1.07,1);rim.position.x=-cx*.07;rim.position.y=-cy*.07;put(o.body,mat('ghost',cols,{o:.95,b:o.fill??.8}),0);
  for(const P of o.parts||[])put(P,mat('ghost',[cols[0],cols[1],cols[1]],{o:.95,b:.95}),.03);for(const P of o.dark||[])put(P,K.BM(o.ink??0x0a0612,.9),.05);for(const P of o.lite||[])put(P,K.BM(o.glow??0xffffff,.98),.08);L.forEach(w=>{w.material.transparent=true;w.material.side=T.DoubleSide;w.material.depthWrite=false});
  const f=o.flip?-1:1;return kit.play(K,g,dur,(e,k)=>{const a=ss(0,.16,k)*(1-ss(.8,1,k)),z=(o.size||1)*(.55+.45*ss(0,.2,k));g.position.copy(A(e));g.rotation.set(0,yawOf(),0);g.scale.set(z*f,z*(1+.012*Math.sin(e.t*7)),z);L.forEach(w=>{w.material.opacity=w.userData.o*a});if(o.fn)o.fn(e,k,g)})},
 // turn a fighter to the viewer from t0 to t1 and back to the fight, so what happens on his face or in his hands is seen
 // (off = a little to one side; the player's own hero stands with his back to the camera otherwise)
 view(K,me,t0,t1,off){const o=off??(me.key==='a'?.3:-.3);K.add(K.group(),e=>{if(me.won||me.flags.gone||me.flags.fin)return false;if(e.t<t0)return true;const b=me.face??me.o.rotation.y,d=((yawOf()+o-b)%6.2832+9.4248)%6.2832-3.1416;me.o.rotation.y=b+d*ss(t0,t0+.24,e.t)*(1-ss(t1-.26,t1,e.t));me.flags.hold=Math.max(me.flags.hold||0,K.now()+.06);return e.t<t1})},
 // a small flat picture painted once (a crest, a page, a screen): w x h metres, drawn on a px-wide canvas by fn(ctx,W,H)
 paint(w,h,px,fn,o={}){const T=S.T,c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);fn(c.getContext('2d'),c.width,c.height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.MeshBasicMaterial({map:t,transparent:true,opacity:1,side:T.DoubleSide,alphaTest:.02});m.userData.own=true;m.addEventListener('dispose',()=>t.dispose());const o2=mesh(new T.PlaneGeometry(w,h),m);if(o.ro)o2.renderOrder=o.ro;return o2},
 // a point on a fighter's face / in head space (metres from the neck joint: x across, y up, z out of the face)
 onHead(K,f,x,y,z){f.o.updateMatrixWorld(true);return f.b.head?f.b.head.localToWorld(K.V(x,y,z)):K.head(f)},
 // a sharp glint of light sitting on a point (an eye, a lens, polished metal)
 glint(K,at,r,dur,cols,o={}){const m=kit.sprite('star',1,1,cols,{a:o.n||4,b:.02,ro:6});m.material.depthTest=o.deep!==true;return kit.play(K,m,dur,(e,k)=>{const s=2*r*ss(0,.18,k)*(1-ss(.7,1,k))*(1+.08*Math.sin(e.t*17));m.scale.set(s+.001,s+.001,1);m.position.copy(kit.off(at(e),.12));faceCam(m);if(o.turn)m.rotateZ(e.t*o.turn)})},
 // light sitting in a fighter's own skin and clothes: every visible part gets a see-through copy that moves with it. fn(e,k) = strength 0..1
 coat(K,f,col,o,dur,fn,puff=1){const o0=f.o,m=K.BM(col,.001);m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-20;const L=[],src=[];o0.traverse(x=>{if(x.isMesh&&!x.isSkinnedMesh&&!x.isInstancedMesh&&x.geometry&&x.material&&!(x.material.transparent&&x.material.opacity<.6))src.push(x)});
  for(const x of src){const c=mesh(x.geometry,m);c.scale.setScalar(puff);c.renderOrder=4;c.userData.coat=1;x.add(c);L.push(c)}const end=()=>{for(const c of L)c.parent&&c.parent.remove(c);m.dispose();return false};
  K.add(K.group(),e=>{const k=e.t/dur;if(k>=1||f.o!==o0)return end();m.opacity=o*(fn?fn(e,k):ss(0,.2,k)*(1-ss(.75,1,k)));return true});return m},
 // child planes that must keep facing the camera whatever their parent does
 facing(m){cInit();m.onBeforeRender=(r,s,cam)=>{m.matrixWorld.decompose(cP,cQ,cS);m.matrixWorld.compose(cP,cam.quaternion,cS)};return m},
 kiBall(r,col,core,deep){const T=S.T,b=mesh(new T.SphereGeometry(r,24,16),kit.magma([deep??col,deep!=null?col:new T.Color(col).lerp(new T.Color(core??0xffffff),.45).getHex(),core??0xffffff])),h=kit.facing(kit.sprite('halo',r*5,r*5,[col,core??0xffffff],{o:.7}));b.renderOrder=4;b.add(h);return b},
 // a soft billow that always faces the camera, driven like a plain mesh (scale, position, material.opacity)
 cloud(w,c,o=.7){cInit();const C=new S.T.Color(c),k=C.clone().multiplyScalar(.6).getHex(),l=C.clone().lerp(new S.T.Color(0xffffff),.4).getHex(),m=mesh(quad(false),mat('puff',[k,c,l],{o,a:.12}));m.geometry=m.geometry.clone();m.geometry.scale(w*1.7,w*1.7,1);m.renderOrder=3;
  m.onBeforeRender=(r,s,cam)=>{m.matrixWorld.decompose(cP,cQ,cS);m.matrixWorld.compose(cP,cam.quaternion,cS)};return m},
 bit(K,w,h,d,c,o=1){const lo=Math.min(w,h,d),hi=Math.max(w,h,d);if(lo>=.2&&hi<lo*1.3&&o<.9)return kit.cloud(hi,c,o);let m;
  if(hi<=.17&&hi<lo*1.5){m=mesh(BIT.dot||(BIT.dot=new S.T.IcosahedronGeometry(.58,1)),K.BM(c,o));m.geometry=BIT.dot.clone().scale(w,h,d)}
  else if(lo<=.1&&hi<=.9&&hi>lo*2.2&&[w,h,d].sort((a,b)=>a-b)[1]<lo*1.3){m=mesh((BIT.pin||(BIT.pin=new S.T.OctahedronGeometry(.62,0))).clone().scale(w*1.25,h*1.25,d*1.25),K.BM(c,o))}
  else{m=K.box(w,h,d,c);m.material=K.BM(c,o);m.castShadow=false}return m},
 // ---- a rounded block: a box with its corners melted off (p 1 = ellipsoid, .4 = nearly a box) ----
 lump(w,h,d,p=.6){const g=new S.T.SphereGeometry(1,20,14),a=g.attributes.position,q=v=>Math.sign(v)*Math.pow(Math.abs(v),p);for(let i=0;i<a.count;i++)a.setXYZ(i,q(a.getX(i))*w/2,q(a.getY(i))*h/2,q(a.getZ(i))*d/2);g.computeVertexNormals();return g},
 smoke(K,p,r,dur,o={}){const c=o.cols||[0x8d8a94,0xd9d6de,0xffffff];const m=kit.sprite('puff',r,r,c,{o:o.o||.92});m.position.copy(p);const v=o.v||K.V((Math.random()-.5)*.5,.5+Math.random()*.4,(Math.random()-.5)*.5);
  return kit.play(K,m,dur,(e,k)=>{m.position.addScaledVector(v,e.dt||.016);const s=r*(.45+.75*Math.pow(k,.45))*2;m.scale.set(s,s,1);kit.set(m,'a',ss(.35,1,k)*.9);faceCam(m)})},
 // a wet puddle: one uneven flat shape that spreads and dries up
 splat(K,p,r,dur,col){const T=S.T,s=new T.Shape(),n=26,q=Array.from({length:n},(_,i)=>.72+.28*Math.sin(i*2.7+p.x*5)*(i%3?.6:1));for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,k=q[i%n];i?s.lineTo(Math.cos(a)*k,Math.sin(a)*k*.8):s.moveTo(Math.cos(a)*k,Math.sin(a)*k*.8)}const m=new T.Mesh(new T.ShapeGeometry(s),K.BM(col,.85));m.material.transparent=true;m.rotation.x=-Math.PI/2;m.position.copy(p).setY(.07);K.add(m,e=>{const k=Math.min(1,e.t/.3),z=r*(1-(1-k)*(1-k));m.scale.set(z+.001,z+.001,1);m.material.opacity=.85*(1-Math.max(0,(e.t/dur-.6)/.4));return e.t<dur});return m},
 smokes(K,p,n,r,spread,dur,o={}){if(typeof p==='function')p=p();for(let i=0;i<n;i++)kit.smoke(K,p.clone().add(K.V((Math.random()-.5)*spread,Math.random()*spread*.5,(Math.random()-.5)*spread)),r*(.6+Math.random()*.7),dur*(.7+Math.random()*.5),o)},
 // ---- burst of light rays, swelling then thinning ----
 rays(K,p,r,dur,cols,o={}){const PF=typeof p==='function'?p:null;if(PF)p=PF();const look=o.look||(o.at||dur>.75?'rays':kit.pickOf(K,['rays','star','ring','sparks'],3));if(look==='star'){const m=kit.sprite('star',r,r,cols,{a:8+Math.round(r*2)});m.position.copy(kit.off(p,-.35));return kit.play(K,m,dur*.8,(e,k)=>{const z=2*r*(.35+.65*(1-Math.pow(1-k,3)));m.scale.set(z,z,1);kit.set(m,'b',ss(.12,.95,k));m.material.opacity=1-ss(.8,1,k);faceCam(m)})}if(look==='ring'){kit.halo(K,p,r*.8,dur*.7,cols[1]??cols[0],{o:.7});return kit.card(K,'ring',kit.off(p,-.3),r*.85,dur,[cols[1]??cols[0]],{p:{a:.75},swell:.5,o:1})}if(look==='sparks'){kit.halo(K,p,r*.7,dur*.6,cols[1]??cols[0],{o:.75});return kit.streaks(K,p,16,r*1.3,dur*1.1,cols[1]??cols[0],{w:.07,len:.45*Math.min(1.6,r)})}const m=kit.sprite('rays',r,r,cols,{a:o.n||24,b:o.heart??.3,c:o.turn||1,o:.9});m.position.copy(kit.off(p,o.front??.5));
  return kit.play(K,m,dur,(e,k)=>{const s=2*r*(.3+.7*Math.pow(k,.35));m.scale.set(s,s,1);m.material.opacity=(o.o||.9)*(1-ss(.35,1,k));kit.set(m,'b',(o.heart??.3)*(1-k));if(o.at)m.position.copy(kit.off(o.at(e),o.front??.5));faceCam(m)})},
 // ---- lightning: jagged forked ribbon from a to b (functions or points), re-drawn a few times a second ----
 bolt(K,a,b,dur,o={}){const T=S.T,A=typeof a==='function'?a:()=>a,B=typeof b==='function'?b:()=>b,w=o.w||.07,col=o.col??0x7fd0ff,core=o.core??0xffffff,forks=o.forks??3,jag=o.jag??.22,seg=o.seg||Math.max(11,Math.min(26,Math.round(A().distanceTo(B())*4.2)));
  const g=K.group(),mk=(c,op,add)=>{const geo=new T.BufferGeometry();const n=(seg+forks*5)*6;geo.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=mesh(geo,new T.MeshBasicMaterial({color:c,transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide}));m.material.userData.own=true;m.frustumCulled=false;m.renderOrder=4;g.add(m);return m};
  const halo=mk(col,.55),cor=mk(core,1);const d=K.V(),n1=K.V(),n2=K.V(),view=toCam();
  const draw=()=>{const pa=A(),pb=B();d.copy(pb).sub(pa);const L=d.length()||1,Q=L<1.6?L:1.6+(L-1.6)*.14;d.divideScalar(L);n1.crossVectors(d,view).normalize();n2.crossVectors(d,n1).normalize();
   const line=(p,q,n,j)=>{const P=[],b1=(Math.random()-.5)*2.4,b2=Math.random()*6.3;for(let i=0;i<=n;i++){const k=i/n,e=Math.sin(k*Math.PI)*j*Q;P.push(p.clone().lerp(q,k).addScaledVector(n1,((Math.random()-.5)*1.5+b1*Math.sin(k*5+b2))*e).addScaledVector(n2,(Math.random()-.5)*e))}return P};
   const main=line(pa,pb,seg,jag*.5),R=[[main,1]];for(let f=0;f<forks;f++){const i=1+Math.floor(Math.random()*(seg-2)),p=main[i];const q=p.clone().addScaledVector(d,L*(.12+Math.random()*.2)).addScaledVector(n1,(Math.random()<.5?-1:1)*Q*(.16+Math.random()*.3));R.push([line(p,q,4,.3),.55])}
   for(const [m,ww] of [[halo,w*2.6],[cor,w]]){const at=m.geometry.attributes.position;let c=0;const s=K.V();for(const [P,kk] of R)for(let i=0;i<P.length-1;i++){const p=P[i],q=P[i+1];s.copy(q).sub(p);const sd=K.V().crossVectors(s,view).normalize();const u=i/(P.length-1),h1=ww*.5*kk*(1-u*.55*(kk<1?1.6:1)),h2=ww*.5*kk*(1-(i+1)/(P.length-1)*.55*(kk<1?1.6:1));
     const a1=p.clone().addScaledVector(sd,h1),a2=p.clone().addScaledVector(sd,-h1),b1=q.clone().addScaledVector(sd,h2),b2=q.clone().addScaledVector(sd,-h2);for(const v of [a1,a2,b1,b1,a2,b2])if(c<at.count)at.setXYZ(c++,v.x,v.y,v.z)}
    m.geometry.setDrawRange(0,c);at.needsUpdate=true}};
  let next=0;draw();K.add(g,e=>{if(e.t>=next){next=e.t+(o.every||.07);draw()}const k=e.t/dur,f=1-ss(.6,1,k);halo.material.opacity=.55*f;cor.material.opacity=f;return k<1});return g},
 // ---- explosion: a boiling ball with a hot heart, a thin shell racing out, a ground ring, smoke rolling off ----
 // r = final radius; cols [dark edge, body, heart]
 // Every attack ends its own way: o.end picks the shape of the ending, otherwise the attack's own name does (K.mv, set in
 // pictured.js), so two attacks with the same colours still land differently. The burst stands BEHIND the body it hits, so
 // the fighter stays readable in front of it.
 ENDFIRE:['ball','jets','pillar','through','wave','bloom'],ENDENERGY:['through','spiral','crackle','shatter','pillar','wave','jets','rings'],
 pickOf(K,L,salt=0){const id=K.mv||'';let h=salt*7+17;for(let i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return L[(h>>>3)%L.length]},
 blast(K,p,r,dur,cols,o={}){cols=cols||kit.FIRE;const c1=new S.T.Color(cols[1]),warm=c1.r>c1.b*1.6&&c1.r>.45,mv=K.mv&&S3.ENDINGS&&S3.ENDINGS[K.mv];const small=r<.8,kind0=o.end||(small?'ball':mv||kit.pickOf(K,warm?kit.ENDFIRE:kit.ENDENERGY)),kind=p.y>2.4&&(kind0==='pillar'||kind0==='wave')?'ball':kind0; // up on a giant's chest: a burst there, not a fire at its feet
 
  const foot=K.V(p.x,.14,p.z),back=kit.off(p,-Math.min(1,r*.55));back.y=Math.max(back.y,.5);const dir=K.dirv?K.dirv.clone():K.V(1,0,0),side=K.V(dir.z,0,-dir.x),rnd=(a,b)=>a+(b-a)*Math.random();let out=null;
  const flash=(q=1)=>{const f=kit.sprite('halo',1,1,[cols[1],cols[2]??0xffffff],{o:0,ro:2});f.position.copy(back);kit.play(K,f,dur*.6,(e,k)=>{const z=r*3.4*q*(.6+.4*k);f.scale.set(z,z,1);faceCam(f);f.material.opacity=.6*(1-k)});return f};
  if(kind==='ball'){const ball=out=mesh(new S.T.IcosahedronGeometry(1,5),boil(cols,o));ball.position.copy(back);ball.renderOrder=3;K.add(ball,e=>{const k=e.t/dur;ball.scale.setScalar(Math.max(.01,r*(.15+.85*(1-Math.pow(1-Math.min(1,k*1.15),3)))));kit.set(ball,'a',ss(.3,1,k));return k<1})}
  else if(kind==='jets'){out=flash();const n=6+Math.floor(rnd(0,3)),a0=rnd(0,6);for(let i=0;i<n;i++){const a=a0+i/n*6.283,l=r*rnd(1.05,1.6),v=side.clone().multiplyScalar(Math.cos(a)).addScaledVector(dir,Math.sin(a)*.5),h=.5+.7*Math.abs(Math.sin(a*1.5));kit.sweep(K,[p.clone().addScaledVector(v,.15),p.clone().addScaledVector(v,l*.55).add(K.V(0,l*h*.5,0)),p.clone().addScaledVector(v,l).add(K.V(0,l*h*.55,0))],r*rnd(.2,.3),'rfire',cols,dur*.3,dur*.95)}}
  else if(kind==='pillar'){const m=out=kit.stand(warm?'fire':'jet',1,1,cols,{c:2.2});m.position.copy(kit.off(foot,-.5)).setY(.02);kit.play(K,m,dur*1.05,(e,k)=>{const g=1-Math.pow(1-c01(k*2.6),3);m.scale.set(r*1.5*(1-.45*ss(.55,1,k)),r*2.5*g+.01,1);m.material.opacity=1-ss(.75,1,k);m.rotation.y=yawOf()});kit.card(K,'ring',foot,r*1.2,dur*.7,[cols[1]],{flat:1,p:{a:.6},swell:.5})}
  else if(kind==='through'){out=flash(.8);for(let i=0;i<7;i++){const q=(i-3)*.22,e=p.clone().addScaledVector(dir,r*rnd(1.5,2.1)).addScaledVector(side,q*r*.9).add(K.V(0,rnd(-.2,.55)*r*.5,0));kit.sweep(K,[p.clone().addScaledVector(side,q*.3),p.clone().lerp(e,.5).add(K.V(0,.12*r,0)),e],r*(i===3?.2:.09),'rfire',cols,dur*.22,dur*.9)}kit.streaks(K,p,14,r*2,dur*.6,cols[1],{dir,cone:.8,w:.06,len:.8})}
  else if(kind==='wave'&&!warm){out=flash(1);for(let i=0;i<3;i++)K.at(i*dur*.1,()=>kit.card(K,'ring',foot.clone(),r*(1+i*.35),dur*.75,[cols[i%2?2:1]??0xffffff],{flat:1,p:{a:.7},swell:.8}));kit.streaks(K,()=>foot,26,r*1.9,dur*.8,cols[1],{up:1,dir:K.V(0,1,0),cone:.7,w:.09,len:.6})}
  else if(kind==='wave'){out=flash(.8);const n=13,L=[];for(let i=0;i<n;i++){const a=i/n*6.283,m=kit.stand(warm?'fire':'jet',1,1,cols,{c:1.6,seed:i});m.userData.v=K.V(Math.cos(a),0,Math.sin(a));L.push(m);kit.play(K,m,dur,(e,k)=>{const q=1-Math.pow(1-k,2);m.position.copy(foot).addScaledVector(m.userData.v,.35+r*1.15*q);const z=(1-ss(.5,1,k)*.8);m.scale.set(r*1.35*(.6+.6*q),r*.85*ss(0,.18,k)*z+.01,1);m.rotation.y=yawOf();m.material.opacity=1-ss(.5,.9,k)})}}
  else if(kind==='bloom'){out=flash();for(let i=0;i<7;i++)K.at(i*dur*.045,()=>{const a=i*2.4,q=i?r*rnd(.35,.7):0,b=mesh(new S.T.IcosahedronGeometry(1,3),boil(cols,o)),v=side.clone().multiplyScalar(Math.cos(a)*q).add(K.V(0,Math.sin(a)*q*.75+.2*r,0)),z=r*(i?rnd(.26,.42):.5);b.renderOrder=3;K.add(b,e=>{const k=e.t/(dur*.75);b.position.copy(back).addScaledVector(v,.5+.7*Math.min(1,k)).add(K.V(0,k*.35,0));b.position.y=Math.max(b.position.y,.3);b.scale.setScalar(Math.max(.01,z*(.3+.7*Math.pow(Math.min(1,k*1.5),.5))));kit.set(b,'a',ss(.35,1,k));return k<1})})}
  else if(kind==='spiral'){const m=out=kit.sprite('vortex',1,1,cols,{a:-1,b:4,c:7});m.position.copy(back);kit.play(K,m,dur,(e,k)=>{const z=r*2.5*(.2+.8*(1-Math.pow(1-k,3)));m.scale.set(z,z,1);faceCam(m);m.material.opacity=.95*(1-ss(.5,1,k))})}
  else if(kind==='crackle'){out=flash(.9);for(let i=0;i<7;i++)K.at(i*dur*.06,()=>{const a=rnd(0,6.283),l=r*rnd(.8,1.35),e=p.clone().addScaledVector(side,Math.cos(a)*l).add(K.V(0,Math.sin(a)*l*.8+.2,0)).addScaledVector(dir,rnd(-.5,.5));e.y=Math.max(.05,e.y);kit.bolt(K,p,e,dur*.45,{col:cols[1],core:cols[2]??0xffffff,w:.07,forks:2,every:.09})})}
  else if(kind==='shatter'){out=flash(.8);for(let i=0;i<16;i++){const m=mesh(new S.T.OctahedronGeometry(1,0),K.BM(i%3?cols[1]:(cols[2]??0xffffff),.95)),u=rnd(-.4,1),a=rnd(0,6.283),q=Math.sqrt(1-u*u),v=K.V(q*Math.cos(a),u,q*Math.sin(a)),z=r*rnd(.08,.2);m.material.transparent=true;m.renderOrder=3;K.add(m,e=>{const k=e.t/dur,g=1-Math.pow(1-Math.min(1,k),2.4);m.position.copy(p).addScaledVector(v,.2+r*1.3*g).add(K.V(0,-1.1*k*k*r,0));m.rotation.set(e.t*6+i,e.t*4,i);m.scale.set(z*.55,z*1.7*(1-ss(.6,1,k)),z*.55);return k<1&&m.position.y>0})}}
  else if(kind==='rings'){out=flash(.7);for(let i=0;i<3;i++)K.at(i*dur*.13,()=>kit.card(K,'ring',back,r*(.75+i*.35),dur*.6,[cols[1]],{p:{a:.7},swell:.7,look:p.clone().addScaledVector(dir,5)}))}
  if(o.ground!==false&&(kind==='ball'||kind==='bloom'))K.flatRing(K.V(p.x,.17,p.z),cols[1],r*2,dur*.8,.8);
  if(o.smoke!==false&&(kind==='ball'||kind==='bloom'||kind==='pillar'))K.at(dur*.55,()=>kit.smokes(K,back.clone(),Math.min(6,o.nsmoke||4),r*.26,r*1.2,.75,{cols:o.smoke||[0x4a4450,0x8c8590,0xc8c2cc]}));return out},
 // ---- a cut: crescent of r radius sweeping an arc in the plane given by quaternion/normal. dir +1/-1 = sweep direction ----
 slash(K,p,r,dur,cols,o={}){const T=S.T,arc=o.arc||2.6,w=o.fat?(o.w||.34):Math.min(.3,o.w||.3),N=40,pos=[],uv=[],ix=[];for(let i=0;i<=N;i++){const u=i/N,an=-arc/2+arc*u,th=w*Math.sin(Math.PI*(.06+.9*u));pos.push(Math.cos(an)*(1-th),Math.sin(an)*(1-th),0,Math.cos(an),Math.sin(an),0);uv.push(u,0,u,1);if(i<N){const q=i*2;ix.push(q,q+1,q+2,q+2,q+1,q+3)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const m=mesh(g,mat('slash',cols,{a:0,b:o.tail||1.5})),h=K.group();m.renderOrder=4;h.add(m);h.position.copy(p);m.scale.set(r,r*(o.flat||1)*(o.dir===-1?-1:1),1);m.rotation.z=o.roll||0;if(o.quat)h.quaternion.copy(o.quat);else if(o.look)h.lookAt(p.clone().add(o.look));else faceCam(h);
  const off=o.off??.62;m.position.set(-Math.cos(m.rotation.z)*r*off,-Math.sin(m.rotation.z)*r*off,0);K.add(h,e=>{const k=e.t/dur;kit.set(m,'a',c01(k/.28)+c01((k-.3)/.7)*(o.tail||1.5)*.95);if(o.move)h.position.addScaledVector(o.move,e.dt||.016);if(o.grow)m.scale.multiplyScalar(1+o.grow*(e.dt||.016));m.material.opacity=1-ss(.7,1,k);return k<1});return h},
 // ---- flat strip along a path, always turned to the camera. pts = points (Vector3), r = half width; kind rfire | rwater ----
 strip(K,pts,r,kind,cols,o={}){if(pts.length>3&&pts.length<9)for(let q=0;q<2;q++){const L=[pts[0]];for(let i=0;i<pts.length-1;i++){if(i)L.push(pts[i].clone().lerp(pts[i+1],.25));if(i<pts.length-2)L.push(pts[i].clone().lerp(pts[i+1],.75))}L.push(pts[pts.length-1]);pts=L}const T=S.T,N=o.seg||64,cv=pts.length>2?new T.CatmullRomCurve3(pts):new T.LineCurve3(pts[0],pts[1]),view=toCam(),pos=new Float32Array((N+1)*6),uv=new Float32Array((N+1)*4),ix=[];let sd=null;
  const g=new T.BufferGeometry(),at=new T.BufferAttribute(pos,3);const lay=c=>{sd=null;const P=c.getPoints(N);for(let i=0;i<=N;i++){const p=P[i],t=P[Math.min(N,i+1)].clone().sub(P[Math.max(0,i-1)]);const t0=t.clone();let q=t.cross(view);const l=q.length();const tl=t0.length()||1;if(l<1e-5)q=sd?sd.clone():K.V(0,1,0);else q.divideScalar(l);const wt=Math.min(1,l/tl*1.6);
    if(!sd&&(o.up!==false?q.y<-.2:false))q.negate();if(sd&&q.dot(sd)<0)q.negate();if(sd)q.multiplyScalar(wt*.5).addScaledVector(sd,.6).normalize();sd=q;pos.set([p.x-q.x*r,p.y-q.y*r,p.z-q.z*r,p.x+q.x*r,p.y+q.y*r,p.z+q.z*r],i*6)}at.needsUpdate=true};
  lay(cv);for(let i=0;i<=N;i++){const u=i/N;uv.set([u,0,u,1],i*4);if(i<N){const q=i*2;ix.push(q,q+2,q+1,q+2,q+3,q+1)}}g.setAttribute('position',at);g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
  const m=mesh(g,mat(kind,cols,{a:0,b:1,c:o.speed||1.4}));if(o.o!=null)m.material.opacity=o.o;m.frustumCulled=false;m.renderOrder=4;m.curve=cv;m.relay=ps=>{const c=new T.CatmullRomCurve3(ps);m.curve=c;lay(c)};m.span=(a,b)=>{m.material.uniforms.a.value=a;m.material.uniforms.b.value=b};return m},
 NOISE,WATER:[0x123f8e,0x2f86dc,0xf4fbff],
 // a strip that shoots along its path in dur and runs out at its tail by life
 sweep(K,pts,r,kind,cols,dur,life,o={}){const m=kit.strip(K,pts,r,kind,cols||(kind==='rwater'?kit.WATER:kit.FIRE),o);m.span(0,0);K.add(m,e=>{const h=c01(e.t/dur),t=c01((e.t-(life-dur))/dur);m.span(t,Math.max(t,h));if(o.fn)o.fn(e,h,m);return e.t<life});return m},
 // ---- still lightning (for callers that animate it themselves): same look as bolt, drawn once ----
 zig(K,a,b,col=0xfff3a0,segs=7,w=.06,core,jag=.2){const T=S.T;if(core==null){const c=new T.Color(col);core=c.r*.3+c.g*.59+c.b*.11<.12?col:0xffffff}const view=toCam(),d=b.clone().sub(a),L=d.length()||1;d.divideScalar(L);const n1=K.V().crossVectors(d,view);if(n1.lengthSq()<1e-6)n1.set(1,0,0);n1.normalize();const n2=K.V().crossVectors(d,n1);segs=Math.max(4,Math.round(segs*1.3));
  const P=[];for(let i=0;i<=segs;i++){const k=i/segs,e=i&&i<segs?Math.min(L,2.4)*jag*(.35+.65*Math.sin(k*Math.PI)):0;P.push(a.clone().lerp(b,k).addScaledVector(n1,(Math.random()-.5)*e*2).addScaledVector(n2,(Math.random()-.5)*e))}
  const g=K.group(),lay=(ww,c,op)=>{const v=[];for(let i=0;i<segs;i++){const p=P[i],q=P[i+1],s=K.V().crossVectors(q.clone().sub(p),view).normalize(),h1=ww*(1-i/segs*.6),h2=ww*(1-(i+1)/segs*.6);const A=p.clone().addScaledVector(s,h1),B=p.clone().addScaledVector(s,-h1),C=q.clone().addScaledVector(s,h2),D=q.clone().addScaledVector(s,-h2);for(const x of [A,B,C,C,B,D])v.push(x.x,x.y,x.z)}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=mesh(geo,K.BM(c,op));m.material.transparent=true;m.material.depthWrite=false;m.material.side=T.DoubleSide;m.renderOrder=4;g.add(m)};lay(w*1.5,col,.6);lay(w*.62,core,1);return g},
 // skin for the lathe-shaped flame tongues: toon fire in three tones that climbs and breaks up at the tip (col = one hue)
 tongueMat(col){const T=S.T,C=new T.Color(col||0xff7a14);const m=new T.ShaderMaterial({uniforms:{kT:T0(),o:{value:.96},seed:{value:Math.random()*10},c0:{value:col?C.clone().multiplyScalar(.62):new T.Color(0xc62a0c)},c1:{value:col?C.clone():new T.Color(0xff7a14)},c2:{value:col?C.clone().lerp(new T.Color(0xffffff),.6):new T.Color(0xffd84a)}},transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:'varying vec3 vN,vP;void main(){vN=normalMatrix*normal;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float kT,o,seed;uniform vec3 c0,c1,c2;varying vec3 vN,vP;'+NOISE+'void main(){float nz=abs(normalize(vN).z),y=clamp(vP.y,0.,1.);float n=kF(vec3(vP.x*9.,vP.y*3.2-kT*2.6,vP.z*9.+seed));float h=nz*(1.05-y*.75)+(n-.5)*.75;if(h<.13+y*.16)discard;vec3 col=mix(c0,c1,smoothstep(.2,.42,h));col=mix(col,c2,smoothstep(.52,.74,h));col=mix(col,mix(c2,vec3(1.),.7),smoothstep(.84,1.,h));gl_FragColor=vec4(col,o);}'});
  m.userData.own=true;Object.defineProperty(m,'opacity',{get(){return m.uniforms.o.value},set(v){if(m.uniforms)m.uniforms.o.value=v},configurable:true});m.color=m.uniforms.c1.value;return m},
 // ---- a real clenched fist, knuckles first along +z, about 1 unit wide ----
 fist(K,skin,skin2,crease){const F=S.kFists||(S.kFists={}),key=skin+'_'+skin2;if(!F[key]){const f=S3.finKit.bigFist(K,skin,skin2??skin,crease);f.rotation.x=-Math.PI/2;const w=K.group();w.add(f);F[key]=S3.finKit.bakedMesh(K,w)}const m=new S.T.Mesh(F[key].geometry.clone(),F[key].material);m.castShadow=true;const g=K.group();g.add(m);return g},
 // soft pool of light on the ground or in the air
 halo(K,p,r,dur,col,o={}){if(typeof p==="function"){if(!o.at)o={...o,at:p};p=p()}const m=kit.sprite('halo',r*2,r*2,[col,o.core??col],{o:0,ro:2});if(o.flat){m.quaternion.identity();m.rotation.set(-Math.PI/2,0,0)}m.position.copy(p);return kit.play(K,m,dur,(e,k)=>{m.material.opacity=(o.o||.6)*ss(0,.2,k)*(1-ss(.6,1,k));if(o.at)m.position.copy(o.at(e))})},
 // ---- a growing/shrinking energy ball held or flying: hot heart, currents, light rays, soft halo. at(e) = centre, r(e) = radius ----
 orb(K,at,r,dur,col,core=0xffffff,o={}){const R=typeof r==='function'?r:()=>r,g=K.group(),b=K.glow(1,col,1),c=K.glow(.62,core,1),sh=K.glow(1.12,col,.3);g.add(b,c,sh);const hl=kit.sprite('halo',1,1,[col,col],{o:o.halo??.55,ro:2});g.add(hl);const ry=o.rays===false?null:kit.sprite('rays',1,1,[col,col,core],{a:o.n||20,b:.1,c:3,o:.6});if(ry)g.add(ry);
  K.add(g,e=>{if(e.t>=dur)return false;const p=at(e);if(!p)return false;const s=Math.max(.001,R(e));g.position.copy(p);const q=s*(1+.03*Math.sin(e.t*26));b.scale.setScalar(q);c.scale.setScalar(q);sh.scale.setScalar(q);hl.scale.set(s*5.2,s*5.2,1);faceCam(hl);hl.position.copy(toCam()).multiplyScalar(-s*.6);if(ry){ry.scale.set(s*4.6,s*4.6,1);faceCam(ry);ry.position.copy(hl.position)}return true});return g},
 // ---- a spinning vortex sprite, flat to the screen (or lying down with flat) ----
 swirl(K,at,r,dur,cols,o={}){const R=typeof r==='function'?r:()=>r,A=typeof at==='function'?at:()=>at,m=kit.sprite('vortex',1,1,cols,{a:o.pull??1,b:o.arms||3,c:o.speed||5});if(o.flat){m.quaternion.identity();m.rotation.set(-Math.PI/2,0,0)}
  return kit.play(K,m,dur,(e,k)=>{const s=2*R(e,k);m.scale.set(s,s,1);m.position.copy(A(e));m.material.opacity=(o.o||.95)*ss(0,.12,k)*(1-ss(.85,1,k));if(!o.flat)faceCam(m)})},
 // ---- a sprite of any kind held at a place: grows in, holds, fades. o.flat = lying on the ground, o.look = facing a point ----
 card(K,kind,at,r,dur,cols,o={}){const A=typeof at==='function'?at:()=>at,m=kit.sprite(kind,1,1,cols,o.p||{});if(o.ro!=null)m.renderOrder=o.ro;return kit.play(K,m,dur,(e,k)=>{const g=ss(0,o.in||.18,k),s=2*r*(o.pop===false?1:.25+.75*g)*(1+(o.swell||0)*k);m.scale.set(s,s,1);m.position.copy(A(e));if(o.flat){m.quaternion.identity();m.rotation.set(-Math.PI/2,0,0)}else if(o.look)m.lookAt(typeof o.look==='function'?o.look():o.look);else faceCam(m);m.material.opacity=(o.o??.95)*g*(1-ss(1-(o.out||.22),1,k));if(o.fn)o.fn(e,k,m)})},
 // ---- the smear behind a blade: pq(e) gives [tip point, inner point] each frame for dur seconds, each part fades after life ----
 blade(K,pq,dur,life,cols,o={}){const T=S.T,N=56,geo=new T.BufferGeometry(),P=new Float32Array(N*6),U=new Float32Array(N*4),I=[];for(let i=0;i<N-1;i++)I.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);
  geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('uv',new T.BufferAttribute(U,2));geo.setIndex(I);const m=mesh(geo,mat('edge',cols));m.material.side=T.DoubleSide;m.frustumCulled=false;m.renderOrder=5;const H=[];
  return K.add(m,e=>{if(e.t<=dur){const r=pq(e);if(r){const l=H[H.length-1];if(!l||l[0].distanceTo(r[0])>.02)H.push([r[0].clone(),r[1].clone(),e.t])}}while(H.length>1&&e.t-H[0][2]>life*1.05)H.shift();if(e.t>dur+life)return false;const n=H.length;geo.setDrawRange(0,n>1?(N-1)*6:0);if(n<2)return true;
   for(let i=0;i<N;i++){const f=i/(N-1)*(n-1),j=Math.min(n-2,Math.floor(f)),u=f-j,a=H[Math.max(0,j-1)],b=H[j],c=H[j+1],d=H[Math.min(n-1,j+2)];for(let s=0;s<2;s++)for(let q=0;q<3;q++){const k=q?q===1?'y':'z':'x',A=a[s][k],B=b[s][k],C=c[s][k],D=d[s][k];P[i*6+s*3+q]=.5*(2*B+(C-A)*u+(2*A-5*B+4*C-D)*u*u+(3*B-A-3*C+D)*u*u*u)}const g=c01((e.t-(b[2]+(c[2]-b[2])*u))/life);U[i*4]=g;U[i*4+1]=1;U[i*4+2]=g;U[i*4+3]=0}
   geo.attributes.position.needsUpdate=true;geo.attributes.uv.needsUpdate=true;return true})&&m},
 // ---- a stream from a to b (functions): layered currents, a round head, muzzle flare. grows in g, holds, thins out ----
 beam(K,a,b,r,dur,col,core=0xffffff,o={}){const A=typeof a==='function'?a:()=>a,B=typeof b==='function'?b:()=>b,g=K.group(),L=[[1.5,col,.35],[1,col,.85],[.55,core,1]].map(([k,c,op])=>{const m=K.tubeGlow(1,c,op);m.userData.k=k;g.add(m);return m});const hd=K.glow(.72,core,.95),hs=K.glow(1.02,col,.6),mz=K.glow(.92,col,.8);hd.geometry.scale(1,1,1.6);hs.geometry.scale(1,1,1.6);g.add(hd,hs,mz);const gr=o.grow||.18;
  K.add(g,e=>{const p=A(e),q=B(e),k=c01(e.t/gr),f=e.t>dur-.22?Math.max(.01,(dur-e.t)/.22):1,D=p.distanceTo(q)*k,w=r*f*(1+.07*Math.sin(e.t*34));g.position.copy(p);g.lookAt(q);for(const m of L)m.scale.set(w*m.userData.k,w*m.userData.k,Math.max(.01,D));for(const m of [hd,hs]){m.position.set(0,0,D);m.scale.setScalar(w*1.25)}mz.scale.setScalar(w*1.15);return e.t<dur});return g},
 // ---- converging / diverging streaks (charging up, suction, burst) ----
 // streaks: thin needles of light. o.dir = the way they lean, o.cone = how much they scatter round it (0 = straight, .5 = loose;
 // above .5 it reads the other way round: .75 = mostly straight)
 streaks(K,at,n,r,dur,col,o={}){const A=typeof at==='function'?at:()=>at,T=S.T;const im=new T.InstancedMesh(new T.OctahedronGeometry(.62,0),new T.MeshBasicMaterial({color:col,transparent:true,opacity:o.o||.9,depthWrite:false}),n);im.material.userData.own=true;im.frustumCulled=false;im.castShadow=false;im.renderOrder=3;
  im.visible=false;let cone=o.cone??.6;if(cone<.5)cone=1-cone;
  const L=[];for(let i=0;i<n;i++){const u=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-u*u);const d=o.flat?K.V(Math.cos(a),(Math.random()-.5)*.3,Math.sin(a)):K.V(s*Math.cos(a),o.up?Math.abs(u):u,s*Math.sin(a));if(o.dir)d.lerp(o.dir,cone);d.normalize();L.push({d,o:Math.random(),r:.6+Math.random()*.6})}
  const M=new T.Matrix4(),Q=new T.Quaternion(),Z=K.V(0,0,1),sc=K.V(),P=K.V(),w=o.w||.035,len=o.len||.35;
  K.add(im,e=>{im.visible=true;const c=A(),t=e.t,cyc=o.cycle||0;L.forEach((s,i)=>{let k=cyc?((t/cyc+s.o)%1):c01((t-s.o*dur*.35)/(dur*.65));const q=o.inward?1-k:k;const rr=r*s.r*(o.inward?q:(1-Math.pow(1-q,2)));P.copy(c).addScaledVector(s.d,rr+(o.r0||0));Q.setFromUnitVectors(Z,s.d);const f=Math.sin(Math.PI*c01(k));sc.set(w*f+.001,w*f+.001,len*s.r*f+.001);M.compose(P,Q,sc);im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true;im.material.opacity=(o.o||.9)*(1-ss(.8,1,t/dur));return t<dur});return im},
 // ---- ground damage round a point, sinking back at the end ----
 // heavy ground hits only (S3.HEAVY or o.full) throw up the whole ring; the rest leave a mark that fits a lighter blow, a
 // different one for each attack: a split running on past the target, loose chips, a dished crater, plates tipped up behind
 slabs(K,p,n,r,h,dur,col=0x7a6f66,o={}){const kind=o.kind||(o.full||(S3.HEAVY&&S3.HEAVY.has(K.mv))?'full':kit.pickOf(K,n<10?['chips','chips','split','none']:['split','bowl','plates','chips'],5));if(kind==='none')return;
  const dk=((col&0xfefefe)>>1),rnd=(a,b)=>a+(b-a)*Math.random(),dir=K.dirv?K.dirv.clone():K.V(1,0,0),side=K.V(dir.z,0,-dir.x);
  if(kind==='chips'){for(let i=0;i<Math.min(9,n);i++){const a=rnd(0,6.283),z=rnd(.07,.16)*Math.min(1.5,r),v=K.V(Math.cos(a)*r*rnd(.5,1.1),rnd(2,3.6),Math.sin(a)*r*rnd(.5,1.1)),m=K.box(z,z*.8,z*1.2,i%2?col:dk);K.add(m,e=>{const t=e.t,y=.1+v.y*t-4.8*t*t;m.position.set(p.x+v.x*t*1.3,Math.max(.06,y),p.z+v.z*t*1.3);if(y>.06)m.rotation.set(t*7,t*5+i,0);m.scale.setScalar(1-ss(.8,1,t/dur));return t<dur})}return}
  if(kind==='split'){for(let i=0;i<9;i++){const q=.25+i*.3*Math.min(1.4,r*.6),s=i%2?1:-1,w=.26*(1-i/12),m=K.box(.34,h*.55*(1-i/14),.2,i%3?col:dk),b=p.clone().addScaledVector(dir,q).addScaledVector(side,s*w);m.rotation.set(dir.z*.2+side.z*s*.75,Math.atan2(dir.x,dir.z)+rnd(-.2,.2),-side.x*s*.75);K.add(m,e=>{const k=(e.t-i*.02)/dur,g=ss(0,.1,k)*(1-ss(.72,1,k));m.position.set(b.x,-h*.35+h*.42*g,b.z);return k<1})}
   const tr=K.box(.22,.02,r*1.9,0x120e16);tr.castShadow=false;tr.position.copy(p).addScaledVector(dir,r*.95).setY(.045);tr.rotation.y=Math.atan2(dir.x,dir.z);K.add(tr,e=>{const k=e.t/dur;tr.scale.set(1-ss(.75,1,k),1,ss(0,.12,k)+.01);return k<1});return}
  if(kind==='plates'){for(let i=0;i<3;i++){const a=(i-1)*.8,v=dir.clone().multiplyScalar(Math.cos(a)).addScaledVector(side,Math.sin(a)),m=K.box(r*.62,h*(1.25-.3*Math.abs(i-1)),.16,i===1?col:dk),q=p.clone().addScaledVector(v,r*.78);m.rotation.order='YXZ';m.rotation.y=Math.atan2(v.x,v.z);K.add(m,e=>{const k=(e.t-i*.03)/dur,g=ss(0,.14,k)*(1-ss(.74,1,k));m.rotation.x=.55*g;m.position.set(q.x,-h*.6+h*g,q.z);return k<1})}return kit.slabs(K,p,5,r*.8,h,dur*.8,col,{kind:'chips'})}
  if(kind==='bowl'){const g=K.group(),disc=mesh(new S.T.CircleGeometry(r*.82,26),K.BM(0x17121c,.92));disc.rotation.x=-Math.PI/2;disc.position.y=.05;g.add(disc);for(let i=0;i<14;i++){const a=i/14*6.283,m=K.box(r*.42,.16+.1*(i%3),.2*r,i%2?col:dk);m.position.set(Math.cos(a)*r*.9,.05,Math.sin(a)*r*.9);m.rotation.set(0,-a+Math.PI/2,0);m.rotateX(-.35);g.add(m)}g.position.set(p.x,0,p.z);K.add(g,e=>{const k=e.t/dur,q=ss(0,.1,k);g.scale.set(q+.01,(1-ss(.75,1,k))*q+.01,q+.01);disc.material.opacity=.92*(1-ss(.75,1,k));return k<1});return}
  for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.4,d=r*(.75+Math.random()*.4),hh=h*(.6+Math.random()*.7),s=K.box(.34*r,hh,.2*r,i%3?col:0x000000|((col&0xfefefe)>>1)+0x303030);s.position.set(p.x+Math.cos(a)*d,-hh,p.z+Math.sin(a)*d);s.rotation.set(Math.sin(a)*.55,-a,-Math.cos(a)*.55);
   K.add(s,e=>{const k=e.t/dur,g=ss(0,.12,k)*(1-ss(.72,1,k));s.position.y=-hh*.6+hh*g*.85;return k<1})}},
 // ---- radial cracks burnt into the ground ----
 glowCrack(K,p,r,dur,col,n=7){const g=K.group();for(let i=0;i<n;i++){let a=i/n*6.283+Math.random()*.5,x=p.x,z=p.z;const seg=4;for(let j=0;j<seg;j++){const l=r/seg*(.8+Math.random()*.5),b=mesh(new S.T.PlaneGeometry(l*1.1,.09*r*(1-j/seg)*.6+.02),K.BM(col,.85));b.rotation.set(-Math.PI/2,0,-a);b.position.set(x+Math.cos(a)*l/2,.055+i*.0006,z+Math.sin(a)*l/2);g.add(b);x+=Math.cos(a)*l;z+=Math.sin(a)*l;a+=(Math.random()-.5)*1.1}}
  K.add(g,e=>{const k=e.t/dur;for(const m of g.children)m.material.opacity=.85*(1-ss(.4,1,k));return k<1});return g}
};
// boiling ball skin for explosions: three-tone toon fire on a sphere, dissolving from its thin parts. a = dissolve 0..1
function boil(cols,o={}){const T=S.T,C=x=>new T.Color(x);const m=new T.ShaderMaterial({uniforms:{kT:T0(),o:{value:1},a:{value:0},seed:{value:Math.random()*10},c0:{value:C(cols[0])},c1:{value:C(cols[1])},c2:{value:C(cols[2]??0xffffff)}},transparent:true,depthWrite:false,
 vertexShader:'uniform float kT,seed;varying vec3 vN,vP;'+NOISE+'void main(){vN=normalMatrix*normal;vP=normal;float n=kF(normal*2.1+vec3(seed,kT*1.1,0.));gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(.82+.36*n),1.);}',
 fragmentShader:'uniform float kT,o,a,seed;uniform vec3 c0,c1,c2;varying vec3 vN,vP;'+NOISE+'void main(){float nz=abs(normalize(vN).z);float n=kF(vP*2.4+vec3(seed,kT*1.3,1.));if(n<a*.85)discard;float h=nz*.75+(n-.5)*1.1-a*.7;vec3 col=mix(c0,c1,smoothstep(.12,.3,h));col=mix(col,c2,smoothstep(.45,.62,h));col=mix(col,mix(c2,vec3(1.),.6),smoothstep(.72,.9,h));gl_FragColor=vec4(col,o*smoothstep(0.,.1,nz));}'});
 m.userData.own=true;Object.defineProperty(m,'opacity',{get(){return m.uniforms.o.value},set(v){if(m.uniforms)m.uniforms.o.value=v},configurable:true});return m}
kit.boil=boil;
// ---- 1. the shared primitives, drawn with the new look ----
S3.kitK=(K,s)=>{S=s;GEO={};const T=s.T;
 // a character's own glowing parts (eyes, horns, back flames) keep the look they were built with: only effects get the new glow
 const glow0=K.glow,tube0=K.tubeGlow;
 K.glow=(r,c,o=1)=>{if(S3.figBuild)return glow0(r,c,o);const m=new T.Mesh(new T.IcosahedronGeometry(r,3),skin(K.BM(c,o),0));if(o<1)m.material.depthWrite=false;return m};
 K.tubeGlow=(rr,c,o)=>{if(S3.figBuild)return tube0(rr,c,o);const geo=new T.CylinderGeometry(rr,rr,1,24,1,true);geo.translate(0,.5,0);geo.rotateX(Math.PI/2);const m=new T.Mesh(geo,skin(K.BM(c,o),1));m.material.transparent=true;m.material.depthWrite=false;return m};
 K.ring=(p,c,r1,dur,o=.7)=>{const m=kit.sprite('ring',1,1,[c],{a:.68});m.position.copy(p);K.add(m,e=>{const k=e.t/dur,r=2*(.2+(1-Math.pow(1-Math.min(1,k),2))*r1);m.scale.set(r,r,1);kit.set(m,'a',.6+.3*k);m.material.opacity=Math.min(1,o*1.25)*(1-k);return k<1});return m};
 K.flatRing=(p,c,r1,dur,o=.6)=>{const m=kit.sprite('ring',1,1,[c],{a:.62});m.rotation.set(-Math.PI/2,0,0);m.position.copy(p);K.add(m,e=>{const k=e.t/dur,r=2*(.2+(1-Math.pow(1-Math.min(1,k),2))*r1);m.scale.set(r,r,1);kit.set(m,'a',.55+.33*k);m.material.opacity=Math.min(1,o*1.25)*(1-k);return k<1});return m};
 // an aura is one flame-edged silhouette round the whole body: a full layer just behind it and a faint one in front, so the
 // fighter stays readable inside it. st: spiky 0..1.6, fill, speed (each move can ask for its own character)
 K.aura=(f,dur,peak,col,rimCol=0xffffff,st={})=>{const g=K.group(),C=new T.Color(col),deep=C.clone().multiplyScalar(.92).getHex(),white=C.clone().lerp(new T.Color(rimCol),.6).lerp(new T.Color(0xffffff),.45).getHex(),sd=Math.random()*10;
  const tall=kit.pickOf(K,[.9,1,1.12,1.24],1),wide=kit.pickOf(K,[.86,.95,1.05,1.18],2);const mk=(b,o,d)=>{const m=kit.stand('aura',1,1,[deep,new T.Color(col).lerp(new T.Color(rimCol),.35).getHex(),white],{a:st.spiky??1,b,c:st.speed||1.6,seed:sd+d,ro:d<0?2:3});m.material.opacity=0;m.userData.d=d;m.userData.o=o;g.add(m);return m};
  const L=[mk(st.fill??.5,.95,-.32),mk(.04,.55,.34)];
  K.add(g,e=>{const k=e.t/dur,a=k<.2?ss(0,.2,k):k>.75?1-ss(.75,1,k):1,h=f.h*1.6*tall*peak*(k<.2?.7+.3*a:1),w=f.h*1.4*wide*peak;g.position.copy(f.pos);const dir=toCam();dir.y=0;dir.normalize();for(const m of L){m.position.copy(dir).multiplyScalar(m.userData.d).setY(-.04*f.h);m.scale.set(w,h*(1+.03*Math.sin(e.t*13)),1);m.rotation.y=yawOf();m.material.opacity=m.userData.o*a*Math.min(1,(g.userData.ok??1))}return k<1});return g};
};
// compiled with the rest of the stage's effect shaders at mount (stage3d warmUp)
S3.kitWarm=()=>[skin(new S.T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),0),skin(new S.T.MeshBasicMaterial({color:0xffffff}),0),skin(new S.T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),1),...Object.keys(FRAG).map(k=>mat(k,[0,0,0])),boil([0,0,0])];
})();
