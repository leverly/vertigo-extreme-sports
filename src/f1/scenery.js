import * as T from 'three'
import {mountainSky} from '../highlands.js'
import {group,block,rod} from '../athlete.js'
import {position} from './circuits.js'
import {trackside} from './road.js'
import {mesh,basic,canvas,bake,studio} from './mesh.js'
const PI=Math.PI

function batch(scene,mat,geometry=new T.BoxGeometry()){
 const obj=new T.Object3D(),list=[]
 return (x,y,z,w,h,l,yaw=0,tilt=0,tint=0xffffff)=>{
  if(x===undefined){
   if(!list.length)return
   const instances=new T.InstancedMesh(geometry,mat,list.length)
   list.forEach(([m,c],i)=>{instances.setMatrixAt(i,m);instances.setColorAt(i,c)})
   scene.add(instances)
   return
  }
  obj.position.set(x,y,z);obj.rotation.set(tilt,yaw,0,'YXZ');obj.scale.set(w,h,l);obj.updateMatrix()
  list.push([obj.matrix.clone(),new T.Color(tint)])
 }
}
function towers(scene,site,random,box){
 const night=site.rank===3
 const skin=canvas(512,1024,(g,w,h)=>{
  const sky=g.createLinearGradient(0,0,0,h)
  sky.addColorStop(0,night?'#263154':'#494262');sky.addColorStop(1,'#10162b')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<32;i++)for(let j=0;j<58;j++){
   const lit=random()>.66
   g.fillStyle=lit?(night?['#8ba8fa','#fd939d','#21bdef','#fff7c8']:['#ffc471','#ffe3b2','#fb9462','#ffcf73'])[Math.floor(random()*4)]:'#080f21'
   g.globalAlpha=.23+random()*.69
   g.fillRect(i*16+1,j*18,13,11)
  }
  g.globalAlpha=1
  for(let x=0;x<w;x+=128){g.fillStyle='#151831';g.fillRect(x,0,5,h)}
 })
 const tower=batch(scene,new T.MeshBasicMaterial({map:skin}))
 // Keep buildings clear of every road segment, including the infield.
 const path=Array.from({length:Math.ceil(site.lap/9)},(_,i)=>position(site,i*9))
 for(let x=-390;x<1250;x+=65)for(let z=-1200;z<710;z+=65){
  if(random()<(night?.18:.44))continue
  const X=x+random()*23,Z=z+random()*23
  if(!night&&X<210&&Z<-40&&Z>-800)continue
  const dist=Math.min(...path.map(p=>(p.x-X)**2+(p.z-Z)**2))
  if(dist<60**2||dist>460**2)continue
  const h=29+random()**1.6*(night?185:126),w=17+random()*32
  const color=night?[0xff2163,0x24e9ff,0x6d5fff,0xffac55][Math.floor(random()*4)]:0xffab62
  tower(X,h/2-8,Z,w,h,w*.81)
  box(X,h-7.9,Z,w+.2,.59,w*.81+.2,0,0,color)
  box(X,h-6,Z,w*.78,4,w*.64,0,0,0x171c30)
  if(random()>.42){
   box(X,h+1,Z,.4,15,.4,0,0,0x152138)
   box(X,h+8.5,Z,1.24,1.34,1.24,0,0,0xff2525)
  }
  if(night){
   box(X+w/2,h/2-7,Z+w*.405,.85,h,.85,0,0,color)
   if(random()>.5)for(let y=8;y<h-9;y+=13)
    box(X,y,Z,w+.5,.52,w*.81+.5,0,0,color)
  }
 }
 tower()
}
function wheel(scene){
 const root=group(scene,-98,59,-292)
 root.rotation.y=.34
 const wheel=group(root),rim=basic(0xffd9ae),steel=basic(0x302342),light=basic(0xff623a)
 for(const r of [49,51.8,53])mesh(wheel,new T.TorusGeometry(r,.24,6,96),r===49?light:rim)
 for(let i=0;i<36;i++){
  const a=i*PI/18,x=53*Math.sin(a),y=53*Math.cos(a)
  rod(wheel,steel,.155,[0,0,0],[x,y,0])
  rod(wheel,light,.1,[0,0,1],[x,y,1])
  block(wheel,steel,x,y,0,4.1,2.3,3.8)
  block(wheel,rim,x,y,2,3.8,.72,.23)
 }
 for(const side of [-1,1])rod(root,steel,1.4,[side*21,-65,6],[0,0,4])
 bake(wheel)
 return wheel
}
function grandstands(scene,site,random,box){
 const night=site.rank===3
 const crowd=canvas(1024,256,(g,w,h)=>{
  g.fillStyle='#192238';g.fillRect(0,0,w,h)
  for(let y=12;y<=h;y+=17)for(let x=0;x<w;x+=9){
   const j=y+random()*5
   g.fillStyle=['#b94833','#24324a','#e07937','#d3dee7','#7695ae','#2c4978','#dfc391','#0d1a2c'][Math.floor(random()*8)]
   g.beginPath();g.ellipse(x+4,j+5,4,7,0,0,2*PI);g.fill()
   g.fillStyle='#b48f7c';g.fillRect(x+2,j-5,4,5)
   g.fillStyle='#1e2036';g.fillRect(x+2,j-6,4,2)
  }
  for(let i=0;i<4;i++){
   g.fillStyle='#747988';g.fillRect(248*i,0,17,256)
   g.fillStyle='#101924';g.fillRect(248*i,0,4,256)
   for(let y=0;y<256;y+=9)g.fillRect(248*i,y,17,3)
  }
  for(const y of [79,173]){
   g.fillStyle='#151c2b';g.fillRect(0,y,w,9)
   g.fillStyle='#abb4c6';g.fillRect(0,y,w,2)
  }
 })
 const mat=new T.MeshBasicMaterial({map:crowd,side:T.DoubleSide,color:night?0x9694dd:0xffdfcf})
 for(const sign of [-1,1]){
  for(let i=-2;i<(night?3:5);i++){
   if(sign===-1&&i>1)continue
   const d=i*43,p=position(site,d,sign*(site.width+14))
   const root=trackside(scene,site,d,sign*(site.width+14))
   const seats=mesh(root,new T.PlaneGeometry(43,15),mat,0,5.5,0)
   seats.rotation.set(-.87,-sign*PI/2,0,'YXZ')
   box(p.x,p.y+12.6,p.z,19,.55,43,-p.a,0,0x101d32)
   box(p.x-sign*9.5,p.y+12.4,p.z,.25,.44,43,-p.a,0,night?0x52f3ff:0xffcf99)
   for(let j=-2;j<=2;j++){
    box(p.x+sign*6,p.y+5,p.z+j*8,.31,15,.31,0,0,0x243147)
    box(p.x-sign*6,p.y+11.94,p.z+j*8,.84,.22,6.4,0,0,0xfffbe2)
   }
  }
 }
}
function lighting(scene,site,box,glow){
 const night=site.rank===3
 const shine=batch(scene,new T.MeshBasicMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),new T.PlaneGeometry())
 const lamp=night?0x83e9ff:0xffd49f
 for(let d=0;d<site.lap;d+=night?24:38){
  const tunnel=night&&(d>=168&&d<=360||d>2690&&d<2920)
  if(tunnel){
   const p=position(site,d)
   for(let i=0;i<5;i++){
    const q=position(site,d+i*4.8)
    box(q.x,7.04,q.z,21,.6,5.1,-q.a,0,0x121a36)
    for(const side of [-1,1]){
     const w=position(site,d+i*4.8,side*9.95)
     box(w.x,3,w.z,.6,8,5.5,-q.a,0,0x142344)
     box(w.x,3.5,w.z,.83,1.05,.38,-q.a,0,side<0?0x00eeff:0xff197e)
     const line=position(site,d+i*4.8,side*6.6)
     box(line.x,6.66,line.z,.37,.17,5.1,-q.a,0,side<0?0x00eeff:0xff197e)
    }
   }
   box(p.x,6.59,p.z,10,.25,.78,-p.a,0,0xffffff)
   continue
  }
  for(const side of [-1,1]){
   const p=position(site,d,side*(site.width+3.34)),q=position(site,d,side*(site.width+1.48))
   box(p.x,p.y+4.51,p.z,.145,9.2,.145,-p.a,0,0x192337)
   box(q.x,p.y+9.04,q.z,4.25,.145,.22,-p.a,0,0x283349)
   box(q.x,p.y+9.24,q.z,3.61,.59,.27,-p.a,0,0x122134)
   box(q.x,p.y+9.15,q.z,3.34,.32,.34,-p.a,0,0xfffceb)
   shine(q.x,p.y+9.15,q.z+.18,9,5,1,-p.a,0,lamp)
   if(night)box(p.x,p.y+3.85,p.z,.22,6,.22,-p.a,0,side<0?0x05bfff:0xff1761)
  }
 }
 shine()
}
async function mountains(scene,site,load,random){
 const [vista,pine,grass]=await Promise.all(['vista','pine','meadow'].map(n=>load('media/'+n+'.png')))
 const sky=mountainSky(scene,{id:'ridge'},vista)
 const trees=batch(scene,new T.MeshBasicMaterial({map:pine,alphaTest:.43,side:T.DoubleSide}),new T.PlaneGeometry())
 const path=Array.from({length:Math.ceil(site.lap/10)},(_,i)=>position(site,i*10))
 const vertices=[],uv=[],idx=[]
 // A continuous rolling hillside, hugging the edge but falling away at
 // exposed ridges. Nearest centerline controls grades near the hairpins.
 const N=156
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const x=i*10-495,z=j*10-1130
  let best=Infinity,p
  for(const q of path){
   const d=(q.x-x)**2+(q.z-z)**2
   if(d<best){p=q;best=d}
  }
  const dist=Math.sqrt(best)
  const ridge=Math.min(138,Math.max(0,dist-17))
  const y=p.y-1.4+ridge*(.115*Math.sin(x*.021)+.14*Math.cos(z*.024)-.06)-Math.max(0,dist-150)*.24
  vertices.push(x,y,z);uv.push(x/29,z/29)
  const k=i*N+j
  if(i&&j)idx.push(k-N-1,k-N,k,k-N-1,k,k-1)
  if(dist<19||dist>163||random()<.49||z< -120&&x<0&&x>-140)continue
  const h=8+random()*18,w=h*(.45+random()*.26),a=random()*PI
  for(const yaw of [a,a+PI/2])trees(x,y+h*.44-1,z,w,h,1,yaw,0,0xc8ddcf)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geo.setIndex(idx)
 mesh(scene,geo,new T.MeshBasicMaterial({map:grass,side:T.DoubleSide,color:0xaab890}))
 trees()
 return sky
}
export async function scenery(scene,site,random,glow){
 const rank=site.rank,night=rank===3,alpine=rank===2
 const loader=new T.TextureLoader()
 const load=async url=>{
  const tex=await loader.loadAsync(url)
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.anisotropy=4
  return tex
 }
 scene.fog=new T.FogExp2(night?0x19244c:alpine?0xabc8de:0xdc8284,night?.0031:alpine?.00265:.00236)
 scene.background=scene.fog.color
 studio(scene,rank)
 scene.add(new T.HemisphereLight(night?0xa8cfff:0xf2f6ff,night?0xf82579:0xe6a8a0,alpine?1.55:1.12))
 const sun=new T.DirectionalLight(night?0xb9e8ff:alpine?0xfff7e3:0xffc08e,night?2:alpine?2.38:2.45)
 sun.position.set(alpine?-.6:.24,alpine?.86:night?.63:.21,-1);scene.add(sun)
 const fill=new T.DirectionalLight(night?0xff3487:0xb7dfff,night?2.4:.8)
 fill.position.set(1,.34,.6);scene.add(fill)
 const box=batch(scene,basic(0xffffff))
 let sky,spin
 if(alpine)sky=await mountains(scene,site,load,random)
 else{
  if(!night){
   const skyMap=await load('f1/sunset.png')
   sky=mountainSky(scene,{id:'ridge'},skyMap)
   sky.material.uniforms.origin.value.set(.506,.197)
   spin=wheel(scene)
  }
  towers(scene,site,random,box)
  lighting(scene,site,box,glow)
  box(300,-6.8,-300,3500,1,3500,0,0,night?0x080b1c:0x57384c)
 }
 grandstands(scene,site,random,box)
 box()
 return (s,camera)=>{
  sky?.position.copy(camera.position)
  if(spin)spin.rotation.z=s.t*.024
 }
}
