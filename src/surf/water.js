import {waveNormals} from './normals.js'
import * as T from 'three'
import {clamp,lerp,smooth} from '../physics.js'
import {barrel,waveHeight,faceAngle} from './swell.js'

const {sin,cos}=Math
function bezier(a,b,c,d,t){
 const u=1-t
 return u*u*(u*a+3*t*b)+t*t*(3*u*c+t*d)
}

// The water is a rolled sheet, not a height field. First follow a circular
// face, then turn the crest out and down to form a moving hollow barrel.
// The outside sea is parameterised in metres to keep short chop near shore.
export function swellRow(site,d,t){
 const h=waveHeight(site,d,t),curl=barrel(site,d)
 return {d,t,h,curl,base:.09*h*sin(d*.058+t*.69)+.22*cos(.47*d-.86*t),
  heave:.26*sin(d*.29-t*2.1)+.084*sin(d*.76+t*1.92)+.038*cos(1.36*d-3.15*t),
  size:site.rank*.43+.64}
}
export function surface(out,row,u){
 const {h,curl,d,t,heave,size}=row
 let x,y
 if(u<=0){
  const f=-u,outer=smooth(0,13,f)
  x=.8*h+f
  y=outer*size*(.91*sin(.31*f+.046*d-t*1.7)+.48*sin(f*.43-.32*d-2.23*t)
    +.21*sin(.96*f+.5*d+3.1*t)+.14*cos(1.7*f-.89*d-2.61*t))
 }else if(u<=1){
  x=.8*h*(1-sin(faceAngle(u)))
  y=.8*h*(1-cos(faceAngle(u)))
 }else{
  const a=clamp((u-1)/.55),b=clamp((u-1.55)/.45)
  const crown=lerp(-.21,.49,curl),lip=lerp(-.35,1.07,curl),heel=lerp(.91,-.118,curl)
  if(u<=1.55){
   x=h*bezier(.01942,-.036,crown-.055-.26*curl,crown,a)
   y=h*bezier(.62479,.87,1,1,a)
  }else if(u<=2){
   x=h*bezier(crown,crown-.055+.4*curl,lip+.08,lip,b)
   y=h*bezier(1,1,heel+.25*curl,heel,b)
  }else{
   // Back of the lip, joined to the crest and the swell beyond it.
   const f=clamp((u-2)*2)
   x=h*(bezier(lip,lip+.29*curl,crown+.49*curl,crown-.18,f)-Math.max(0,u-2.5)*2.8)
   y=h*(bezier(heel,heel+.37*curl,1.28,1.094,f)*Math.exp(-Math.max(0,u-2.79)*1.25))
  }
  const ragged=smooth(1,1.65,u)
  x+=ragged*(.22*sin(.9*d+t*4.2)+.1*cos(d*2.4-1.6*t))
  y+=ragged*(.24*cos(.67*d+t*3.56)+.17*sin(d*1.21-t*2.84)+.086*sin(3.25*d+u*31-t*6))
 }
 return out.set(x+row.base,y+heave,-d)
}

