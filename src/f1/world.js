import * as T from 'three'
import {smooth} from '../physics.js'
import {lens} from './lens.js'
import {haloMap,canvas} from './mesh.js'
import {scenery} from './scenery.js'
import {car} from './car.js'
import {road} from './road.js'
import {position} from './circuits.js'

function particles(scene,site,random){
 const rain=site.rank===3,N=rain?690:72
 const lines=new T.BufferGeometry()
 const points=new T.BufferAttribute(new Float32Array(N*6),3)
 lines.setAttribute('position',points)
 const mat=new T.LineBasicMaterial({transparent:true,depthWrite:false,color:rain?0xb5dfff:0xffbf51,opacity:rain?.31:.97,blending:T.AdditiveBlending})
 const drops=new T.LineSegments(lines,mat)
 drops.frustumCulled=false;scene.add(drops)
 const seeds=Array.from({length:N},()=>[random(),random(),random()])
 return (s,p,cam)=>{
  const t=s.t
  const hard=s.impact>.3||Math.abs(s.offset)>site.width-.9
  const show=hard||s.v>78&&s.t%1.34<.39
  drops.visible=rain||show&&cam!==1
  if(!drops.visible)return
  const a=Math.sin(p.a),b=Math.cos(p.a)
  for(let i=0;i<N;i++){
   const [k,l,m]=seeds[i]
   const f=(t*(rain?1.17:3.8)+k)%1
   let x,y,z,len
   if(rain){
    x=(l-.5)*29;y=14*(1-f);z=5-(m*33+s.d)%33
    len=.05+s.v*.002
   }else{
    x=(hard?(s.side||Math.sign(s.offset))*.87:(l-.5)*1.6)+(l-.5)*1.6*f
    z=1.7+f*6;y=.14+f*(1-f)*m*(hard?4:1.35)
    len=.08+f*.36
   }
   const X=p.x+x*b-z*a,Y=p.y+y-z*p.grade,Z=p.z+x*a+z*b
   points.setXYZ(i*2,X,Y,Z)
   points.setXYZ(i*2+1,X-a*len,Y-(rain?.135:.022),Z+b*len)
  }
  points.needsUpdate=true
 }
}
export async function buildGP(scene,site,quality){
 let seed=9391+site.rank
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const glow=haloMap()
 const shadow=canvas(128,256,(g,w,h)=>{
  // Paint falloff explicitly. Canvas filter support varies across WebKit versions.
  const pixels=g.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=Math.abs(i-w/2),z=Math.abs(j-h/2)
   const floor=(x/43)**4+(z/92)**4
   const contact=((x-32)/12)**2+((z-60)/17)**2
   pixels.data[4*(i+j*w)+3]=Math.round(255*Math.max(.85*Math.exp(-floor),Math.exp(-contact)))
  }
  g.putImageData(pixels,0,0)
 })
 const sky=await scenery(scene,site,random,glow),guide=road(scene,site,quality,random)
 const cars=Array.from({length:6},(_,i)=>car(scene,site,i,glow,shadow))
 const weather=particles(scene,site,random)
 const render=lens(quality,site.rank)
 const update=(s,camera,cam,clock,motion,orbit)=>{
  const first=cam===1,side=cam===2,p=cars[0](s,s,first)
  s.rivals.forEach((r,i)=>cars[i+1](s,r))
  const speed=smooth(10,97,s.v),effects=motion?1:0,pace=speed*effects
  const curb=Math.abs(s.offset)>site.width-.95
  const shake=effects*((curb?.032:.006)*speed*Math.sin(s.t*53)+s.impact*.094*Math.sin(s.t*40))
  const yaw=p.a+orbit+(side?1.26+1.11*Math.sin(s.t*.39):0)
  const grade=Math.atan(p.grade)
  const portrait=Math.max(0,1.34-camera.aspect)
  if(first){
   camera.position.set(p.x+.19*Math.sin(p.a),p.y+1.045+shake*.4,p.z-.19*Math.cos(p.a))
   camera.rotation.set(grade-.213+shake*.07,-yaw-s.steer*.033,-s.roll*.044*effects,'YXZ')
   camera.fov=79+pace*8+portrait*21
  }else{
   const distance=side?5.15+portrait*5:5.19+portrait*1.72
   const az=yaw-(side?0:s.vx*.0035)
   const lateral=Math.abs(s.offset-Math.sin(az-p.a)*distance)
   const rise=smooth(site.width+.1,site.width+3.25,lateral)
   const height=(side?1.39+.44*Math.cos(s.t*.64):1.94+speed*.17)+rise*4.33
   camera.position.set(p.x-Math.sin(az)*distance,p.y+height+shake-distance*p.grade*Math.cos(az-p.a),p.z+Math.cos(az)*distance)
   const look=side?p:position(site,s.d+(6.3+3.6*speed)*Math.max(0,Math.cos(orbit)),s.offset*.95)
   camera.lookAt(look.x,look.y+(side?.5:.36),look.z)
   camera.rotateZ(-s.roll*.033*effects+shake*.04)
   camera.fov=side?43:55+pace*9+3*s.boostLens*effects+portrait*16
  }
  camera.updateProjectionMatrix()
  sky(s,camera);guide(s);weather(s,p,cam)
 }
 update.render=render;update.dispose=render.dispose
 return update
}
