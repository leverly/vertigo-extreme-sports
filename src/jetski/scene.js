import * as T from 'three'
import {smooth,lerp} from '../physics.js'
import {lineAt,seaHeight} from './race.js'
import {craft} from './craft.js'
import {coast,marks} from './coast.js'
import {ocean,spindrift} from './ocean.js'

function plume(scene,count){
 const geo=new T.BufferGeometry()
 let seed=162
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 geo.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:count*3},rand),3))
 const uniforms={clock:{value:0},power:{value:0},hit:{value:0},size:{value:0},bank:{value:0}}
 const o=new T.Points(geo,new T.ShaderMaterial({
  uniforms,depthWrite:false,transparent:true,
  vertexShader:`
   uniform float clock,power,hit,size,bank;
   varying float fade;
   void main(){
    float a=fract(clock*(1.2+position.z)+position.x);
    float signX=position.y<.5?-1.:1.;
    float force=position.z*(power+.86*hit);
    float lateral=signX*(.36+(.5+force*2.6)*a*(1.+hit));
    float lift=(fract(121.*position.y)+.15)*force*(1.53+.88*abs(bank)+1.87*hit);
    float z=-.4+abs(position.y-.5)*2.7+a*(2.+power*6.);
    vec4 eye=modelViewMatrix*vec4(lateral,a*(1.-a)*4.*lift+.05,z,1.);
    gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(size*(.014+.136*pow(abs(position.y-.5)*2.,4.))/max(.6,-eye.z),1.,31.);
    fade=(1.-a)*clamp(power+hit,.0,1.)*(.45+.55*position.x);
   }`,
  fragmentShader:`
    varying float fade;
    void main(){
     float r=length(gl_PointCoord-.5);
     gl_FragColor=vec4(.9,.973,1.,fade*(1.-smoothstep(.065,.5,r)));
     #include <colorspace_fragment>
    }`
 }))
 scene.add(o);o.frustumCulled=false
 return (s,t)=>{
  const power=smooth(1,20,s.v)*(1-smooth(0,.32,s.air))
  o.visible=(power>.02||s.impact>.03)
  o.position.set(s.x,s.y,-s.d);o.rotation.y=-s.yaw
  uniforms.power.value=power;uniforms.hit.value=s.impact;uniforms.bank.value=s.steer
  uniforms.clock.value=t;uniforms.size.value=innerHeight
 }
}
function opponent(s,t){
 const x=s.rivalX,d=s.rivalD,v=s.rivalV
 const yaw=Math.atan((lineAt(s.site,d+3)-lineAt(s.site,d-3))/6)
 const y=seaHeight(s.site,x,d,t)
 const w=s.site.waves.find(w=>d>=w.d&&d<w.d+31)
 const air=w?(d-w.d)/31:0
 const fly=w?w.h*(1-air)+5.3*air*(1-air):0
 const pitch=air?.18-.4*air:.05+(seaHeight(s.site,x,d+1,t)-seaHeight(s.site,x,d-1,t))*.45
 return {x,d,v,y:air?Math.max(y,fly):y,pitch,roll:-yaw,steer:yaw*2,yaw,air,impact:0}
}
export async function buildJet(scene,site,quality){
 const skyLight={}
 const [water,birds]=await Promise.all([ocean(scene,site,quality,skyLight),coast(scene,site,skyLight)])
 const breakers=spindrift(scene,site,quality),course=marks(scene,site),player=craft(scene),rival=craft(scene,true)
 const jet=plume(scene,1500+quality*850),wake=plume(scene,1200)
 return (s,camera,cam,clock,motion,orbit)=>{
  const {x,y,d,impact}=s,t=s.t||clock,amp=motion?1:0
  const blue=opponent(s,t)
  const showBlue=Math.abs(blue.d-d)<185
  if(showBlue)rival(blue,t,false,motion).visible=true
  else rival.root.visible=false
  const cockpit=cam===1
  const chassis=player(s,t,cockpit,motion)
  if(!s.t)chassis.position.y=seaHeight(site,x,d,t)+.503
  jet(s,t);wake(showBlue?blue:{...blue,v:0},t)
  const run=smooth(0,1.34,s.t),air=smooth(0,2.2,y-seaHeight(site,x,d,t))
  const speed=smooth(12,33,s.v),bounce=impact*.16*Math.sin(28*t)*amp
  if(cockpit){
   camera.position.set(0,.824,.054)
   if(motion)camera.position.applyQuaternion(chassis.quaternion)
   camera.position.add(chassis.position)
   camera.rotation.set(-.39+s.pitch*amp,-s.yaw+orbit,s.roll*.53*amp,'YXZ')
   camera.fov=87+amp*speed*5
  }else{
   const side=cam===2
   // Approach the profile from just behind the crest. Re-centre before
   // touchdown so the landing gate is visible and the bank has settled.
   const wave=site.waves[s.next],lead=wave?smooth(10,0,wave.d-d)*smooth(16,24,s.v)*smooth(5,1,Math.abs(wave.x-x)):0
   const swing=s.air?smooth(-6.65,-.65,s.vy)*(.25+.75*smooth(-.07,.39,s.air)):.25*lead
   const azimuth=orbit+(side?1.93+.99*Math.sin(t*.52):.79*(1-run)-s.yaw*.86+swing*1.7*amp)
   const radius=side?5.5:lerp(4.23,4.86,run)+.49*speed
   const height=side?1.03+.62*Math.cos(t*.8):lerp(1.57,2.65,run)+bounce-1.54*air
   camera.position.set(x+radius*Math.sin(azimuth),y+height,-d+radius*Math.cos(azimuth))
   camera.position.y=Math.max(camera.position.y,seaHeight(site,camera.position.x,-camera.position.z,t)+.39)
   const offset=side?0:run*(1-air)
   camera.lookAt(x+.6*s.yaw*offset,y+.65+.36*offset,-d-1.39*offset)
   camera.rotateZ(s.roll*.085*amp)
   camera.fov=side?40:lerp(48,58,run)+6*speed*amp
  }
  camera.updateProjectionMatrix()
  course(s,t);birds(t);breakers(s,t);water(s,camera,t,blue)
 }
}
