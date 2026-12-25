import {detailRange} from '../detail-range.js'
import * as T from 'three'
import {mountainSky} from '../highlands.js'
import {clamp,lerp,smooth} from '../physics.js'
import {bike} from './bike.js'
import {road,center,heading,bank,slope,rough} from './ride.js'
import {terrain,batch,mesh,canvasMap} from './terrain.js'

function raceway(scene,site){
 const orange=0xff5815,black=0x101726,white=0xfff6da
 const box=batch(scene,new T.BoxGeometry(),new T.MeshLambertMaterial())
 const arrow=canvasMap(256,128,c=>{
  c.fillStyle='#101927';c.fillRect(0,0,256,128)
  for(let i=0;i<3;i++){
   c.fillStyle=i===2?'#fff8dc':'#ff6719'
   const x=i*76+9
   c.beginPath();c.moveTo(x,8);c.lineTo(x+43,8);c.lineTo(x+83,64);c.lineTo(x+43,120)
   c.lineTo(x,120);c.lineTo(x+40,64);c.fill()
  }
 })
 const signs=batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:arrow,side:T.DoubleSide}))
 const flag=canvasMap(128,512,c=>{
  c.fillStyle='#ff5011';c.fillRect(0,0,128,512)
  c.translate(94,490);c.rotate(-Math.PI/2);c.font='italic 900 86px sans-serif';c.fillStyle='#fff';c.fillText('VERTIGO',0,0,449)
 })
 const flags=batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:flag,side:T.DoubleSide}))
 const w=site.width
 const post=(d,x,height,color,width=.087)=>{
  box.put(center(site,d)+x,road(site,d,x)+height*.5-.08,-d,width,height+.17,width,color)
 }
 for(let d=0;d<=site.length;d+=8)for(const side of [-1,1]){
  const x=(w+.13)*side,X=center(site,d)+x,Y=road(site,d,x)
  post(d,x,.91,black)
  box.put(X,Y+.805,-d,.114,.28,.114,d%16?white:orange)
  if(d%160<48||Math.abs(bank(site,d))>.045){
   const delta=center(site,d+8)-center(site,d),dy=road(site,d+8,x)-Y
   box.put(X+delta*.5,Y+.72+dy*.5,-d-4,.027,.076,Math.hypot(8,dy,delta),d%16?white:orange,-Math.atan2(delta,8),Math.atan2(dy,Math.hypot(8,delta)))
  }
  if(d%80===0){
   post(d,x,4.6,black)
   flags.put(X+.42*side,Y+2.8,-d,.86,3.47,1,white,-side*.21)
  }
 }
 for(const [d,dir] of site.gates){
  const X=center(site,d),Y=road(site,d)
  const n=Math.ceil(w/.74)
  for(let i=0;i<n;i++){
   const x=-dir*((i+.5)*w/n-.28)
   box.put(X+x,road(site,d,x)+.449,-d,w/n-.015,.94,.76,i%2?black:orange)
   box.put(X+x,road(site,d,x)+.675,-d+.388,w/n-.019,.128,.024,white)
  }
  post(d,-dir*1.32,1.72,black)
  signs.put(X-dir*1.32,Y+1.66,-d+.1,2.35,1.175,1,white,dir>0?0:Math.PI)
 }
 for(const d of site.jumps)for(const side of [-1,1]){
  for(const gap of [11,8,5,2,0]){
   const x=side*(w-.085),u=d-gap,y=road(site,u,x)
   post(u,x,1.14,0x00eac9,.126)
   box.put(center(site,u)+x,y+1.04,-u,.15,.17,.15,white)
  }
 }
 for(const finish of [false,true]){
  const map=canvasMap(1024,128,c=>{
   c.fillStyle=finish?'#f65316':'#0e1928';c.fillRect(0,0,1024,128)
   c.fillStyle='#fff';c.textAlign='center';c.font='italic 900 85px sans-serif'
   c.fillText(finish?'FINISH':'CHECKPOINT',512,97)
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)for(const x of [0,896])c.fillRect(x+i*32,j*32,32,32)
  })
  const spans=batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  for(const d of finish?[site.length]:site.checks){
   const Y=road(site,d),X=center(site,d),height=site.jumps.some(u=>d>u&&d-u<61)?10:5.9
   for(const side of [-1,1]){
    post(d,(w+.43)*side,height+.53,black,.5)
    post(d,(w+.43)*side,2.2,orange,.64)
   }
   spans.put(X,Y+height,-d,2*w+1.4,1.4,1,white)
   if(finish)for(let j=0;j<22;j++)for(let i=0;i<2;i++){
    const x=w*((j+.5)/11-1)
    box.put(X+x,Y+bank(site,d)*x,-d+i*.43,w/11,.06,.43,(j+i)%2?black:white,0,slope(site,d),bank(site,d))
   }
  }
  spans.finish()
 }
 signs.finish();flags.finish();box.finish()
}