// Periodic fine ripples. Store two slopes and a low-frequency breakup mask.
function rippleMap(){
 const n=256,data=new Uint8Array(n*n*4),height=new Float32Array(n*n)
 let seed=12347
 for(let scale=4;scale<=128;scale*=2){
  const grid=Float32Array.from({length:scale*scale},()=>((seed=Math.imul(16807,seed)>>>0)/4294967296)-.5)
  const at=(x,y)=>grid[(x%scale)+(y%scale)*scale]
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*scale/n,y=j*scale/n,u=Math.floor(x),v=Math.floor(y),a=smooth(0,1,x-u),b=smooth(0,1,y-v)
   height[j*n+i]+=lerp(lerp(at(u,v),at(u+1,v),a),lerp(at(u,v+1),at(u+1,v+1),a),b)*Math.pow(scale/4,-.79)
  }
 }
 const read=(i,j)=>height[(i&255)+(j&255)*n]
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=4*(j*n+i)
  data[k]=clamp(.5+(read(i+1,j)-read(i-1,j))*4)*255
  data[k+1]=clamp(.5+(read(i,j+1)-read(i,j-1))*4)*255
  data[k+2]=clamp(.5+read(i,j)*.73)*255
  data[k+3]=255
 }
 const map=new T.DataTexture(data,n,n)
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true
 return map
}
const vary='varying vec3 P; varying vec3 N; varying vec3 param;'
const panorama=`
 uniform sampler2D tex;
 uniform float horizon,azimuth;
 vec3 environment(vec3 v){
  vec2 uv=vec2(azimuth+atan(v.x,-v.z)/3.141593,horizon+.71*asin(clamp(v.y,-1.,1.)));
  return texture2D(tex,uv).rgb;
 }
`
const frag=vary+panorama+`
uniform sampler2D ripples, froth;
uniform float time,H;
uniform vec3 deep,lit,lightDir,lightColor,haze;
uniform vec4 wake;
uniform vec2 marker;
void main(){
 vec3 V=normalize(cameraPosition-P);
 float u=param.x, curl=param.y, d=-P.z;
 float r=distance(P,cameraPosition);
 float outside=1.-smoothstep(-6.,.02,u);
 float wall=smoothstep(.25,1.2,u);
 float lip=smoothstep(1.08,1.96,u);
 float across=min(0.,u)+max(0.,u)*H;
 vec2 uv=vec2(across,d);
 // Advection up the steep face and two crossing trains of wind chop.
 vec2 a=uv-vec2(time*1.84,time*.8);
 vec3 roll=texture2D(ripples,a*vec2(.056,.097)).rgb-.5;
 vec3 rough=texture2D(ripples,(uv+vec2(-time*.48,time*.39))*vec2(.41,.16)+.018*roll.xy).rgb-.5;
 vec3 grain=texture2D(ripples,a.yx*vec2(.8,1.75)).rgb-.5;
 vec2 grad=roll.xy*.4+rough.xy*.51+grain.xy*.22;
 vec3 B=normalize(N);
 vec3 n=normalize(B+vec3(grad.x*B.y,-grad.x*B.x,grad.y)*(.58+.44*outside+lip*.94));
 if(dot(n,V)<0.)n=-n;
 vec3 ray=reflect(-V,n);
 float edge=1.-max(0.,dot(n,V));
 float fresnel=.085+.84*pow(edge,3.7);
 vec3 reflectSky=environment(vec3(ray.x,abs(ray.y),ray.z));
 float glow=clamp(.47*wall+.18+.37*roll.b+.21*rough.b+.17*dot(n,lightDir)+.22*curl,0.,1.);
 vec3 col=mix(deep,lit,glow);
 col+=lit*.24*smoothstep(.25,.85,roll.b+rough.b+.22);
 col*=1.-.35*outside;
 col*=1.-.41*curl*(.45+.55*wall);
 col=mix(col,reflectSky,fresnel*(1.-.56*curl)*(1.-.35*wall));
 float sun=max(0.,dot(ray,lightDir));
 col+=lightColor*(.37*pow(sun,35.)+1.8*pow(sun,650.))*(1.-.9*curl);
 col+=vec3(.55,.91,1.)*smoothstep(.41,.61,rough.y+grain.x)*.65;
 // A second, differently advected layer masks the repetition of the foam tile.
 vec2 flow=a+vec2(roll.b,rough.b)*vec2(1.5,.45);
 float f=texture2D(froth,flow*vec2(.064,.12)).r;
 float lace=texture2D(froth,vec2(uv.x-time*1.15,d+time*.4)*vec2(.143,.24)+roll.xy*.026).r;
 float whitecap=smoothstep(.97+.65*curl,1.53+.36*curl,u+roll.b*.26+rough.x*.16);
 float chop=outside*smoothstep(.22,.46,roll.b+.23*rough.b+.18*n.z+.085*P.y);
 float spill=1.-smoothstep(.3,3.8,abs(u+H*.27));
 float crash=curl*(1.-smoothstep(.0,2.6,abs(u+H*.26)+roll.b*2.));
 float aeration=.07+.29*outside+.54*spill*curl+.12*wall;
 float foam=clamp((f+.44*lace)*(aeration+whitecap+chop)+.47*whitecap+.27*chop+crash*(.43+lace),0.,1.);
 // Trail in surface coordinates. Project the previous rail angle back
 // along the wake, independent of camera and frame history.
 float back=wake.x-d;
 float dx=across-wake.y+back*wake.z;
 float width=.20+max(0.,back)*.26;
 float plume=smoothstep(.18,.73,back)*(1.-smoothstep(2.,14.,back));
 float strand=abs(abs(dx)-width);
 foam+=plume*(.46+f+.84*lace)*(1.-smoothstep(.07,width*.74+.2,strand+rough.b*.16));
 foam+=plume*.72*(1.-smoothstep(0.,width,abs(dx)))*(.62+lace);
 foam+=wake.w*(1.-smoothstep(.0,.24,abs(abs(dx)-.29)))*(1.-smoothstep(.2,1.32,abs(back)))*(.37+f);
 vec3 foamColor=mix(vec3(.88,.98,1.),lightColor,.29)*(.87+.16*rough.b+.16*grain.b+.08*dot(B,lightDir));
 foamColor*=1.-curl*.27*smoothstep(.1,1.2,u);
 col=mix(col,foamColor,clamp(foam,0.,1.));
 // Spindrift where the lip breaks, keeping the contact line soft.
 float impact=curl*smoothstep(1.65,1.92,u);
 float foamLine=impact*(1.-smoothstep(0.,2.4,P.y+roll.b*.84));
 col=mix(col,vec3(.88,.97,1.),clamp(foamLine*(.8+lace)+crash*.4,0.,1.));
 // Ground contact and an elongated, distorted jersey reflection.
 vec2 delta=vec2(across-wake.y,back);
 col*=1.-.52*exp(-dot(delta*vec2(2.,1.),delta*vec2(2.,1.)));
 col+=vec3(.5,.095,.005)*max(0.,rough.b+.18)*exp(-abs(dx+rough.x)*4.-abs(back-1.)*.84);
 // Double chevrons follow the actual surface at the next carving mark.
 float along=marker.x-d;
 float crossLine=abs(across-marker.y)/H;
 float chevron=abs(abs(along-8.*crossLine)-.69);
 float paint=(1.-smoothstep(.20,.37,chevron))*(1.-smoothstep(.152,.171,crossLine))*smoothstep(0.,2.,marker.x-wake.x);
 col=mix(col,vec3(.42,1.,.89),paint*.93);
 float mist=smoothstep(8.,165.,r)*.42+.24*smoothstep(133.,390.,r);
 col=mix(col,haze,mist);
 col=mix(col,environment(-V),smoothstep(145.,345.,r));
 gl_FragColor=sRGBTransferEOTF(vec4(col,1.));
 #include <colorspace_fragment>
}`

