import {detailSort} from '../detail-range.js'
import * as T from 'three'
import {center,road,hill,rough} from './ride.js'
import {clamp,lerp,smooth} from '../physics.js'
import {pinnacles} from '../highlands.js'

const {sin,cos,abs}=Math
export function mesh(scene,g,m){
 const o=new T.Mesh(g,m);scene.add(o);return o
}
export function canvasMap(w,h,draw){
 const canvas=document.createElement('canvas')
 canvas.width=w;canvas.height=h
 draw(canvas.getContext('2d'),w,h)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return map
}
// Wrapped noise, two worn lines and pebble highlights. This tile repeats
// along the track, while broad surface pigments are painted per station.
function dirt(random){
 const tex=canvasMap(768,1536,(c,w,h)=>{
  const pixels=c.createImageData(w,h),a=pixels.data
  const value=Float32Array.from({length:65536},()=>random()-.5)
  function noise(x,y,rows){
   const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j
   const l=(j%rows)*128+i,r=((j+1)%rows)*128+i
   return lerp(lerp(value[l],value[l+1],u),lerp(value[r],value[r+1],u),v)
  }
  for(let y=0;y<h;y++){
   const v=y/h
   const sway=.02*sin(v*6.283)+.008*cos(v*18.85)
   for(let x=0;x<w;x++){
    const u=x/w,k=(y*w+x)*4
    const fine=noise(u*121,v*248,248)
    const falloff=Math.min(abs(u-.28-sway),abs(u-.71-sway))
    const rut=1-smooth(.012,.085,falloff+.02*fine)
    const pebble=random()-.5
    const streak=noise(u*126,v*17,17)*31+noise(u*64,v*9,9)*29
    const val=205+noise(u*6,v*14,14)*32+noise(u*31,v*73,73)*36+
     streak+pebble*49+fine*41-rut*45-33*smooth(.38,.5,abs(u-.5))
    a[k]=val;a[k+1]=val-6-rut*5;a[k+2]=val-10-rut*12;a[k+3]=255
   }
  }
  c.putImageData(pixels,0,0)
  for(let i=0;i<28500;i++){
   const x=random()*w,y=random()*h,r=.4+random()**4*3
   c.fillStyle='rgba(50,22,15,.35)';c.fillRect(x,y,r*1.4,r*.94)
   c.fillStyle='rgba(255,248,223,.43)';c.fillRect(x,y-r*.35,r,r*.56)
  }
  for(let side of [-1,1])for(let i=0;i<128;i++){
   const v=i/128,x=w*(.5+side*.215+.02*sin(v*6.283)+.008*cos(v*18.85))
   c.fillStyle='rgba(31,12,4,.21)'
   for(let j=-1;j<=1;j++)c.fillRect(x+j*4,v*h+abs(j)*3,3,5)
  }
 })
 tex.wrapT=T.RepeatWrapping
 return tex
}