function effects(scene,site,random){
 const map=canvasMap(96,96,c=>{
  const g=c.createRadialGradient(48,48,0,48,48,48)
  g.addColorStop(0,'#fff');g.addColorStop(.48,'#ffffff98');g.addColorStop(1,'#ffffff00')
  c.fillStyle=g;c.fillRect(0,0,96,96)
 })
 const shadow=mesh(scene,new T.PlaneGeometry(1.42,3.1),new T.MeshBasicMaterial({map,color:0x1f1016,transparent:true,depthWrite:false}))
 const dust=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({
  map,color:site.rank===2?0xffb266:site.rank===3?0xe3dcd2:0xe7ae71,transparent:true,depthWrite:false,opacity:.21
 }),54)
 scene.add(dust);dust.frustumCulled=false
 const seeds=Array.from({length:dust.count},()=>[random(),random()-.5,random()])
 const puff=new T.Object3D()
 return (s,camera)=>{
  const ground=road(site,s.d,s.offset),height=s.y-ground
  shadow.position.set(s.x,ground+.048,s.z)
  shadow.rotation.set(-Math.PI/2+slope(site,s.d,s.offset),0,bank(site,s.d),'ZXY')
  shadow.material.opacity=.85/(1+height)
  dust.visible=s.v>2&&(!s.air||s.air<.34)
  if(!dust.visible)return
  const factor=clamp(s.v/22)*smooth(.35,0,s.air)*(rough(site,s.d)?1.45:1)
  dust.material.opacity=.2*factor
  for(let i=0;i<dust.count;i++){
   const [seed,dx,dy]=seeds[i],age=(seed+2.8*s.t)%1
   const z=age*5.8+.78
   puff.position.set(s.x-z*Math.sin(s.yaw)+dx*age*2.5,ground+.09+age*dy*1.1,s.z+z*Math.cos(s.yaw))
   puff.scale.setScalar((.18+1.3*age*dy)*factor)
   puff.quaternion.copy(camera.quaternion);puff.updateMatrix();dust.setMatrixAt(i,puff.matrix)
  }
  dust.instanceMatrix.needsUpdate=true
 }
}
export async function buildMoto(scene,site,quality){
 let seed=8476+site.rank
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 const dry=site.id==='badlands',snow=site.id==='summit'
 scene.background=new T.Color(dry?0xeab2a1:snow?0x9ec8e2:0x86bed6)
 scene.fog=new T.FogExp2(scene.background,dry?.0023:snow?.0019:.0027)
 scene.add(new T.HemisphereLight(),new T.DirectionalLight())
 const loader=new T.TextureLoader()
 const [vista,stone,soil,pine,water]=await Promise.all([dry?'desert':'vista',dry?'sand':'cliff',dry||snow?null:'meadow',dry?null:'pine',dry?null:'water'].map(async key=>{
  if(!key)return null
  const tex=await loader.loadAsync('media/'+key+'.png')
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  if(key!=='pine')tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
  return tex
 }))
 const sky=mountainSky(scene,{id:dry?'red':snow?'fjord':'ridge'},vista)
 terrain(scene,site,{stone,soil:soil||stone,pine,water},random,quality)
 const details=detailRange(scene)
 raceway(scene,site)
 const pose=bike(scene),spray=effects(scene,site,random)
 return (s,camera,cam,time,motion,orbit,shutter)=>{
  const {x,y,z,d,v,offset}=s,first=cam===1
  const body=pose(s,first,time,motion,shutter)
  const yaw=Math.atan(heading(site,d+3))
  // Look beyond the short takeoff ramps without snapping at their crests.
  const grade=Math.atan((road(site,d+11,offset)-road(site,d-4,offset))/15)
  const jump=clamp(y-road(site,d,offset),0,6)
  const shake=motion?.12*(s.shockTravel-s.forkTravel)+.034*s.impact*Math.sin(s.impact*7):0
  const roll=motion?s.roll:0
  if(first){
   const a=s.yaw+orbit
   const leanX=1.2*Math.sin(s.roll)+(motion?body.x*.57:0)
   const riderHeight=motion?.48*(body.y-1.08)-.12*(body.lean-.74):0
   camera.position.set(x-Math.sin(s.yaw)*.165+leanX*Math.cos(s.yaw),y+1.53+riderHeight-.64*s.susp+shake-1.3*(1-Math.cos(s.roll)),z+Math.cos(s.yaw)*.165+leanX*Math.sin(s.yaw))
   camera.rotation.set(-.195+(motion?.67:.32)*s.pitch,-a+(motion?.12*body.look:0),-roll*.42,'YXZ')
   camera.fov=76+(motion?5*smooth(8,40,v):0)
  }else{
   const side=cam===2
   const a=yaw+orbit-(side?1.1+.39*Math.sin(.6*s.t):0)
   const distance=side?3.76:4.28+.18*smooth(0,3,jump)
   const height=side?1.38:2.13-1.35*grade+.12*smooth(0,2,jump)
   camera.position.set(x-Math.sin(a)*distance,y+height+shake,z+Math.cos(a)*distance)
   const ahead=side?.32:Math.max(0,2.85*Math.cos(orbit))
   const lookX=lerp(x,center(site,d+ahead)+offset*.84,side?.4:1)
   camera.lookAt(lookX,y+(side?.89:.63)+ahead*grade*.47-jump*(side?.02:.17),z-ahead)
   camera.rotateZ(-roll*.084)
   camera.fov=side?43:54+(motion?4*smooth(6,33,v):0)
  }
  camera.updateProjectionMatrix()
  sky.position.copy(camera.position)
  if(water)water.offset.y=.011*s.t
  details(camera)
  spray(s,camera)
 }
}
