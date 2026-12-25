import {coastlineUV} from '../coastal-panorama.js'
import * as T from 'three'
import {smooth} from '../physics.js'

const atmosphere=coastlineUV+`
 uniform sampler2D tex;
 uniform float horizon;
 vec3 panorama(vec3 ray){
   float u=atan(ray.x,-ray.z);
   float v=horizon+asin(clamp(ray.y,-1.,1.))*.64;
   return coastView(tex,u,v);
 }
`
// Same carrier waves and reef profile as race.seaHeight. Snap the fine
// grid to whole cells so the player moves over the water without swimming UVs.
const surface=`
 uniform float clock,swell;
 uniform vec4 reefs[4];
 varying vec3 p;
 varying float crest;
 float elevation(vec2 a,out float curl){
   float x=a.x,d=-a.y,t=clock;
   float y=swell*(.58*sin(.22*d+1.54*t+.17*x)+.34*sin(.45*d+2.6*t-.13*x)+.42*cos(.27*x+.095*d-1.2*t));
   curl=0.;
   for(int i=0;i<4;i++){
     vec4 r=reefs[i];
     float l=d-r.y;
     float ramp=(1.-smoothstep(r.w-1.,r.w+3.,abs(x-r.x)))*smoothstep(-15.,2.,l)*(1.-smoothstep(1.,8.,l));
     y+=r.z*ramp;curl+=ramp;
   }
   return y;
 }
 void main(){
   p=(modelMatrix*vec4(position,1.)).xyz;
   p.y=elevation(p.xz,crest);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }
`
const water=`
 uniform sampler2D ripples;
 uniform vec3 deep,shallow,toSun,sunTint;
 uniform vec4 skier,blue;
 uniform vec2 spray;
 uniform float clock;
 varying vec3 p;
 varying float crest;
 float wake(vec4 boat, float power, float bubbles, inout vec3 color){
   vec2 delta=p.xz-boat.xy;
   float z=delta.y;
   float x=abs(delta.x+boat.z*clamp(z,-2.,7.));
   float shade=exp(-1.35*x*x-.31*z*z)*boat.w;
   color*=1.-.82*shade;
   float spread=.36+max(0.,z)*.235;
   float ribbon=1.-smoothstep(.08,spread*.42+.2,abs(x-spread));
   float wash=1.-smoothstep(.1,spread+.18,x);
   return power*smoothstep(-.48,.7,z)*exp(-.078*max(z,0.))*(ribbon+wash*.84)*(.45+2.2*bubbles);
 }
 void main(){
   float t=clock;
   vec3 view=cameraPosition-p;
   float dist=length(view);view/=dist;
   vec2 st=p.xz;
   vec2 uv=st*.041+vec2(.005,.012)*t;
   vec3 cap=texture2D(ripples,uv).rgb;
   vec3 fine=texture2D(ripples,st.yx*vec2(.24,.135)+vec2(.053,-.035)*t+.03*cap.rg).rgb;
   float lagoonMix=.5+.25*sin(st.x*.068+sin(st.y*.054)*2.)+.19*cos(.074*st.y+.12*st.x);
   float noise=cap.r*.7+fine.r*.3;
   vec3 n=normalize(cross(dFdx(p),dFdy(p)));
   if(n.y<0.)n=-n;
   float detail=1.-smoothstep(40.,160.,dist);
   vec2 chop=vec2(fine.r-fine.g*.39,cap.r-cap.g*.38)*.45;
   chop+=.024*vec2(sin(st.x*4.3+st.y*1.6+t*2.),cos(st.y*6.4-t*3.+st.x*.76));
   n.xz+=chop*(.26+detail);
   n=normalize(n);
   vec3 ref=reflect(-view,n);
   float fresnel=.03+.91*pow(1.-clamp(dot(n,view),.0,1.),3.2);
   vec3 sky=panorama(vec3(ref.x,max(.0,ref.y),ref.z));
   vec3 sea=mix(deep,shallow,clamp(.86*lagoonMix+.6*crest+.35*cap.r,.0,1.));
   sea*=.61+.78*cap.g+.38*fine.r;
   vec3 color=mix(sea,sky*vec3(.77,.86,.95),fresnel);
   float light=max(0.,dot(ref,toSun));
   color+=sunTint*(4.5*pow(light,630.)+.32*pow(light,29.));
   float bubbles=noise+fine.r*.17;
   float foam=wake(skier,spray.x,bubbles,color)+wake(blue,spray.y,bubbles,color);
   // The crest is combed into streaks as it spills down the back.
   float lace=texture2D(ripples,st*vec2(.064,.19)+vec2(.021,-.063)*t).r;
   foam+=smoothstep(.77,1.06,crest+.66*bubbles+.28*lace)*(.47+1.26*bubbles);
   foam+=smoothstep(.91,.999,crest)*.37;
   foam+=smoothstep(.55,.91,bubbles)*.66;
   color=mix(color,vec3(.83,.96,1.)*mix(vec3(1.),sunTint,.28),clamp(foam,0.,1.));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }
`
const palettes=[
 // horizon UV, deep, shallows, light vector, sunlight, haze
 [.199,0x005478,0x00dfc5,[.85,.78,-.45],0xfff3de,0x9bdcff],
 [.186,0x0a2147,0x165775,[.404,.05,-.913],0xffad54,0xf9ae95],
 [.201,0x041829,0x195368,[.67,.52,-.55],0xdbe9ff,0x8fa4b9]
]
export async function ocean(scene,site,quality,skyLight={}){
 const [horizon,deep,shallow,sun,tint,haze]=palettes[site.rank-1]
 const loader=new T.TextureLoader()
 const [sky,foam]=await Promise.all(['jetski/'+site.id+'-sky.png','media/water.png'].map(p=>loader.loadAsync(p)))
 sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping
 foam.wrapS=foam.wrapT=T.RepeatWrapping;foam.anisotropy=4
 const common={tex:{value:sky},horizon:{value:horizon}}
 Object.assign(skyLight,{uniforms:common,source:atmosphere})
 const dome=new T.Mesh(new T.SphereGeometry(1500,48,24),new T.ShaderMaterial({
   uniforms:common,side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:atmosphere+`
    varying vec3 ray;
    void main(){
      gl_FragColor=vec4(panorama(normalize(ray)),1.);
      #include <colorspace_fragment>
    }`
 }))
 dome.renderOrder=-10;scene.add(dome)
 scene.fog=new T.FogExp2(haze,site.rank===3?.006:.0041)
 scene.add(new T.HemisphereLight(site.rank===2?0xffdfdc:0xe1f0ff,site.rank===1?0x72c5cd:0x7295aa,1.77))
 const key=new T.DirectionalLight(tint,site.rank===3?2.2:3.25)
 key.position.set(sun[0],Math.max(.37,sun[1]),sun[2]);scene.add(key)
 const fill=new T.DirectionalLight(0xfff7ea,.93)
 fill.position.set(-.45,.6,.7);scene.add(fill)
 const uniforms={...common,ripples:{value:foam},deep:{value:new T.Color(deep)},shallow:{value:new T.Color(shallow)},
   toSun:{value:new T.Vector3(...sun).normalize()},sunTint:{value:new T.Color(tint)},
   reefs:{value:Array.from({length:4},()=>new T.Vector4())},clock:{value:0},swell:{value:site.swell},
   skier:{value:new T.Vector4()},blue:{value:new T.Vector4()},spray:{value:new T.Vector2()}}
 const step=[.9,.57,.42][quality],n=Math.ceil(60/step),m=Math.ceil(116/step)
 const geo=new T.PlaneGeometry(2,2,2*n,2*m).rotateX(-Math.PI/2)
 const spread=(i,k)=>step*i+Math.sign(i)*1120*Math.pow(Math.abs(i)/k,11)
 for(let j=-m;j<=m;j++)for(let i=-n;i<=n;i++){
  geo.attributes.position.setXYZ((j+m)*(2*n+1)+i+n,spread(i,n),0,spread(j,m)-31)
 }
 const surfaceMat=new T.ShaderMaterial({uniforms,vertexShader:surface,fragmentShader:atmosphere+water,side:T.DoubleSide})
 surfaceMat.userData.detailMap=foam
 const sheet=new T.Mesh(geo,surfaceMat)
 sheet.frustumCulled=false;scene.add(sheet)
 return (s,camera,t,other)=>{
  dome.position.copy(camera.position)
  sheet.position.z=-step*Math.floor(s.d/step)
  uniforms.clock.value=t
  const start=Math.max(0,s.next-1)
  uniforms.reefs.value.forEach((v,i)=>{
   const w=site.waves[start+i]
   if(w)v.set(w.x,w.d,w.h,w.span)
   else v.set(0,-999,0,1)
  })
  uniforms.skier.value.set(s.x,-s.d,s.vx/Math.max(6,s.v),1-.7*smooth(0,3,s.y))
  uniforms.blue.value.set(other.x,-other.d,other.yaw,1)
  uniforms.spray.value.set(smooth(1,18,s.v)*(1-smooth(0,.18,s.air)),smooth(1,18,other.v)*(1-smooth(0,.18,other.air)))
 }
}

