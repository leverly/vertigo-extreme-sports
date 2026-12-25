// The swell is a permanent indexed triangle grid. Its neighbours, UVs and
// winding never change. Accumulate the same area-weighted face normals as
// BufferGeometry.computeVertexNormals without per-vertex JS object access.
export function waveNormals(geometry){
 const {normal,position}=geometry.attributes
 const n=normal.array,p=position.array,index=geometry.index.array
 n.fill(0)
 for(let i=0;i<index.length;i+=3){
  const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3
  const x=p[c]-p[b],y=p[c+1]-p[b+1],z=p[c+2]-p[b+2]
  const u=p[a]-p[b],v=p[a+1]-p[b+1],w=p[a+2]-p[b+2]
  const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
  n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz
  n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz
  n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz
 }
 for(let j=0;j<n.length;j+=3){
  const x=n[j],y=n[j+1],z=n[j+2]
  const r=1/(Math.sqrt(x*x+y*y+z*z)||1)
  n[j]=x*r;n[j+1]=y*r;n[j+2]=z*r
 }
 normal.needsUpdate=true
}
