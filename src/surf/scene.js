import * as T from 'three'
import {faceAngle} from './swell.js'
import {makeSurfer} from './rider.js'
import {swellRow,surface,createWater} from './water.js'
import {clamp,smooth,lerp} from '../physics.js'
import {seabirds} from '../seabirds.js'

const v=(...a)=>new T.Vector3(...a)
const {sin,cos}=Math
// Age and launch velocity are repeatable at every replay time. Large sprites
// give the breaking lip volume. The smallest droplets follow ballistic arcs.
function spray(scene,quality,tint){
 const tails=[410,810,1340][quality],count=tails+[1500,3300,6200][quality]
 const geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(count*3),3)
 const dims=new T.BufferAttribute(new Float32Array(count*2),2)
 geo.setAttribute('position',pos);geo.setAttribute('dims',dims)
 const points=new T.Points(geo,new T.ShaderMaterial({
  uniforms:{lens:{value:760},tint:{value:new T.Color(tint).convertLinearToSRGB()}},
  transparent:true,depthWrite:false,
  vertexShader:`attribute vec2 dims;varying float alpha;uniform float lens;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    // Fade nearby spray before it becomes an opaque disc over the rail.
    float large=smoothstep(.045,.22,dims.x);
    alpha=dims.y*smoothstep(.55+large,1.45+large*2.1,-p.z);
    gl_PointSize=clamp(dims.x*lens/max(.1,-p.z),1.,min(255.,lens*.195));
   }`,
  fragmentShader:`uniform vec3 tint;varying float alpha;
   void main(){
    vec2 xy=gl_PointCoord-.5;
    float falloff=max(0.,1.-4.*dot(xy,xy));
    gl_FragColor=vec4(mix(vec3(.92,.99,1.),tint,.28),alpha*falloff*falloff);
   }`
 }))
 // Match projected world size on phone, Retina and adaptive-resolution frames.
 const viewport=new T.Vector4()
 points.onBeforeRender=(renderer,scene,camera)=>{
  renderer.getCurrentViewport(viewport)
  points.material.uniforms.lens.value=.5*viewport.w*camera.projectionMatrix.elements[5]
 }
 points.frustumCulled=false;scene.add(points)
 let seed=621
 const seeds=Float32Array.from({length:count*4},()=>((seed=Math.imul(48271,seed)>>>0)/4294967296))
 const launch=v(),dir=v()
 return (s,t,root)=>{
  const {site,d,steer,v:speed,wipe}=s
  for(let i=0;i<tails;i++){
   const k=i*4,side=i%2?1:-1,age=(seeds[k]+t*1.86)%1
   const outward=1+Math.max(0,steer*side)*1.7+smooth(0,.17,wipe)*3
   const spread=seeds[k+1]*outward
   const fog=i%6===0
   dir.set(side*(.14+age*(.51+spread*1.1)),.012+age*(.53+seeds[k+2]*1.26)*outward-age*age*1.28,
    .06+seeds[k+3]*.87+speed*.28*age).applyQuaternion(root.quaternion).add(root.position)
   pos.setXYZ(i,dir.x,dir.y,dir.z)
   dims.setXY(i,fog?.13+age*.29:.005+.022*seeds[k+2],clamp(speed/6+wipe)*(fog?.42:1.17)*(1-age))
  }
  for(let i=tails;i<count;i++){
   const k=i*4,j=i-tails
   // Wrap emissions well behind the camera when the rider advances.
   const dist=(seeds[k]*137-d%137+137)%137-34
   const row=swellRow(site,d+dist,t),age=(seeds[k+1]+t*.78)%1
   const edge=seeds[k+2],fog=i%4===0
   const breaking=j%3!==0&&row.curl>.1
   surface(launch,row,breaking?1.63+.31*edge:1.44+.23*edge)
   const splash=breaking&&j%2===0
   if(splash){
    launch.x=row.base+row.h*1.103
    launch.y=row.heave+.08
   }
   const dx=age*(seeds[k+3]-(breaking?1.12:.25))*4
   const dy=age*(2.5+3*edge)-age*age*5.4
   pos.setXYZ(i,launch.x+dx,launch.y+(splash?dy*1.4:breaking?dy-age:dy),launch.z+age*2.2)
   dims.setXY(i,fog?1.12+edge*2.41:.035+.22*edge,(fog?(splash?.63:.37):1.16)*(1-age*.87))
  }
  dims.needsUpdate=pos.needsUpdate=true
 }
}

