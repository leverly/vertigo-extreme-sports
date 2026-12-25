import * as T from 'three'
import {smooth} from '../physics.js'

// A small ballistic fan of grit at the actual landing point. Never resampled
// from display time. A hard contact throws larger particles than a roll.
export function footfall(scene,site){
 const count=56,geo=new T.BufferGeometry()
 const p=new T.BufferAttribute(new Float32Array(count*3),3)
 geo.setAttribute('position',p)
 const m=new T.PointsMaterial({color:site.rank===3?0x85caff:0xffe4be,size:.026,transparent:true,depthWrite:false})
 const dust=new T.Points(geo,m)
 dust.frustumCulled=false;scene.add(dust)
 return (s,motion)=>{
  const age=s.t-s.land
  dust.visible=!!motion&&s.land>0&&age>=0&&age<.37&&s.move!=='miss'
  if(!dust.visible)return
  const impact=s.impactAt===s.land?1.45:s.rollAt===s.land?.72:1
  const d=s.d-age*s.v
  dust.position.set(s.x-age*s.vx,s.floor||0,-d)
  m.opacity=.73*(1-smooth(.055,.355,age))
  m.size=.025*impact
  for(let i=0;i<count;i++){
   const a=2.39996*i+s.land,vel=1.1+(i%9)*.26
   const spread=.08+vel*age*impact
   const lift=age*((.52+.18*(i%10))*impact-4.9*age)
   p.setXYZ(i,Math.sin(a)*spread,Math.max(.007,lift),Math.cos(a)*spread-age*1.24)
  }
  p.needsUpdate=true
 }
}
