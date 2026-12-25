import {windTab} from '../wind-tab.js'
import {cliffFace} from '../rock.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {block,group,mat,rod} from '../athlete.js'
import {canvasMap,mesh} from '../moto/terrain.js'
import {environment} from '../terrain.js'
import {smooth} from '../physics.js'
import {walker} from './walker.js'
import {city} from './city.js'
import {cableAt} from './walk.js'

const {sin,cos,PI}=Math

function cable(scene,site){
 const bands=canvasMap(256,512,(c,w,h)=>{
  c.fillStyle='#303948';c.fillRect(0,0,w,h)
  for(let i=-4;i<=8;i++){
   const x=i*w/4
   for(let j=0;j<6;j++){
    c.beginPath();c.moveTo(x+j*11,h);c.lineTo(x+w+j*11,0)
    c.lineWidth=9;c.strokeStyle=['#7b90a3','#becdd4','#edf6fb','#bfcbd5','#8496a7','#394652'][j];c.stroke()
   }
  }
 })
 bands.wrapT=bands.wrapS=T.RepeatWrapping
 const m=new T.MeshStandardMaterial({map:bands,metalness:.56,roughness:.32,emissive:0x19222b,side:T.DoubleSide})
 const along=site.length*5,sides=12
 const g=new T.PlaneGeometry(1,1,sides,along),p=g.attributes.position
 for(let j=0;j<=along;j++)for(let i=0;i<=sides;i++)g.attributes.uv.setXY(j*(sides+1)+i,i/sides,j*.9)
 p.setUsage(T.DynamicDrawUsage)
 const strand=mesh(scene,g,m)
 strand.frustumCulled=false
 const tags=[]
 for(let d=6;d<site.length;d+=6){
  const color=d===site.length/2?0x33f6cd:0xff6223
  const tag=mesh(scene,new T.CylinderGeometry(.024,.024,.105,12),new T.MeshBasicMaterial({color}))
  tag.rotation.x=PI/2;tags.push([d,tag,windTab(tag,[0,0,0],.54,.092,d,true)])
 }
 return (s,motion)=>{
  for(let j=0;j<=along;j++){
   const d=j/5,{x,y}=cableAt(s,d)
   for(let i=0;i<=sides;i++){
    const a=i*2*PI/sides
    p.setXYZ(j*(sides+1)+i,x+.022*cos(a),y+.022*sin(a),-d)
   }
  }
  p.needsUpdate=true;g.computeVertexNormals()
  for(const [d,tag,stream] of tags){
   const {x,y}=cableAt(s,d)
   tag.position.set(x,y,-d);stream(s,motion)
  }
 }
}

// Batch the fixed hardware, leaving the two striped windsocks free to rotate.
function deck(scene,site){
 const steel=mat(0x627482,.57),slate=mat(0x202931),edge=mat(0xd0dfe7,.65,.23)
 const orange=mat(0xff5812),black=mat(0x10171f),white=mat(0xfffbf2)
 const lamp=new T.MeshBasicMaterial({color:0x8affea})
 const parts=group(scene),socks=[]
 for(const sign of [-1,1]){
  const end=sign<0,z=end?-site.length:0
  const pt=(x,y,d)=>[x,y,z+d*sign]
  block(parts,slate,...pt(0,-.166,3.33),2.65,.254,6.66)
  for(let i=-13;i<=13;i++)block(parts,steel,...pt(i*.096,-.009,3.38),.079,.059,6.54)
  for(let j=0;j<6;j++)block(parts,black,...pt(0,-.032,.48+j*.94),2.64,.071,.076)
  for(let side of [-1,1]){
   block(parts,edge,...pt(side*1.3,-.124,3.3),.115,.256,6.6)
   block(parts,orange,...pt(side*1.31,.012,3.34),.098,.028,6.6)
   rod(parts,steel,.074,pt(side*1.11,-.27,.13),pt(side*1.11,-4.53,6.5))
   for(let j=1;j<=4;j++)rod(parts,steel,.036,pt(side*1.11,-.26,j*1.28),pt(side*1.11,-.27-.81*j,j*1.28))
   rod(parts,edge,.027,pt(side*1.12,.02,3.4),pt(side*1.12,2.9,3.4))
   block(parts,orange,...pt(side*1.12,1.19,3.4),.21,2.39,.16)
   block(parts,lamp,...pt(side*1.12,2.46,3.4),.21,.15,.16)
   for(let i=0;i<3;i++)block(parts,white,...pt(side*1.12,1.36+i*.18,3.4),.22,.061,.17).rotation.z=.3*side
   for(let i=0;i<2;i++)block(parts,steel,...pt(side*.142,.035,.17+.22*i),.072,.09,.11)
  }
  block(parts,black,...pt(0,-.03,.09),2.6,.095,.186)
  for(let j=-8;j<=8;j++)block(parts,orange,...pt(j*.15,.019,.09),.076,.008,.17).rotation.y=-.45
  rod(parts,edge,.046,pt(0,-.024,0),pt(0,-.024,.67))
  rod(parts,black,.029,pt(0,.005,.68),pt(0,.005,2.83))
  const sock=group(scene,...pt(1.12,2.86,3.4))
  for(let i=0;i<6;i++){
   const shape=new T.CylinderGeometry(.175-.018*(i+1),.175-.018*i,.201,12,1,true)
   const sleeve=mesh(sock,shape,i%2?white:orange)
   sleeve.rotation.z=-PI/2;sleeve.position.x=.2*i+.11
  }
  socks.push(sock)
 }
 const batches=new Map()
 for(const o of parts.children){
  o.updateMatrix()
  if(!batches.has(o.material))batches.set(o.material,[])
  batches.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrix))
 }
 parts.clear()
 for(const [material,geos] of batches)mesh(parts,mergeGeometries(geos),material)
 return (wind,t)=>socks.forEach(sock=>{
  sock.rotation.set(0,.23*Math.sin(t*2)+.3,Math.atan2(-1.7,wind)+.054*Math.sin(t*8),'YXZ')
 })
}