// A rolling cloud of spindrift follows each breaker. Time is sampled from
// race state, so a scrubbed replay reconstructs the same spray.
export function spindrift(scene,site,quality){
 const count=900+quality*600
 const geo=new T.BufferGeometry()
 const points=new Float32Array(count*3)
 let seed=site.rank
 for(let i=0;i<points.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  points[i]=seed/4294967296
 }
 geo.setAttribute('position',new T.BufferAttribute(points,3))
 const clock={value:0},scale={value:1}
 const objects=site.waves.map(w=>{
  const fx=new T.Points(geo,new T.ShaderMaterial({
   uniforms:{clock,scale,wave:{value:new T.Vector4(w.x,w.d,w.h,w.span)},swell:{value:site.swell}},
   depthWrite:false,transparent:true,
   vertexShader:`
    uniform float clock,scale,swell;
    uniform vec4 wave;
    varying float a;
    void main(){
     float t=clock,life=fract(position.z+t*(1.21+position.y));
     float u=2.*position.x-1.;
     float x=u*wave.w+wave.x;
     float d=wave.y+.44+position.y*1.25;
     float h=swell*(.58*sin(.22*d+1.54*t+.17*x)+.34*sin(.45*d+2.6*t-.13*x)+.42*cos(.27*x+.095*d-1.2*t));
     h+=wave.z*(1.-smoothstep(wave.w-1.,wave.w+3.,abs(x-wave.x)));
     float arc=.22+.66*position.y+.13*sin(x*2.+t*2.);
     h+=4.*life*(1.-life)*arc-.18;
     vec4 eye=modelViewMatrix*vec4(x+life*.34,h,-d+life*(.45+1.61*position.y),1.);
     gl_Position=projectionMatrix*eye;
     gl_PointSize=clamp(scale*(.041+.41*pow(1.-position.y,4.))/max(.8,-eye.z),1.,44.);
     a=.86*(1.-life);
    }`,
   fragmentShader:`
    varying float a;
    void main(){
     gl_FragColor=vec4(.83,.95,1.,a*(1.-smoothstep(.04,.5,length(gl_PointCoord-.5))));
     #include <colorspace_fragment>
    }`
  }))
  fx.frustumCulled=false
  scene.add(fx);return fx
 })
 return (s,t)=>{
  clock.value=t;scale.value=innerHeight
  objects.forEach((o,i)=>{
   const distance=site.waves[i].d-s.d
   o.visible=distance>-25&&distance<168
  })
 }
}
