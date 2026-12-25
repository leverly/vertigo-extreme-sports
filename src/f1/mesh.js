import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const standard=(color,metalness=.1,roughness=.58)=>new T.MeshStandardMaterial({color,metalness,roughness})
export const basic=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
export function mesh(p,g,m,x=0,y=0,z=0){
 const o=new T.Mesh(g,m)
 p.add(o);o.position.set(x,y,z);return o
}
export function canvas(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 return tex
}
export function label(text,background='#121723',ink='#fff',aspect=6){
 const tex=canvas(1024,Math.round(1024/aspect),(g,w,h)=>{
  g.fillStyle=background;g.fillRect(0,0,w,h)
  g.fillStyle=ink;g.font='italic 900 '+Math.floor(h*.8)+'px Inter, sans-serif'
  g.textBaseline='middle';g.textAlign='center';g.fillText(text,w/2,h*.56,w*.91)
 })
 return new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
}
export function bake(root){
 const batches=new Map()
 for(const obj of [...root.children]){
  if(!obj.isMesh)continue
  if(!batches.has(obj.material))batches.set(obj.material,[])
  obj.updateMatrix()
  const geo=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry.clone()
  if(!geo.attributes.uv)geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2))
  batches.get(obj.material).push(geo.applyMatrix4(obj.matrix))
  root.remove(obj)
 }
 for(const [mat,list] of batches)mesh(root,mergeGeometries(list),mat)
}
export function haloMap(){
 return canvas(128,128,g=>{
  const r=g.createRadialGradient(64,64,0,64,64,64)
  for(const [x,c] of [[0,'#fff'],[.09,'#ffffffcf'],[.32,'#ffffff46'],[1,'#ffffff00']])r.addColorStop(x,c)
  g.fillStyle=r;g.fillRect(0,0,128,128)
 })
}
export function studio(scene,rank){
 // Long light banks, coloured sky and dark ground seen in the clearcoat.
 const env=canvas(1024,512,(g,w,h)=>{
  const sky=g.createLinearGradient(0,0,0,512)
  sky.addColorStop(0,rank===3?'#2d3861':'#608ace')
  sky.addColorStop(.46,rank===1?'#ffcca4':rank===2?'#eaf9ff':'#7e8de0')
  sky.addColorStop(.51,'#242532');sky.addColorStop(1,'#12111b')
  g.fillStyle=sky;g.fillRect(0,0,w,h)
  for(let i=0;i<24;i++){
   g.fillStyle='#12182d';g.fillRect(i*43,198+(i%5)*9,34,74)
   g.fillStyle=i%3===1?(rank===3?'#1fe9ff':'#ffc27c'):'#fff'
   g.fillRect(i*43,183,36,8);g.fillRect(i*43,237,40,4)
  }
  for(let i=0;i<4;i++){g.fillStyle='white';g.fillRect(256*i,80,162,18)}
 })
 env.mapping=T.EquirectangularReflectionMapping
 scene.environment=env;scene.environmentIntensity=rank===2?1.02:.82
}
