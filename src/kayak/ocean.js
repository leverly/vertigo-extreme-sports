import {coastlineUV} from '../coastal-panorama.js'
import * as T from 'three'
import {riverMirror} from '../reflections.js'

const V=T.Vector3
export async function sea(scene,site,quality,renderer,sun){
 const rank=site.rank-1
 const loader=new T.TextureLoader()
 const [horizon,texture]=await Promise.all([loader.loadAsync('kayak/'+['atlantic','volcano','polar'][rank]+'.png'),loader.loadAsync('media/water.png')])
 horizon.colorSpace=T.SRGBColorSpace
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 const sky=new T.Mesh(new T.SphereGeometry(760,48,28),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{tex:{value:horizon},base:{value:[.214,.202,.218][rank]}},
  vertexShader:`varying vec3 ray;
   void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:coastlineUV+`varying vec3 ray;uniform sampler2D tex;uniform float base;
   void main(){
    vec3 r=normalize(ray);
    gl_FragColor=vec4(coastView(tex,atan(r.x,-r.z),base+asin(r.y)*1.16),1.);
    #include <colorspace_fragment>
   }`
 }))
 sky.renderOrder=-10;scene.add(sky)
 const mirror=riverMirror(renderer,scene,sky,-.55,quality)
 // Exponentially coarser towards the horizon. The grid covers all camera turns.
 const n=[116,178,232][quality],grid=new T.PlaneGeometry(2,2,n,n)
 const p=grid.attributes.position
 const expand=u=>u*(13+37*u*u+430*u**8)
 for(let k=0;k<p.count;k++)p.setXYZ(k,expand(p.getX(k)),0,-expand(p.getY(k)))
 const foam=Array.from({length:8},()=>new V(9999,9999,0))
 const u={...mirror.uniforms,tex:{value:texture},clock:{value:0},amp:{value:site.wave/3.6},breaker:{value:new T.Vector4()},
   sunDir:{value:sun},glow:{value:new T.Color([0xffb151,0xffffe2,0xffdbbc][rank])},
   deep:{value:new T.Color([0x032441,0x006279,0x063454][rank])},crest:{value:new T.Color([0x158698,0x09e0ca,0x38a3bc][rank])},
   boat:{value:new T.Vector4()},rocks:{value:foam},foaminess:{value:[.36,.58,.25][rank]}}
 const ocean=new T.Mesh(grid,new T.ShaderMaterial({
  uniforms:u,defines:quality?{MIRROR:1}:{},side:T.DoubleSide,
  vertexShader:`
  uniform float clock,amp;uniform vec4 breaker;
  varying vec3 worldP,norm;
  varying float surf,white;
  void main(){
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    float d=-p.z;
    vec4 kx=vec4(.105,-.28,.52,-.93);
    vec4 kd=vec4(.209,.32,.48,1.18);
    vec4 q=p.x*kx+d*kd+clock*vec4(1.32,-1.87,2.2,3.71);
    // Fade waves before their wavelength falls below the spacing of the
    // expanding grid. The near field still matches the buoyancy model.
    float reach=max(abs(position.x),abs(position.z));
    vec4 a=amp*vec4(.82,.38,.207,.085)*(1.-smoothstep(
       vec4(74.,49.,33.,15.),vec4(193.,116.,79.,41.),vec4(reach)));
    vec4 slopes=a*cos(q);
    vec4 diff=abs(vec4(d)-breaker);
    float nearDist=min(min(diff.x,diff.y),min(diff.z,diff.w));
    float mark=(nearDist==diff.x?breaker.x:(nearDist==diff.y?breaker.y:(nearDist==diff.z?breaker.z:breaker.w)));
    float dist=d-mark+.36*sin(p.x*.68+clock*1.55)+.21*sin(p.x*1.89-clock*2.1);
    float ridge=1.06*exp(-.126*dist*dist)*(1.-smoothstep(34.,75.,reach));
    p.y=dot(a,sin(q))+ridge;
    norm=vec3(-dot(slopes,kx),1.,dot(slopes,kd)-.252*dist*ridge);
    surf=dot(vec4(.5,.29,.18,.13),sin(q));
    white=ridge;
    worldP=p;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:`
  uniform sampler2D tex,mirrorTex;
  uniform mat4 mirrorMatrix;
  uniform vec3 deep,crest,sunDir,glow,rocks[8];
  uniform vec4 boat;
  uniform float clock,foaminess;
  varying vec3 norm,worldP;
  varying float surf,white;
  void main(){
    vec2 p=worldP.xz;
    vec3 eye=normalize(cameraPosition-worldP);
    float distanceToEye=length(cameraPosition-worldP);
    vec2 a=texture2D(tex,p*.054+vec2(.013,-.046)*clock).rg;
    vec2 b=texture2D(tex,mat2(.128,.163,-.163,.128)*p+vec2(-.044,.062)*clock).rg;
    vec2 c=texture2D(tex,p*.52+vec2(.08,.035)*clock).rg;
    float chop=1.-smoothstep(9.,41.,distanceToEye);
    vec2 ripples=texture2D(tex,p*.41+vec2(.052,-.07)*clock).rg;
    float horizon=smoothstep(32.,158.,distanceToEye);
    vec3 N=normalize(norm+(1.-horizon)*vec3((a.g-b.g)*.64,0.,(b.g-c.g)*.46)
       +chop*vec3((ripples.g-c.g)*.29,0.,(ripples.r-c.r)*.25));
    float facing=clamp(dot(N,eye),0.,1.);
    vec3 reflection=mix(vec3(.33,.54,.62),vec3(.08,.27,.43),clamp(reflect(-eye,N).y,0.,1.));
    #ifdef MIRROR
      vec4 pr=mirrorMatrix*vec4(worldP.x,-.55,worldP.z,1.);
      // At grazing angles a perturbed ray can point below the mirror's
      // clip plane. Fall back to the undistorted sky instead of its clear
      // colour, which caused black shards on backlit waves.
      vec2 baseUV=pr.xy/max(pr.w,.001)*.5+.5;
      vec2 uv=baseUV+N.xz*vec2(.13,.19)*(1.-horizon);
      vec4 sampleRay=texture2D(mirrorTex,clamp(uv,vec2(.001),vec2(.999)));
      vec3 neutral=texture2D(mirrorTex,clamp(baseUV,vec2(.001),vec2(.999))).rgb;
      float valid=smoothstep(.001,.018,dot(sampleRay.rgb,vec3(.21,.72,.07)));
      vec3 reflected=mix(neutral,sampleRay.rgb,valid);
      reflection=mix(reflection,reflected,step(.001,pr.w)*
        smoothstep(.0,.13,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y))));
    #endif
    float rim=pow(1.-facing,3.)*(1.-smoothstep(22.,120.,distanceToEye)*.82);
    float height=smoothstep(-.7,.95,surf+.54*white+.8*(a.g-.44));
    vec3 color=mix(deep,crest,height*(.35+.45*max(0.,dot(N,sunDir))));
    color=mix(color,reflection,.11+rim*.68);
    float align=max(0.,dot(reflect(-eye,N),sunDir));
    color+=glow*(pow(align,290.)*3.8+pow(align,18.)*.16+pow(align,45.)*.18);
    vec2 delta=p-boat.xy;
    vec2 local=mat2(cos(boat.z),sin(boat.z),-sin(boat.z),cos(boat.z))*delta;
    float w=abs(local.x),aft=local.y;
    float trail=exp(-abs(w-.35-.21*aft)*3.)*smoothstep(-1.94,.0,aft)*(1.-smoothstep(2.,10.,aft));
    trail+=.64*exp(-w*w*1.4)*smoothstep(.6,2.6,aft)*(1.-smoothstep(2.7,15.,aft));
    float hull=exp(-w*w*2.7-aft*aft*.31);
    color*=1.-.78*hull;
    float edge=100.;
    for(int i=0;i<8;i++)edge=min(edge,length(p-rocks[i].xy)-rocks[i].z);
    color*=.52+.48*smoothstep(-1.,2.3,edge);
    float scatter=.34*a.g+.38*b.g+.28*c.g;
    float froth=white*(.24+.74*a.g+.37*b.r)+foaminess*smoothstep(.19,.81,surf)+boat.w*trail*(.37+.6*c.g);
    froth+=.58*(1.-smoothstep(.2,2.3,edge));
    float bubbles=smoothstep(.62,.96,scatter+froth*.42);
    float lacy=smoothstep(.54,.77,max(a.r,max(b.r,c.r))+.27*froth);
    float foam=clamp(.76*bubbles+.7*lacy+.29*smoothstep(.35,.96,froth),0.,.91);
    foam*=.78+.34*ripples.g;
    color=mix(color,vec3(.025,.255,.29),white*(1.-foam)*.55);
    color=mix(color,vec3(.78,.934,1.),foam);
    ${site.rank===1&&!site.classic?`
    float fork=smoothstep(108.,112.,-p.y)*(1.-smoothstep(146.,150.,-p.y));
    float calm=1.-smoothstep(1.,3.,abs(p.x+7.5));
    float race=1.-smoothstep(1.,3.,abs(p.x+14.5));
    color=mix(color,vec3(.02,.59,.37),.58*fork*calm);
    color+=vec3(.42,.67,.79)*fork*race*(.38+.4*cos(p.y*3.+clock*6.+abs(p.x+14.5)*1.7));`:''}
    // Keep a continuous haze band at the skyline, including the low preset.
    color=mix(color,mix(deep,reflection,.42)+glow*.045,horizon);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`
 }))
 ocean.frustumCulled=false;scene.add(ocean)
 return {
  dispose:mirror.dispose,
  update(s,time,camera){
   u.clock.value=time;u.breaker.value.set(...[-1,0,1,2].map(i=>site.fronts[s.front+i]??1e4))
   u.boat.value.set(s.x,-s.d,s.yaw,Math.min(1,s.speed/16))
   ocean.position.set(s.x,0,-s.d)
   let i=0
   for(const r of site.rocks)if(r.d>s.d-21&&r.d<s.d+90&&i<foam.length)foam[i++].set(r.x,-r.d,r.r)
   while(i<foam.length)foam[i++].set(9999,9999,0)
   ocean.visible=false
   mirror.render(camera)
   ocean.visible=true
   sky.position.copy(camera.position)
  }
 }
}
