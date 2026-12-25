// Fine roadside geometry only. The bake, trees, obstacles and all route
// markers retain their complete geometry. Track station is world -Z.
export function detailRange(scene){
 const sectors=scene.children.filter(o=>o.userData.detailStarts)
 for(const o of sectors)o.computeBoundingSphere()
 return camera=>{
  // Use a conservative bound even when looking back up the course. When
  // seeking a replay the count is reconstructed, never advanced in place.
  const d=-camera.position.z
  for(const o of sectors){
   const {detailStarts,detailEnd}=o.userData
   o.count=visibleCount(detailStarts,d,detailEnd)
   o.visible=o.count>0
  }
 }
}
export function visibleCount(starts,station,end){
 if(station>end||station<starts[0])return 0
 let lo=0,hi=starts.length
 while(lo<hi){
  const m=(lo+hi)>>>1
  if(starts[m]>station)hi=m
  else lo=m+1
 }
 return lo
}
export function detailSort(items,density,quality){
 const far=2.22/density
 const scale=[285,485,780][quality]
 let end=-Infinity
 for(const item of items){
  const matrix=item[0],d=-matrix.elements[14]
  const range=Math.min(far,Math.max(105,scale*matrix.getMaxScaleOnAxis()))
  item[2]=d-range
  end=Math.max(end,d+range)
 }
 items.sort((a,b)=>a[2]-b[2])
 return {detailStarts:Float32Array.from(items,v=>v[2]),detailEnd:end}
}
