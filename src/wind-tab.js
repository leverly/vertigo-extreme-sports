import * as T from 'three'
import {clamp} from './physics.js'

// A short length of webbing at an actual attachment point. Integrating unit
// tangents keeps the cloth inextensible even when the apparent wind reverses.
export function windTab(parent,offset,length,width,phase=0,tag=false){
 const n=18,g=new T.PlaneGeometry(1,1,1,n),p=g.attributes.position
 p.setUsage(T.DynamicDrawUsage)
 const col=new T.BufferAttribute(new Float32Array(p.count*3),3)
 g.setAttribute('color',col)
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.position.fromArray(offset)
 mesh.frustumCulled=false
 parent.add(mesh)
 const colors=[0xff5b0d,0xfff1c6,0x202c3b].map(c=>new T.Color(c))
 const v=new T.Vector3(),along=new T.Vector3(),across=new T.Vector3(),normal=new T.Vector3(),q=new T.Quaternion()
 const pos=new T.Vector3(),step=new T.Vector3(),edge=new T.Vector3(),color=new T.Color()
 return (s,motion)=>{
  // Cable tags measure lateral wind. Flying tabs also react to the velocity
  // of the body and fold down at rest. All values come from the sampled tick.
  const gust=s.gustNow??s.wind??s.site.wind
  v.set(gust-(tag?0:s.vx),-2.3-(tag?0:s.vy),tag?.34:-s.vz)
  const pressure=clamp(v.length()/(tag?8:31))
  along.copy(v).normalize()
  across.set(0,0,1)
  if(Math.abs(along.z)>.88)across.set(0,1,0)
  normal.crossVectors(along,across).normalize()
  across.crossVectors(normal,along)
  parent.getWorldQuaternion(q).invert()
  along.applyQuaternion(q);across.applyQuaternion(q);normal.applyQuaternion(q)
  pos.setScalar(0)
  const time=motion?s.t:0
  for(let i=0;i<=n;i++){
   const u=i/n
   const flutter=phase+u*9-time*(11+3*Math.sin(phase))
   const wave=pressure*u*(.37*Math.sin(flutter)+.12*Math.sin(1.78*flutter+.2))
   if(i)pos.addScaledVector(step.copy(along).addScaledVector(normal,wave).normalize(),length/n)
   const twist=.48+.46*Math.sin(4*u+phase)+wave
   edge.copy(across).multiplyScalar(Math.cos(twist)).addScaledVector(normal,Math.sin(twist)).multiplyScalar(width*.5*(1-.15*u))
   color.copy(colors[i<2?2:i===5||i===6||i===13||i===14?1:0]).multiplyScalar(.74+.24*Math.cos(twist*3.1+wave))
   for(let j=0;j<2;j++){
    const k=i*2+j,sign=j*2-1
    p.setXYZ(k,pos.x+edge.x*sign,pos.y+edge.y*sign,pos.z+edge.z*sign)
    col.setXYZ(k,color.r,color.g,color.b)
   }
  }
  p.needsUpdate=col.needsUpdate=true
 }
}