export async function createWater(scene,site,quality){
 const [sky,foam]=await Promise.all([site.skyMap,'foam'].map(name=>new T.TextureLoader().loadAsync('surf/'+name+'.png')))
 sky.wrapS=T.MirroredRepeatWrapping
 foam.wrapS=foam.wrapT=T.RepeatWrapping;foam.anisotropy=quality===0?1:4
 const palette=[
  [0x002348,0x00dbc9,0xffffeb,0xb7e9fa,[.77,.54,-.43],.175],
  [0x09142b,0x109d9f,0xffc486,0xf4b391,[.21,.081,-1],.16],
  [0x05162f,0x19899b,0xfff5de,0x99acbb,[.72,.52,-.82],.13]
 ][site.rank-1]
 const color=i=>new T.Color(palette[i]).convertLinearToSRGB()
 const value=value=>({value})
 const uniforms={tex:value(sky),azimuth:value([.394,.259,.57][site.rank-1]),horizon:value(palette[5]),time:value(0),H:value(site.height),
  ripples:value(rippleMap()),froth:value(foam),deep:value(color(0)),lit:value(color(1)),
  lightColor:value(color(2)),haze:value(color(3)),lightDir:value(new T.Vector3(...palette[4]).normalize()),
  wake:value(new T.Vector4()),marker:value(new T.Vector2())}
 const dome=new T.Mesh(new T.SphereGeometry(660,48,32),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:panorama+`varying vec3 dir;void main(){
    gl_FragColor=sRGBTransferEOTF(vec4(environment(normalize(dir)),1.));
    #include <colorspace_fragment>
  }`
 }))
 dome.renderOrder=-5;scene.add(dome)
 const cols=[96,144,202][quality],rows=[145,214,290][quality]
 const geo=new T.PlaneGeometry(1,1,cols,rows)
 const attr=geo.attributes.position,params=new T.BufferAttribute(new Float32Array(attr.count*3),3)
 geo.setAttribute('paramIn',params)
 for(const buffer of [attr,params,geo.attributes.normal])buffer.setUsage(T.DynamicDrawUsage)
 const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:vary+`attribute vec3 paramIn;
    void main(){param=paramIn;N=normal;P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
  fragmentShader:frag})
 material.userData.detailMap=foam
 const sea=new T.Mesh(geo,material);sea.frustumCulled=false;scene.add(sea)
 const lanes=Array.from({length:cols+1},(_,i)=>{
  const q=i/cols
  return q<.39?-9*(.39-q)-360*((.39-q)/.39)**3:q<.96?(q-.39)/.57*2.67:2.67+7*((q-.96)/.04)**2
 })
 const pt=new T.Vector3()
 return {sun:uniforms.lightDir.value,tint:palette[2],dispose:()=>uniforms.ripples.value.dispose(),
  update(s,t,camera){
   dome.position.copy(camera.position)
   uniforms.time.value=t
   const mark=site.marks[s.mark]
   uniforms.marker.value.set(mark?.[0]??-1,(mark?.[1]??0)*site.height)
   uniforms.wake.value.set(s.d,s.lane*site.height,s.turn*site.height/Math.max(9,s.v),clamp(s.v/6))
   for(let j=0;j<=rows;j++){
    const k=(j/rows-.32)/.68,d=s.d+60*k+305*k**3
    const row=swellRow(site,d,t)
    for(let i=0;i<=cols;i++){
     const n=j*(cols+1)+i,u=lanes[i]
     surface(pt,row,u)
     attr.setXYZ(n,pt.x,pt.y,pt.z)
     params.setXYZ(n,u,row.curl,row.h)
    }
   }
   attr.needsUpdate=params.needsUpdate=true
   waveNormals(geo)
  }}
}
