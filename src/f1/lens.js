import * as T from 'three'

// Use a mip chain for a soft highlight halo, with the original sharp image
// retained on the car, the apex and all instruments. UI is composited later.
export function lens(quality,rank){
 const target=new T.WebGLRenderTarget(1,1,{samples:quality===2?4:2,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const pass=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1)
 const size=new T.Vector2()
 const uniforms={frame:{value:target.texture},speed:{value:0},boost:{value:0},cockpit:{value:0},night:{value:rank===3?1:0}}
 const plane=new T.PlaneGeometry(2,2)
 const effect=new T.ShaderMaterial({
  uniforms,depthTest:false,depthWrite:false,
  vertexShader:'varying vec2 screen; void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
   varying vec2 screen;
   uniform sampler2D frame;
   uniform float speed,boost,cockpit,night;
   void main(){
    vec2 delta=screen-vec2(.5,.62);
    float edge=smoothstep(.17,.52,abs(delta.x));
    float stretch=edge*speed*(.027+.042*boost)*(1.-cockpit*smoothstep(.29,.52,-delta.y));
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    vec3 base=texture2D(frame,screen).rgb;
    vec3 c=base;
    if(stretch>.0008){
     vec2 shift=delta*stretch;
     for(int i=0;i<8;i++){
      c+=texture2DLodEXT(frame,screen+shift*((float(i)+jitter)/8.-.54),0.).rgb;
     }
     c/=9.;
     c.r=mix(c.r,texture2DLodEXT(frame,screen+shift*.12,0.).r,.27);
     c.b=mix(c.b,texture2DLodEXT(frame,screen-shift*.12,0.).b,.27);
    }
    vec3 broad=texture2DLodEXT(frame,screen,5.).rgb;
    vec3 soft=texture2DLodEXT(frame,screen,3.).rgb;
    vec3 bloom=max(soft-.22,0.)*.19+max(broad-.1,0.)*.17;
    // Roll off bright signs and brake lamps without flattening the wet track.
    c+=bloom*(.72+night*.88)*(1.-min(vec3(1.),c));
    c+=clamp((base-soft)*.075*(1.-edge),-c*.062,(1.-c)*.024);
    float luma=dot(c,vec3(.2126,.7152,.0722));
    c=mix(vec3(luma),c,1.018);
    c=max(vec3(0.),(c-.075)*1.017+.075);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
 pass.add(new T.Mesh(plane,effect))
 const draw=(renderer,scene,view,s,cam,motion)=>{
  if(!quality)return renderer.render(scene,view)
  renderer.getDrawingBufferSize(size);target.setSize(size.x,size.y)
  uniforms.speed.value=motion&&cam!==2?Math.min(1,s.v*s.v/7000):0
  uniforms.cockpit.value=+(cam===1)
  uniforms.boost.value=motion?s.boostLens:0
  renderer.setRenderTarget(target);renderer.render(scene,view)
  renderer.setRenderTarget(null);renderer.render(pass,camera)
 }
 draw.dispose=()=>{target.dispose();effect.dispose();plane.dispose()}
 return draw
}
