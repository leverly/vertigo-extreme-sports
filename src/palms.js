import * as T from 'three'

// A tapered, leaning trunk and folded fronds. Unit height for instancing on
// both the lagoon shoreline and the much smaller marina roof gardens.
export function palm(distant=false){
 const segments=distant?2:5,sides=distant?3:6
 const pos=[],rgb=[],idx=[]
 const vertex=(x,y,z,hex,gain=1)=>{
   const c=new T.Color(hex).multiplyScalar(gain)
   pos.push(x,y,z);rgb.push(c.r,c.g,c.b)
   return pos.length/3-1
 }
 for(let j=0;j<=segments;j++){
   const t=j/segments,r=.019-.01*t
   for(let i=0;i<sides;i++){
     const a=Math.PI*2*i/sides
     const k=vertex(.094*t*t+r*Math.cos(a),t*.83,r*Math.sin(a),0x996245,.74+t*.46)
     const next=i===sides-1?k-sides+1:k+1
     if(j)idx.push(k-sides,k,next,next,next-sides,k-sides)
   }
 }
 for(let j=0;j<13;j++){
   const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a),lift=j/12
   for(let i=0;i<=segments;i++){
     const t=i/segments,r=t*(.49-.18*lift)
     const y=.83+t*(.31+lift*.43)-t*t*.55
     const w=(.005+.083*Math.sin(t*Math.PI)**.68)*(i%2?.81:1)
     const shade=j%3===0?0xb4d739:j%3===1?0x509930:0x20884c
     if(distant){
       // Retain the midrib arch and tip of every frond in five vertices.
       if(i!==1){
         const k=vertex(.094+dx*r,y,dz*r,shade,.53+.6*t)
         if(i===2)idx.push(k-3,k,k-2,k-2,k,k-1)
       }else{
         for(let side=-1;side<=1;side++)vertex(.094+dx*r-dz*side*.1,y-Math.abs(side)*.045,dz*r+dx*side*.1,shade,.83+.15*side)
         const k=pos.length/3-1
         idx.push(k-3,k-2,k-1,k-3,k-1,k)
       }
       continue
     }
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
