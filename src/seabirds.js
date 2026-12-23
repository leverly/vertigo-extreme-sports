import * as T from 'three'

// Small silhouette flock. The two joints of each wing beat with a phase
// delay, with long glides between strokes. No dependence on render cadence.
export function seabirds(scene,flocks){
 const birds=[]
 for(const [cx,cy,cz,radius,count] of flocks){
   for(let i=0;i<count;i++)birds.push({cx,cy:cy+Math.sin(i*4)*2,cz:cz+i*1.65,r:radius+i*.63,phase:cz+i*.21})
 }
 const p=new T.BufferAttribute(new Float32Array(birds.length*12*3),3)
 const g=new T.BufferGeometry(),idx=[]
 for(let k=0;k<p.count;k+=6)idx.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4,k+3,k+5,k+4)
 g.setIndex(idx)
 g.setAttribute('position',p.setUsage(T.DynamicDrawUsage))
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({color:0x1a2730,side:T.DoubleSide}))
 mesh.frustumCulled=false
 scene.add(mesh)
 return t=>{
   let k=0
   for(const {cx,cy,cz,r,phase} of birds){
     const a=phase+t*6.4/r,dx=Math.cos(a),dz=Math.sin(a)
     const flap=Math.max(0,Math.sin(t*1.14+phase*5))
     const b=t*13+phase*18
     const x=cx+r*dx,y=cy+Math.sin(.77*t+phase),z=cz+r*dz
     for(const side of [-1,1]){
       const joint=.23+.24*flap*Math.sin(b)-.11*side
       const tip=.19+.59*flap*Math.sin(b-.66)-.2*side
       for(let j=0;j<3;j++){
         const u=side*(j===0?0:j===1?.56:1.19)
         const height=y+(j===0?0:j===1?joint:tip)
         const ahead=j===0?.18:j===1?.23:-.11,back=j===0?-.32:j===1?-.095:-.17
         p.setXYZ(k++,x+dx*u-dz*ahead,height,z+dz*u+dx*ahead)
         p.setXYZ(k++,x+dx*u-dz*back,height,z+dz*u+dx*back)
       }
     }
   }
   p.needsUpdate=true
 }
}
