// A key, its remap and a finger can own the same action simultaneously.
// Sample at the physics rate. Replays store the resulting axis, never the
// current settings or the time interval between browser frames.
export const precision=[.25,.4,.6]
export class Controls{
 sources=new Map()
 taps=new Map()
 axes=new Map()
 has(key){return !!this.sources.get(key)?.size}
 clear(){this.sources.clear();this.taps.clear();this.axes.clear()}
 change(key,on,source,cancel=false){
  let owners=this.sources.get(key)
  if(!owners)this.sources.set(key,owners=new Set())
  if(on){
   if(owners.has(source))return false
   owners.add(source)
   if(owners.size>1)return false
   if(key!=='Shift')this.taps.set(key,this.has('Shift'))
   return true
  }
  if(!owners.delete(source)||owners.size)return false
  if(cancel)this.taps.delete(key)
  return true
 }
 // Physical ownership is for the UI. The simulation must also see a key
 // that was pressed and released between two animation frames.
 sample(key){return this.has(key)||this.taps.has(key)}
 finishTick(){this.taps.clear()}
 axis(negative,positive,prefs){
  const l=this.sample(negative)
  const r=this.sample(positive)
  const sign=+r-l
  const key=sign<0?negative:positive
  const fine=this.has('Shift')||(!this.has(key)&&this.taps.get(key))
  this.taps.delete(positive);this.taps.delete(negative)
  const previous=this.axes.get(positive)||0
  const age=sign*previous>0?Math.min(Math.abs(previous)+1,22):1
  this.axes.set(positive,sign*age)
  const x=(age-1)/21
  const gain=prefs.curve?.3+.7*x*x*(3-2*x):1
  return Math.round(sign*gain*(fine?(precision[prefs.fine]??.4):1)*1000)/1000
 }
}
export function recordedAxis(actions,time,column=1){
 let lo=0,hi=actions.length
 const tick=Math.floor(time*120+1e-7)
 while(lo<hi){
  const mid=(lo+hi)>>1
  if(actions[mid][0]<=tick)lo=mid+1
  else hi=mid
 }
 return actions[lo-1]?.[column]||0
}
