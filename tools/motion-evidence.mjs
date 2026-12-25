// Measure only display sampling error, excluding GPU time and input latency.
// Use an independently advanced trajectory and interpolate its position
// between adjacent 120 Hz ticks. Live rendering cannot see the next input.
import {trials} from './tryouts.mjs'
import {dt,lerp} from '../src/physics.js'
import {liveFrame} from '../src/frame-sampling.js'
import {snapshot} from '../src/training.js'
import clips from '../src/tryouts.json' with {type:'json'}
import {writeFile,mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'

const dimensions=[['x','y','z'],['x','y','z'],['x','y','z'],['x','d'],['offset','d'],['offset','d'],['offset','d'],['d'],[],['x','d'],['x','d'],['d']]
const square=(a,b)=>Math.pow(a-b,2)
function measure(id,site,start,step,clip,hz){
 let j=-1,total=0,initial=0,final=0,peak=0,stopped=0
 const body=start(site)
 let input,previousTime=body.t
 for(let f=1;f/hz<clip.stop*dt;f++){
  const time=f/hz
  while(body.n<Math.floor(time/dt+1e-8)){
   if(clip.actions[j+1]?.[0]===body.n)input=clip.actions[++j]
   step(body,...input.slice(1))
  }
  const alpha=Math.max(0,(time-body.t)/dt)
  const exact=snapshot(body)
  const control=clip.actions[j+1]?.[0]===body.n?clip.actions[j+1]:input||clip.actions[0]
  step(exact,...control.slice(1))
  // Ignore teleports rather than treating a checkpoint reset as velocity.
  if(body.d>exact.d||body.floor!==exact.floor||!!body.reset!==!!exact.reset)continue
  const drawn=liveFrame(id,body,time-body.t,input)
  if(drawn.t===previousTime)stopped++
  previousTime=drawn.t
  let err=0
  for(const k of dimensions[id]){
   const ref=lerp(body[k],exact[k],alpha)
   initial+=square(body[k],ref)
   err+=square(drawn[k],ref)
  }
  final+=err;peak=Math.max(peak,err);total++
 }
 const mm=x=>Math.round(Math.sqrt(x)*10000)/10
 assert.ok(Number.isFinite(initial+final)&&final<=initial+1e-7,site.name)
 return {hz,n:total,initialMM:mm(initial/total),updatedMM:mm(final/total),peakMM:mm(peak),stopped}
}
const rows=[]
for(const [id,sites,start,step] of trials){
 for(const [i,site] of sites.entries()){
  const key=id+'-'+i,clip=clips[key]
  assert.equal(clip.route,site.id)
  const rates=[60,90,120,144,165].map(hz=>measure(id,site,start,step,clip,hz))
  rows.push({key,site:site.name,seconds:clip.stop*dt,axes:dimensions[id],rates})
  console.log(key,site.name,'144 Hz',rates[3].initialMM,'→',rates[3].updatedMM,'mm')
 }
}
await mkdir('qa/viewport',{recursive:true})
await writeFile('qa/viewport/sampling.json',JSON.stringify(rows,null,2)+'\n')