async function gorge(scene,site){
 const red=site.id==='rift'
 const update=await environment(scene,{...site,id:red?'red':'falls',seed:red?126:93})
 const rock=await new T.TextureLoader().loadAsync(red?'media/sand.png':'media/cliff.png')
 rock.colorSpace=T.SRGBColorSpace;rock.wrapS=rock.wrapT=T.RepeatWrapping
 rock.repeat.set(3,site.height/24)
 const material=new T.MeshLambertMaterial({map:rock,color:red?0xb9806e:0x6d8961})
 cliffFace(material,red?'red':'gorge')
 // The cantilever at either end is founded in an isolated stone buttress.
 for(const dir of [-1,1]){
  const z=dir<0?-site.length:0
  const rise=site.height+2
  const rockFace=new T.CylinderGeometry(6,16,rise,36,95)
  const p=rockFace.attributes.position
  for(let k=0;k<p.count;k++){
   const x=p.getX(k),y=p.getY(k),v=p.getZ(k)
   const a=Math.atan2(x,v),r=1+.13*sin(a*7+z)+.054*cos(11*a+y*.057)+.037*cos(3.5*y+2*a)+.087*sin(.58*y+a)+.11*sin(.19*y)+.045*cos(a*19-y*.46)
   const taper=smooth(rise*.5,rise*.5-55,y)
   p.setXYZ(k,x*r+dir*taper*(6+1.2*sin(.12*y)),y+.22*cos(x+v)*cos(x-v),v*r+dir*taper*2.4)
  }
  rockFace.computeVertexNormals()
  const cliff=mesh(scene,rockFace,material)
  cliff.position.set(0,-rise/2-.28,z+dir*10.75)
 }
 return update
}

export async function buildWire(scene,site){
 const scenery=site.id==='towers'?await city(scene,site):await gorge(scene,site)
 const human=walker(scene),wire=cable(scene,site),platforms=deck(scene,site)
 return (s,camera,cam,time,motion,orbit)=>{
  const {x,y,z,roll}=s,t=s.t||time,amp=+motion
  const eyes=human(s,t,cam===1)
  wire(s,motion);platforms(s.wind,t)
  if(cam===1){
   camera.position.copy(eyes)
   camera.rotation.set(-.78-.035*amp*s.brace,orbit,-.11*amp*roll,'YXZ')
   camera.fov=91
  }else{
   const travel=smooth(0,2.8,s.d)*amp
   const follow=(site.rank===3?-1:1)*(.54-.17*travel+.018*amp*sin(t*.26))
   const az=orbit+(cam===2?1.34+.63*amp*sin(.21*t):follow)
   // Keep both tips visible despite foreshortening of the nearer half.
   const radius=(cam===2?6.05:4.36)*Math.max(1,1.51/camera.aspect)
   const lift=cam===2?2.5+1.54*amp*cos(.33*t):1.68+1.09*travel
   camera.position.set(x+radius*sin(az),y+lift+.012*amp*sin(PI*s.steps),z+radius*cos(az))
   const offset=cam===0?.41*sin(2*az):0
   camera.lookAt(x+offset*cos(az),y+.86,z-offset*sin(az))
   if(!cam)camera.rotateZ(-.018*amp*roll)
   camera.fov=cam===2?41:54+1.4*amp*smooth(.2,.93,Math.abs(roll))
  }
  camera.updateProjectionMatrix()
  scenery(t,camera)
 }
}