// Lateral ribbons share exactly the same shoulder vertices as the track.
function ribbon(scene,site,columns,material,sample){
 const positions=[],indices=[],colors=[],uv=[]
 for(let j=-32;j<=site.length+90;j++){
  for(let i=0;i<columns.length;i++){
   const x=columns[i],k=positions.length/3,n=columns.length
   const [height,u,v,tint]=sample(j,x)
   positions.push(center(site,j)+x,height,-j)
   uv.push(u,v);colors.push(tint.r,tint.g,tint.b)
   if(j>-32&&i)indices.push(k-n-1,k-n,k,k,k-1,k-n-1)
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices)
 for(const [key,data,size] of [['position',positions,3],['color',colors,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
 g.computeVertexNormals()
 return mesh(scene,g,material)
}
export function batch(scene,geo,material,detailQuality){
 const groups=new Map(),temp=new T.Object3D()
 return {
  put(x,y,z,w,h,d,color,ry=0,rx=0,rz=0){
   const sector=Math.floor(-z/175)
   if(!groups.has(sector))groups.set(sector,[])
   temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(rx,ry,rz,'YXZ');temp.updateMatrix()
   groups.get(sector).push([temp.matrix.clone(),new T.Color(color)])
  },
  finish(){
   for(const items of groups.values()){
    const instances=new T.InstancedMesh(geo,material,items.length)
    if(detailQuality!=null)Object.assign(instances.userData,detailSort(items,scene.fog.density,detailQuality))
    items.forEach(([matrix,tint],i)=>{instances.setMatrixAt(i,matrix);instances.setColorAt(i,tint)})
    scene.add(instances)
   }
  }
 }
}
function grass(random){
 const vertices=[]
 for(let j=0;j<13;j++){
  const x=random()-.5,z=random()-.5,h=.24+.76*random()
  vertices.push(x-.06,0,z,x+.06,0,z,x*1.55,h,z*1.45)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals()
 return g
}
export function terrain(scene,site,textures,random,quality){
 const {soil,stone,pine,water}=textures
 const dry=site.id==='badlands',snow=site.id==='summit',w=site.width
 const waterY=-site.drop-(snow?14:5)
 const track=new T.Color(dry?0xff9f56:snow?0xcfb8a1:0xe2a16a)
 const soft=new T.Color(dry?0xffda92:snow?0x8e96a6:0x865f48)
 const cols=Array.from({length:17},(_,i)=>w*(i/8-1))
 ribbon(scene,site,cols,new T.MeshLambertMaterial({map:dirt(random),vertexColors:true}), (d,x)=>{
   const pigment=(rough(site,d)?soft:track).clone().multiplyScalar(1+.09*sin(.149*d+.62*x)+.08*sin(x*.4-d*.053)+random()*.06)
   return [road(site,d,x),.5+x/(2*w),d/21,pigment]
 })
 function surface(d,x){
   const a=abs(x)-w
   const foot=road(site,d,Math.sign(x)*w)
   const ridge=sin(.027*d-.12*x)+.52*sin(.057*d+x*.29)+.22*cos(.31*d+.45*x)
   const wind=sin(.012*d+.025*x)+.43*sin(d*.025-x*.047)
   const bank=.34*smooth(0,1.3,a)+ridge*Math.min(.13*a,3.5)
   const cliff=x<0&&!dry
   let height=bank+Math.min(7,a*.28)*wind
   if(cliff){
    const ridgeWidth=snow?3:7+4*sin(d*.017)
    height=height*.43-Math.min(19,a*.28)
    height-=smooth(ridgeWidth,63,a)*(snow?90:45)
    if(snow)height-=smooth(57,204,a)*213
   }else if(!dry){
    height+=smooth(2,74,a)*(23+wind*11)+smooth(45,270,a)*(40+wind*49)
   }else if(x<0)height=.43*height-smooth(3,68,a)*(18+wind*5)
   else height+=smooth(4,84,a)*(11+wind*8)
   return lerp(foot,hill(site,d),smooth(0,11,a))+height
 }
 const edges=[0,.55,1.3,2,3.4,5,7,9,12,15,19,23,29,37,47,60,78,99,130,174,218,275,340]
 for(const side of [-1,1]){
  const offsets=edges.map(a=>side*(a+w)).sort((a,b)=>a-b)
  ribbon(scene,site,offsets,new T.MeshLambertMaterial({map:soil,vertexColors:true}), (d,x)=>{
    const a=abs(x)-w,y=surface(d,x)
    const color=new T.Color(dry?0xf59052:snow?0xb1c6d7:0xdbff9c)
    const tint=sin(d*.078+.51*x)+sin(d*.17-x*.671)
    if(!dry&&!snow)color.lerp(new T.Color(0x416450),.38+.26*tint)
    if(snow){
     const snowline=smooth(1,6,.105*a+2.6*tint+1.7*sin(.03*d))
     color.lerp(new T.Color(0xdbeaff),snowline).multiplyScalar(1.33+snowline*5)
    }
    color.multiplyScalar(1+.17*tint+.17*random()).lerp(new T.Color(dry?0xb56136:0x96633d),1-smooth(0,1.7,a))
    return [y,x/(dry?32:15),d/(dry?32:15),color]
  })
 }
 if(!dry){
  const lake=mesh(scene,new T.PlaneGeometry(900,site.length+950),new T.MeshBasicMaterial({map:water,color:snow?0x2ca5ff:0x41ffff}))
  lake.rotation.x=-Math.PI/2;lake.position.set(-241,waterY,-site.length/2)
  water.repeat.set(10,52)
  lake.userData.level=waterY
  lake.material.userData.sunWater=true
  lake.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 lakePos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nlakePos=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 lakePos;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     {
     float ripple=texture2D(map,vMapUv).g;
     float glint=texture2D(map,vMapUv*vec2(1.7,5.1)+ripple*.06).g;
     vec3 aqua=mix(vec3(.001,.052,.098),vec3(.006,.382,.415),.47+.32*sin(lakePos.z*.021)+ripple*.45);
     diffuseColor.rgb=aqua+
        vec3(.75,.85,.9)*smoothstep(.46,.76,glint+.13*ripple)*.36;
     }
    `)
  }
  // Keep the shoreline irregular below the panorama. Tree groups on its
  // crests give the player a scale reference in side views over the lake.
  function shore(d,x){
   const across=-x+29*sin(.024*d)+42*sin(.013*d)+11*cos(.061*d)
   const uplift=1+.28*sin(.022*d+.048*x)+.26*sin(.064*d-.013*x)+.21*cos(d*.043+.044*x)
   const crag=2.1*sin(.173*d+.259*x)+1.4*sin(.347*d-.245*x)
   return waterY-13+smooth(158,375,across)*(snow?72:31)*uplift+crag
  }
  const ridges=Array.from({length:44},(_,i)=>-542+i*10)
  ribbon(scene,site,ridges,new T.MeshLambertMaterial({map:stone,vertexColors:true}),(d,x)=>{
   const h=shore(d,x)
   const col=new T.Color(snow?0x718998:0x43634a)
   if(snow)col.multiplyScalar(1+2*smooth(45,96,h-waterY))
   return [h,x/26,d/26,col]
  })
  const woods=batch(scene,new T.PlaneGeometry(),new T.MeshBasicMaterial({map:pine,alphaTest:.34,side:T.DoubleSide}))
  for(let j=-22;j<site.length+62;j++){
   for(let i=0;i<3+quality;i++){
    const d=j+random(),x=-170-random()*265,y=shore(d,x)
    if(y<=waterY||y>waterY+42)continue
    const h=7+12*random()
    woods.put(center(site,d)+x,y+h*.32,-d,h*.79,h,1,random()<.23?0xf4ae57:0x85c4ad,-1.2)
   }
  }
  woods.finish()
 }else{
  const spires=[]
  for(const sign of [-1,1])for(let d=10;d<site.length+450;d+=62+random()*190){
   const x=sign*(117+random()*155)
   for(let k=0;k<4;k++)spires.push([x+40*random(),hill(site,d)-24,-d+63*random(),9+random()*22,40+random()*61])
  }
  pinnacles(scene,stone,spires)
 }
 const rocks=batch(scene,new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial({map:stone}),quality)
 const tufts=batch(scene,grass(random),new T.MeshLambertMaterial({side:T.DoubleSide}),quality)
 const forest=pine&&batch(scene,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:pine,alphaTest:.48,side:T.DoubleSide}))
 const density=[.6,.9,1.2][quality]
 for(let j=-24;j<site.length+82;j++)for(const side of [-1,1]){
  for(let i=0;i<6*density;i++){
   const dist=random()**2*17+.16,d=j+random(),x=side*(w+dist),y=surface(d,x),u=center(site,d)+x
   const r=.07+random()**3*Math.min(1.6,dist*.18)
   if(i<2||snow){
    rocks.put(u,y-r*.17,-d,r*1.2,r*(.54+random()),r, dry?0xffc48f:0xa9a6a1,random()*6,random())
    if(snow&&dist>5&&r>.44)rocks.put(u,y+r*.44,-d,r,r*.47,r,0xf6fdff,random()*4)
   }
   const h=(.21+random()*.58)*(dry?.73:1)
   if(!snow||random()<.24)tufts.put(u,y-.09,-d,h,h,h,dry?0xe6a040:random()<.4?0xe2b438:0x83a624,random()*6)
  }
  if(forest&&random()<(snow?.42:1)){
   for(let k=0;k<(snow?2:5)*density;k++){
    const d=j+random(),a=2+random()**1.5*92,x=side*(w+a),y=surface(d,x)
    if(y<waterY||side<0&&(snow||cos(d*.029)>-.36||site.jumps.some(j=>d>j-5&&d<j+80)))continue
    const h=4+random()*13,tint=random()<(snow?.05:.35)?new T.Color(0xffa70d).multiplyScalar(1.7):0x97b6a0
    for(let q=0;q<2;q++)forest.put(center(site,d)+x,y+h*.43,-d,h*.63,h,1,tint,q*Math.PI/2+d)
   }
  }
 }
 forest?.finish();rocks.finish();tufts.finish()
}
