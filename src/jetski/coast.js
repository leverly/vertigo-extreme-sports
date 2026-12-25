import {cliffFace} from '../rock.js'
import * as T from 'three'
import {group,block,rod,oval,mat} from '../athlete.js'
import {palm} from '../palms.js'
import {seabirds} from '../seabirds.js'
import {seaHeight} from './race.js'

function mesh(parent,g,m,x,y,z){
 const o=new T.Mesh(g,m);parent.add(o);o.position.set(x,y,z);return o
}
function cylinder(root,m,r1,r2,y,h,n=24){
 return mesh(root,new T.CylinderGeometry(r1,r2,h,n),m,0,y,0)
}
function label(text,background,ink,w,h){
 const c=document.createElement('canvas');c.width=512;c.height=128
 const ctx=c.getContext('2d')
 ctx.fillStyle=background;ctx.fillRect(0,0,512,128)
 ctx.fillStyle=ink;ctx.font='italic 900 102px Arial';ctx.textAlign='center'
 ctx.fillText(text,256,100,490)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const material=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 return new T.Mesh(new T.PlaneGeometry(w,h),material)
}
export function marks(scene,site){
 const gates=[],buoys=[]
 const orange=mat(0xff4700),white=mat(0xffffed),rubber=mat(0x0b1a26),mint=mat(0x02f2dc)
 orange.emissive.setHex(0x9e1900);mint.emissive.setHex(0x00a58a)
 const post=new T.Group()
 cylinder(post,rubber,.79,.86,.05,.72)
 cylinder(post,orange,.52,.74,1.59,2.68)
 for(const h of [.55,2.26,2.67])cylinder(post,white,.766-h*.08,.782-h*.08,h,.155)
 cylinder(post,orange,.06,.53,3.03,.24)
 cylinder(post,rubber,.042,.042,4.14,2.2,8)
 for(const g of site.gates){
  const gate=group(scene,g.x,0,-g.d)
  gates.push({gate,d:g.d})
  for(const k of [-1,1]){
   const o=post.clone()
   gate.add(o);o.position.x=k*site.width
   const flag=label(k<0?'❯ ❯ ❯':'❮ ❮ ❮','#ff4c0d','#fff',2.65,1.39)
   flag.position.set(-k*1.34,4.53,0);o.add(flag)
   buoys.push({o,x:g.x+k*site.width,d:g.d})
  }
 }
 // Short turquoise buoys bracket each jump. The big orange pylons count
 // towards the slalom score, even when the rider bypasses the wave.
 for(const w of site.waves)for(const k of [-1,1]){
  const x=w.x+k*(w.span+.7),o=group(scene,x,0,-w.d)
  cylinder(o,mint,.39,.58,.61,1.99)
  cylinder(o,white,.49,.51,1.15,.23)
  buoys.push({o,x,d:w.d})
 }
 for(let d=16;d<site.length;d+=21)for(const k of [-1,1]){
  const o=oval(scene,(d-16)%63===0?orange:white,k*30.8,0,-d,.39,.54,.39)
  buoys.push({o,x:o.position.x,d})
 }
 const arch=group(scene,0,0,-site.length)
 for(const k of [-1,1]){
  block(arch,orange,k*17,4,0,1.68,10,1.68)
  for(let i=1;i<=3;i++)block(arch,white,k*17,i,0,1.75,.4,1.75)
 }
 block(arch,rubber,0,8.9,0,35.8,2.32,1.7)
 const finish=label('FINISH','#ff4c0d','#fff',9.2,2.34)
 finish.position.set(0,8.9,.86);arch.add(finish)
 for(const k of [-1,1])for(let i=0;i<10;i++)for(let j=0;j<2;j++)if((i+j)%2)block(arch,white,k*(5.32+i*1.29),8.32+1.16*j,.86,1.3,1.16,.06)
 return (s,t)=>{
  for(const {gate,d} of gates)gate.visible=d-s.d<300&&d>s.d-46
  for(const {o,x,d} of buoys){
   o.visible=d-s.d<255&&d>s.d-55
   if(o.visible){
    o.position.y=seaHeight(site,x,d,t)
    o.rotation.z=.054*Math.sin(d+t*2.6)
   }
  }
 }
}

