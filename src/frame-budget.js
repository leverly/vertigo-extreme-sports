// CSS and controls stay at native resolution. Only the WebGL buffer scales.
// Deliberately ignore initial shader compilation, idle screens and long sleeps.
const scales=[1,.89,.78]
export class FrameBudget {
 constructor(){this.reset(false)}
 reset(active){
  this.active=active
  this.level=0
  this.lastFps=0
  this.recovery=4
  this.settle()
 }
 settle(){
  this.warmup=10
  this.good=this.bad=this.count=this.slow=this.sum=0
 }
 get scale(){return scales[this.level]}
 observe(seconds){
  if(!(seconds>0&&seconds<.2)){this.settle();return false}
  if(this.warmup>0){this.warmup--;return false}
  this.count++
  this.sum+=seconds
  if(seconds>.022)this.slow++
  if(this.sum<.75||this.count<12)return false
  const fps=this.count/this.sum
  this.lastFps=Math.round(fps)
  // A few stalls (a GC pause, tab switch or screenshot) must not blur play.
  this.bad=(fps<47&&this.slow>=.28*this.count)?this.bad+1:0
  this.good=(fps>55&&this.slow<=.06*this.count)?this.good+1:0
  this.count=this.sum=this.slow=0
  if(!this.active)return false
  if(this.bad>=2&&this.level<scales.length-1)this.level++
  else if(this.good>=this.recovery&&this.level>0){
   this.level--
   // On devices hovering at the boundary, try the next upgrade less often.
   this.recovery=Math.min(this.recovery*2,20)
  }else return false
  this.settle()
  return true
 }
}

export function bufferRatio(width,height,dpr,quality,scale=1){
 const area=Math.max(1,width*height)
 const native=Math.min(dpr,Math.sqrt([1.1e6,2.5e6,5.5e6][quality]/area))
 // Small displays must never fall below the original size or the equivalent
 // of 1280 x 720 pixels, whichever is smaller.
 return Math.min(native,Math.max(native*scale,Math.sqrt(921600/area)))
}
