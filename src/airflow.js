import * as T from 'three'
import {clamp,smooth} from './physics.js'
import {position} from './f1/circuits.js'

// Suspended spray, spindrift, pollen and airborne ice. Radii and drift are
// world-space quantities. A seek, camera cut or skipped display frame doesn't
// leave a history of motion vectors on the next shot.
export function environmentFor(p){
 if(p.wire)return p.id==='cascade'?[0xc9f4ff,.013,.46,1.4]:[0xffce87,.013,.48,.42]
 if(p.sky||p.wing)return [0xe2f5ff,.012,.34,.45]
 if(p.kayak||p.surf||p.jetski)return [0xd9f7ff,.014,.46,1.26]
 if(p.snow||p.id==='summit'||p.id==='alpine')return [0xe5f6ff,.016,.42,1.45]
 if(p.park)return [p.rank===3?0x94c2ff:0xffdc9f,.012,.36,.54]
 if(p.moto||p.f1)return [0xffcc83,.012,.38,.72]
 return [p.id==='falls'?0xc4ecff:0xffe2a2,.012,.38,.79]
}

export function current(s){
 const p=s.site,air=!p.park&&!p.wire&&Number.isFinite(s.vz)
 const wind=s.wind??s.gustNow??1.2
 const v=air?s.speed/3.6:p.wire?s.speed:s.v
 let dx=s.dx??s.vx??0,dy=s.vy||0,dz=air?s.vz:-v
 let gain=smooth(1.5,p.park||p.kayak?8:p.f1?68:24,v)
 if(air)gain*=1-(s.opening||0)*.83
 if(p.wire)gain=.18+.82*smooth(.4,5,Math.abs(wind))
 if(p.kayak)gain=.32+.47*gain+.45*clamp(s.impact+s.surge)
 if(p.jetski)gain*=1+clamp(s.impact)-.55*clamp(s.air*3)
 if(p.surf)gain+=s.inside?.47:.16
 if(p.f1){
  const {a,grade}=position(p,s.d)
  dx=v*Math.sin(a);dy=v*grade;dz=-v*Math.cos(a)
 }
 return {dx,dy,dz,wind,drift:s.driftX??1.2*s.t,gain:gain*smooth(0,.43,s.t)}
}

export function airflow(scene,camera,site,quality){
 // The wet circuit already has dense, directional rain, and the low preset
 // keeps the native weather alone. The reflection camera only sees layer 0.
 if(!quality||site.f1&&site.rank===3)return ()=>{}
 const [tint,radius,opacity,fall]=environmentFor(site)
 let seed=4931+site.rank
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 const count=quality===2?2304:1536
 const geo=new T.InstancedBufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3))
 geo.setIndex([0,1,2,0,2,3])
 geo.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:count*4},random),4))
 geo.instanceCount=count
 const uniforms={tint:{value:new T.Color(tint)},density:{value:0},clock:{value:0},
  wind:{value:new T.Vector2()},travel:{value:new T.Vector3()},fall:{value:fall},radius:{value:radius}}
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
  vertexShader:`
   attribute vec4 seed;
   uniform vec2 wind;
   uniform vec3 travel;
   uniform float density,clock,radius,fall;
   varying float alpha;
   varying vec2 local;
   void main(){
    float speed=.68+.52*seed.w;
    vec3 shift=vec3(wind.y,-clock*fall,.21*clock)*speed;
    vec3 wobble=sin(clock*vec3(1.6,2.3,1.1)+seed.zxy*31.)*.12;
    vec3 rel=mod(seed.xyz*28.+shift+wobble-cameraPosition+14.,28.)-14.;
    float dist=length(rel);
    vec3 center=mat3(viewMatrix)*rel;
    vec3 v=mat3(viewMatrix)*(vec3(wind.x,-fall,.21)*speed-travel);
    vec2 u=v.xy-v.z*center.xy/min(-.5,center.z);
    vec2 dir=normalize(u+vec2(.00001,0.));
    float r=radius*(.46+.66*seed.w);
    float trail=min(.34,length(u)*.005);
    vec2 p=position.xy;
    center.xy+=dir*p.x*(r+trail)+vec2(-dir.y,dir.x)*r*p.y;
    gl_Position=projectionMatrix*vec4(center,1.);
    vec2 screen=gl_Position.xy/max(.2,gl_Position.w);
    float edge=smoothstep(.22,.68,length(screen));
    alpha=density*(.27+.73*edge)*smoothstep(1.4,3.6,dist)*(1.-smoothstep(7.,13.7,dist));
    local=p;
   }`,
  fragmentShader:`
   uniform vec3 tint;
   varying vec2 local;
   varying float alpha;
   void main(){
    float shape=1.-smoothstep(.06,1.,dot(local,local));
    gl_FragColor=vec4(tint,alpha*shape);
    #include <colorspace_fragment>
   }`})
 const mesh=new T.Mesh(geo,mat)
 mesh.name='airborne mist'
 mesh.frustumCulled=false
 mesh.layers.set(4);camera.layers.enable(4)
 scene.add(mesh)
 return (s,motion)=>{
  mesh.visible=!!motion&&s.t>0&&!s.end
  if(!mesh.visible)return
  const {dx,dy,dz,wind,drift,gain}=current(s)
  uniforms.density.value=opacity*gain
  uniforms.wind.value.set(wind,drift)
  uniforms.clock.value=s.t
  uniforms.travel.value.set(dx,dy,dz)
 }
}
