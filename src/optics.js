import * as T from 'three'
import {smooth} from './physics.js'

// Optical flow is tied to the discipline's physical velocity. It is zero on
// the wire, under an open canopy and in reduced motion. No accumulated state
// here or in the composite, so scrubbing backwards gives the same picture.
export function flow(s,cam,motion){
 const p=s.site
 if(!motion||!s.t||p.wire||cam===2||s.end)return 0
 if(p.park)return .54*smooth(4,9,s.v)
 if(p.surf)return .8*smooth(.54,1.34,s.v/p.pace)
 if(p.kayak)return .38*smooth(9,34,s.speed)
 if(p.moto||p.snow||p.jetski)return smooth(10,37,s.v)
 return smooth(44,p.wing?186:155,s.speed)*(1-(s.opening||0))
}

// The scene is lit and blended in linear light. Use an sRGB attachment for
// more precision in dark fabric. The HUD stays outside this pass.
export function optics(renderer,quality){
 const scene=new T.Scene(),camera=new T.Camera(),size=new T.Vector2()
 const target=new T.WebGLRenderTarget(1,1,{
  samples:Math.min(quality===2?4:2,renderer.capabilities.maxSamples),colorSpace:T.SRGBColorSpace,
  depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),
  generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter
 })
 const uniforms={
  frame:{value:target.texture},depthMap:{value:target.depthTexture},
  pixel:{value:new T.Vector2()},clip:{value:new T.Vector2()},
  velocity:{value:0},anchor:{value:new T.Vector2()},glare:{value:0}
 }
 const material=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
   varying vec2 uv0;
   uniform sampler2D frame,depthMap;
   uniform vec2 pixel,clip,anchor;
   uniform float velocity,glare;
   float eye(vec2 uv){
    float z=texture2D(depthMap,uv).r;
    return clip.x/(1.-z*(1.-clip.x/clip.y));
   }
   // Paired samples cancel the slope of a flat surface. Reject distant
   // silhouettes instead of tracing a black outline around the player.
   float crease(vec2 v,float z,float span){
    vec2 gap=(z-vec2(eye(uv0+v),eye(uv0-v)))/span;
    vec2 w=1.-smoothstep(vec2(.35),vec2(1.),abs(gap));
    return clamp(dot(gap,w)-.024,0.,.42);
   }
   void main(){
    vec2 delta=uv0-anchor;
    vec3 c=texture2D(frame,uv0).rgb;
    vec3 nearLight=texture2DLodEXT(frame,uv0,2.).rgb;
    vec3 halo=texture2DLodEXT(frame,uv0,4.8).rgb;
    float z=eye(uv0);
    if(z<32.){
     vec2 d=pixel*clamp(.047/(z*pixel.y),3.,13.);
     float span=clamp(.035*z,.065,.36);
     float a=crease(vec2(d.x,0.)*.57,z,span)+crease(vec2(0.,d.y)*.57,z,span)
            +crease(d*.88,z,span*1.7)+crease(vec2(d.x,-d.y)*.88,z,span*1.7);
     c*=1.-.37*a*(1.-smoothstep(12.,32.,z));
    }
    // A bounded detail boost protects dark silhouettes and bright snow.
    c+=clamp((c-nearLight)*.15,-c*.10,(1.-c)*.065);
    float edge=smoothstep(.26,.54,abs(delta.x));
    float streak=edge*velocity;
    if(streak>.015){
     vec2 stepUV=delta*(.00315*streak);
     vec3 sum=vec3(0.);
     for(int i=1;i<=3;i++){
      vec2 shift=stepUV*float(i);
      sum+=texture2DLodEXT(frame,uv0+shift,0.).rgb+texture2DLodEXT(frame,uv0-shift,0.).rgb;
     }
     c=mix(c,sum/6.,.68*sqrt(streak));
    }
    vec3 bloom=max(vec3(0.),halo-.46)*.17+max(vec3(0.),nearLight-.72)*.12;
    c+=glare*bloom*(1.-c);
    c*=1.-.095*smoothstep(.20,.49,dot(uv0-.5,uv0-.5));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),material)
 quad.frustumCulled=false;scene.add(quad)
 return {
  begin(){
   renderer.getDrawingBufferSize(size)
   target.setSize(size.x,size.y)
   renderer.setRenderTarget(target)
  },
  present(view,s,cam,motion){
   renderer.setRenderTarget(null)
   uniforms.pixel.value.set(1/size.x,1/size.y)
   uniforms.clip.value.set(view.near,view.far)
   uniforms.anchor.value.set(.5,s.site.wing||s.site.park?.63:.55)
   uniforms.velocity.value=flow(s,cam,motion)
   uniforms.glare.value=s.site.snow?.32:s.site.sky?.5:1
   renderer.render(scene,camera)
  },
  dispose(){target.dispose();material.dispose();quad.geometry.dispose()}
 }
}
