import * as T from 'three'
import {mesh,canvasMap} from '../moto/terrain.js'
import {clamp,smooth} from '../physics.js'
import {base,grade,heading,snowY,inGap} from './run.js'
import {mountain} from './mountain.js'
import {rider} from './rider.js'

function effects(scene,site,random,quality){
 const map=canvasMap(96,96,c=>{
  const grad=c.createRadialGradient(48,48,1,48,48,48)
  grad.addColorStop(0,'#fff');grad.addColorStop(.4,'#fff8');grad.addColorStop(1,'#fff0')
  c.fillStyle=grad;c.fillRect(0,0,96,96)
 })
 const shadow=mesh(scene,new T.PlaneGeometry(1.37,2.7),new T.MeshBasicMaterial({map,color:0x112441,transparent:true,depthWrite:false}))
 const count=105+quality*60
 const spray=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,color:site.rank===3?0xbfdfff:0xffffff}),count)
 scene.add(spray);spray.frustumCulled=false
 const seeds=Array.from({length:count},()=>[random(),random()-.5,random()])
 const particle=new T.Object3D()
 const flakes=new T.BufferGeometry()
 const dust=Float32Array.from({length:(quality+1)*550*3},()=>random()*38-19)
 flakes.setAttribute('position',new T.BufferAttribute(dust.slice(),3))
 const points=new T.Points(flakes,new T.PointsMaterial({color:0xffffff,map,size:.065,transparent:true,opacity:.88,depthWrite:false}))
 points.frustumCulled=false;scene.add(points)
 return (s,camera,motion,time)=>{
  const ground=snowY(site,s.d),gap=inGap(site,s.d)
  shadow.visible=!gap
  const incline=grade(site,s.d)
  shadow.position.set(s.x,ground+.075,s.z)
  shadow.rotation.set(-Math.PI/2+incline,0,-Math.atan(heading(site,s.d)),'XYZ')
  shadow.material.opacity=.72/(1+Math.max(0,s.y-ground))
  const pos=flakes.attributes.position
  for(let i=0;i<pos.count;i++){
   const wrap=v=>v-38*Math.floor((v+19)/38)
   pos.setXYZ(i,wrap(dust[i*3]+time*.91-s.x),wrap(dust[i*3+1]-time*1.8-s.y),wrap(dust[i*3+2]-s.z))
  }
  pos.needsUpdate=true;points.position.set(s.x,s.y,s.z)
  points.visible=motion
  const power=clamp(s.v/19)*smooth(.19,0,s.air)
  const burst=s.impact*1.7
  spray.visible=power+burst>.02
  if(!spray.visible)return
  const carve=Math.abs(s.edge),force=power*(.55+carve+.7*s.brake)+burst
  spray.material.opacity=clamp(.27*force+.12)
  for(let i=0;i<count;i++){
   const [seed,u,v]=seeds[i],age=(seed+time*2.42)%1
   const z=.38+age*(3+1.7*v)
   const x=u*(.28+age*2.15)*force-age*s.edge*2.7-z*(heading(site,s.d)+s.vx/Math.max(12,s.v))
   particle.position.set(s.x+x,ground+.05+v*age*(2.2-age)*force-incline*z,s.z+z)
   particle.scale.setScalar((i%3?.118:.61)*(.57+v)*force*(.9+age)*smooth(1,.56,age))
   particle.quaternion.copy(camera.quaternion);particle.updateMatrix();spray.setMatrixAt(i,particle.matrix)
  }
  spray.instanceMatrix.needsUpdate=true
 }
}

export async function buildSnow(scene,site,quality){
 let seed=20761+site.rank
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const scenery=await mountain(scene,site,quality,random)
 const pose=rider(scene),spray=effects(scene,site,random,quality)
 return (s,camera,cam,clock,motion,orbit)=>{
  const {x,y,z,d,v,edge,impact,air}=s,first=cam===1,side=cam===2
  const time=s.t||clock,g=grade(site,d)
  const speed=smooth(6,35,v),rise=clamp(y-base(site,d),0,11)
  const glide=smooth(0,.57,air)*smooth(0,.69,s.airLeft)
  const jolt=motion?impact*.114*Math.cos(impact*5):0
  const yaw=Math.atan(heading(site,d+6))+.036*edge
  pose(s,time,first)
  if(first){
   camera.position.set(x+.36*edge,y+1.48-.29*s.tuck+jolt,z)
   camera.rotation.set(Math.atan(g)-.096-rise*.021,-yaw-orbit,motion?-.116*edge:0,'YXZ')
   camera.fov=76+(motion?speed*10:0)
  }else{
   const reveal=!side&&motion?.62*smooth(1.23,0,s.t):0
   const az=yaw+orbit+(side?1.34+.69*Math.sin(time*.65):reveal+(motion?.13*edge+.35*glide:0))
   const dist=side?3.39:3.69+.39*speed-.21*glide
   const dz=Math.cos(az)*dist
   camera.position.set(x-Math.sin(az)*dist,y+(side?1.31:1.94)-dz*g+jolt-.48*glide,z+dz)
   const lead=side?0:2.16*Math.max(0,Math.cos(orbit+reveal))
   camera.lookAt(x+Math.sin(yaw)*lead,y+(side?.77:.93)+lead*g-(side?0:rise*.24),z-Math.cos(yaw)*lead)
   camera.rotateZ(motion?-.062*edge+.012*impact*Math.sin(time*47):0)
   camera.fov=side?40:51+(motion?10*speed+glide*3:4)
  }
  camera.updateProjectionMatrix()
  scenery(camera,d)
  spray(s,camera,motion,time)
 }
}
