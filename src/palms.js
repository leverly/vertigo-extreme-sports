import * as T from 'three'

// A tapered, leaning trunk and folded fronds. Unit height for instancing on
// both the lagoon shoreline and the much smaller marina roof gardens.
export function palm(){
 const pos=[],rgb=[],idx=[]
 const vertex=(x,y,z,hex,gain=1)=>{
   const c=new T.Color(hex).multiplyScalar(gain)
   pos.push(x,y,z);rgb.push(c.r,c.g,c.b)
   return pos.length/3-1
 }
 for(let j=0;j<=5;j++){
   const t=j/5,r=.019-.01*t
   for(let i=0;i<6;i++){
     const a=Math.PI*i/3
     const k=vertex(.094*t*t+r*Math.cos(a),t*.83,r*Math.sin(a),0x996245,.74+t*.46)
     const next=i===5?k-5:k+1
     if(j)idx.push(k-6,k,next,next,next-6,k-6)
   }
 }
 for(let j=0;j<13;j++){
   const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),lift=j/12
   for(let i=0;i<=5;i++){
     const t=i/5,r=t*(.49-.18*lift)
     const y=.83+t*(.31+lift*.43)-t*t*.55
     const w=(.005+.083*Math.sin(t*Math.PI)**.68)*(i%2?.81:1)
     const shade=j%3===0?0xb4d739:j%3===1?0x509930:0x20884c
     for(let side=-1;side<=1;side++){
       const k=vertex(.094+dx*r-dz*side*w,y-Math.abs(side)*w*.52,dz*r+dx*side*w,shade,.53+.6*t+.15*side)
       if(i&&side>-1)idx.push(k-4,k-1,k,k,k-3,k-4)
     }
   }
 }
 const geo=new T.BufferGeometry()
 geo.setIndex(idx)
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.computeVertexNormals()
 return geo
}