export async function coast(scene,site,skyLight){
 const lagoon=site.rank===1,italy=site.rank===2
 const stone=await new T.TextureLoader().loadAsync(lagoon?'media/sand.png':'media/cliff.png')
 stone.wrapS=stone.wrapT=T.RepeatWrapping;stone.repeat.set(5,3);stone.colorSpace=T.SRGBColorSpace
 const rock=new T.MeshStandardMaterial({map:stone,color:lagoon?0xfff3cc:italy?0xd6bb9a:0x546176})
 if(!lagoon)cliffFace(rock,italy?'limestone':'basalt',skyLight)
 const leaves=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),tree=palm()
 const white=mat(0xfffaf0),orange=mat(0xf84212),charcoal=mat(0x162437),wood=mat(0x955637)
 const island=group(scene)
 const palms=[],stacks=[],blocks=[]
 let seed=142*site.rank
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const dummy=new T.Object3D()
 const instances=(geo,m,items)=>{
  if(!items.length)return
  const obj=new T.InstancedMesh(geo,m,items.length)
  items.forEach(([x,y,z,w,h,l,r,tilt=0],i)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,l);dummy.rotation.set(0,r,tilt)
   dummy.updateMatrix();obj.setMatrixAt(i,dummy.matrix)
  })
  island.add(obj)
 }
 const lamp=(x,z,y)=>{
  const root=group(scene,x,y,z)
  cylinder(root,white,1.7,2.56,7,14)
  cylinder(root,orange,1.93,2.15,9.2,3.24)
  cylinder(root,charcoal,2.49,2.49,14,.43)
  cylinder(root,new T.MeshBasicMaterial({color:0xffef9b}),1.42,1.42,15.45,2.43)
  cylinder(root,orange,.22,2.2,17.45,1.66)
  for(let i=0;i<8;i++)block(root,charcoal,1.46*Math.sin(i*.785),15.44,1.46*Math.cos(i*.785),.15,2.6,.15)
 }
 for(let j=0;j<=Math.ceil(site.length/165);j++){
  const k=j%2?-1:1,z=-53-165*j,x=k*(68+rand()*22)
  if(lagoon){
   stacks.push([x,-2.85,z,34,4.8,50,.21])
   for(let i=0;i<21;i++){
    const h=5+rand()*10
    palms.push([x+rand()*36-18,1,z+rand()*50-25,h,h,h,rand()*6,(rand()-.5)*.51])
   }
   if(j%3===0)for(let i=0;i<3;i++){
    const hut=group(island,x-k*33,0,z-9+i*10)
    block(hut,wood,0,1.5,0,6,.41,7)
    block(hut,white,0,2.68,0,4.35,2.31,4.82)
    cylinder(hut,wood,.28,4.83,4.91,2.37,4).rotation.y=.785
    for(const l of [-1,1])for(const r of [-1,1])block(hut,charcoal,l*2.6,.58,r*3,.22,2.1,.24)
    block(hut,charcoal,-k*2.2,2.63,0,.07,1.92,2.6)
   }
  }else{
   const count=italy?8:42
   for(let i=0;i<count;i++){
    const w=italy?10+rand()*10:2+rand()*6,h=italy?14+rand()*29:4+rand()*21
    const row=[x+rand()*28-14,italy?-6:h*.37-3,z+rand()*42-21,w,h,w*.83,rand()*3,(rand()-.5)*.31]
    if(italy)stacks.push(row)
    else blocks.push(row)
   }
   if(italy&&j%3===0){
    const arch=mesh(island,new T.TorusGeometry(23,7,12,34,Math.PI),rock,x,0,z+49)
    arch.rotation.y=1.17
    const pos=arch.geometry.attributes.position
    for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+rand()*2)
    arch.geometry.computeVertexNormals()
   }
   if(!italy&&j%4===0){
    blocks.push([x-k*24,1,z,8,12,9,.15])
    lamp(x-k*24,z,7)
   }
  }
  if(site.rank<3){
   const boat=group(island,-k*(38+rand()*18),0,z-35)
   boat.rotation.y=rand()*.8-.4
   oval(boat,white,0,.15,0,4.8,.74,1.45)
   rod(boat,charcoal,.07,[0,.4,0],[0,12,0])
   for(const l of [-1,1]){
    const sail=new T.BufferGeometry()
    sail.setAttribute('position',new T.Float32BufferAttribute([l*.15,1.58,0,l*4.4,1.41,0,l*.15,l<0?11.7:9.54,0],3))
    sail.computeVertexNormals()
    const m=j%3===0&&l===1?orange:white;m.side=T.DoubleSide;mesh(boat,sail,m,0,0,0)
   }
  }
 }
 instances(tree,leaves,palms)
 if(lagoon)instances(new T.SphereGeometry(1,24,12),rock,stacks)
 if(italy){
  const cliff=new T.DodecahedronGeometry(1,3),pos=cliff.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),r=.87+.1*Math.sin(9*x+3*z)+.06*Math.sin(18*z-5*y)
   pos.setXYZ(i,x*r,y*r,z*r)
  }
  cliff.computeVertexNormals();instances(cliff,rock,stacks)
 }
 instances(new T.CylinderGeometry(.82,1,1,6),rock,blocks)
 return seabirds(scene,site.waves.map((w,i)=>[i%2?15:-15,11,-w.d+38,13,6]))
}