export async function buildSurf(scene,site,quality){
 const water=await createWater(scene,site,quality)
 const light=new T.DirectionalLight(water.tint,2.6)
 light.position.copy(water.sun)
 const rim=new T.DirectionalLight(0xbcefff,1.8)
 rim.position.set(-3,4,1)
 scene.add(light,rim,new T.HemisphereLight(0xe9f7ff,0x71b5c2,1.46))
 const rider=makeSurfer(scene),root=rider.root,foam=spray(scene,quality,water.tint)
 const flock=seabirds(scene,Array.from({length:Math.ceil(site.length/195)},(_,i)=>[32,10+i%4*3,-104-195*i,8,5]))
 // A short broken wake ahead shows the current rail's heading on the moving face.
 const marks=new T.BufferGeometry(),points=new T.BufferAttribute(new Float32Array(8*4*3),3)
 marks.setAttribute('position',points)
 const triangles=[]
 for(let i=0;i<32;i+=4)triangles.push(i,i+1,i+2,i+2,i+1,i+3)
 marks.setIndex(triangles)
 const line=new T.Mesh(marks,new T.MeshBasicMaterial({color:0xc0fff0,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}))
 line.frustumCulled=false;scene.add(line)
 const ahead=v(),behind=v(),look=v(),mark=v()
 function draw(s,camera,cam,time,motion,orbit){
  const {d,lane,steer,turn,tuck,wipe}=s,t=s.t||.36*sin(time*.84)
  const row=swellRow(site,d,t),curl=row.curl
  const speed=clamp(s.v/site.pace),amp=motion?1:0
  const drop=smooth(0,-.52,turn),fall=smooth(.06,1,wipe)
  const bank=faceAngle(lane),heading=Math.atan2(turn*row.h,Math.max(8,s.v))
  line.visible=t>0&&!wipe
  if(line.visible){
   for(let i=0;i<16;i++){
    const u=.09+i*.038,dist=d+u*s.v
    surface(mark,swellRow(site,dist,t),clamp(lane+turn*u,.015,.985))
    const w=.04+.06*u
    points.setXYZ(i*2,mark.x+.09-w,mark.y+.095+w,mark.z)
    points.setXYZ(i*2+1,mark.x+.09+w,mark.y+.095-w,mark.z)
   }
   points.needsUpdate=true
   line.material.color.setHex(lane+.65*turn<.08||lane+.65*turn>.9?0xff7833:0xb8ffed)
  }
  surface(root.position,row,lane)
  surface(ahead,swellRow(site,d+.89,t),lane)
  surface(behind,swellRow(site,d-.89,t),lane)
  root.position.x+=.016;root.position.y+=.024
  const pitch=Math.atan2(ahead.y-behind.y,1.78)
  const yaw=Math.atan2(behind.x-ahead.x,1.78)
  root.rotation.set(pitch,yaw,-bank,'YXZ')
  root.rotateY(heading);root.rotateZ(steer*.145);root.rotateX(.037+.017*sin(9.1*t))
  rider.pose(s,t,bank)
  rider.person.visible=cam!==1
  // Stabilise only short chop. Leave the drop, rail change and barrel intact.
  const chop=.084*sin(d*.76+t*1.92)+.038*cos(1.36*d-3.15*t)
  const x=root.position.x-(.18-.054*amp)*cos(.47*d-.86*t)
  const y=root.position.y-(1-.17*amp)*chop-(1-amp)*.12*sin(d*.29-t*2.1),z=root.position.z
  if(cam===1){
   const eye=1.46-.48*tuck
   camera.position.set(x+.22-.1*steer,y+eye+.024*amp*sin(5*t),z+.045)
   camera.rotation.set(-.29-.23*drop+pitch*.16*amp,orbit+heading*.48,-.1*bank,'YXZ')
   camera.fov=79+6*speed*amp
  }else{
   const side=cam===2
   const a=orbit+(side?1.33+.87*sin(t*.51):.14+.09*steer+.025*sin(t*.64)*amp)
   const range=side?lerp(5.64,3.58,curl):3.44+.54*drop-.19*tuck
   const rise=side?1.52+.56*sin(t*.93):1.31+.56*lane+.44*drop-.36*tuck
   camera.position.set(x+sin(a)*range,y+rise+.025*sin(6.3*t)*amp,z+cos(a)*range)
   // Keep the camera inside the tube and on the air side of the wall.
   const camRow=swellRow(site,-camera.position.z,t)
   const rad=.8*camRow.h,camY=clamp((camera.position.y-camRow.heave)/rad)
   const minX=camRow.base+rad*(1-Math.sqrt(camY*(2-camY)))+.21
   camera.position.x=Math.max(camera.position.x,minX)
   if(camRow.curl>.74)camera.position.x=Math.min(camera.position.x,camRow.base+camRow.h*.9)
   camera.position.y=Math.max(camRow.heave+.43,camera.position.y)
   look.set(x+(side?0:.46)-.13*steer,y+(side?.69:.63)-.14*tuck,z-(side?0:.68))
   camera.lookAt(look)
   camera.fov=side?48:57+amp*(6*speed+3*drop+4*smooth(1.7,1.42,s.boost)*smooth(0,.91,s.boost))
  }
  camera.rotateZ(amp*(-.068*steer+.018*sin(12*t)*s.danger-.48*fall))
  camera.updateProjectionMatrix()
  light.intensity=2.64-curl*1.69
  water.update(s,t,camera);foam(s,t,root);flock(t)
 }
 draw.dispose=water.dispose
 return draw
}
