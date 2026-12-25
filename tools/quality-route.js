// Build-only entry. Drive the shipping 120 Hz simulation with ordinary inputs.
// Times are in seconds, from launch. Keep the same route in both builds.
import {World} from '../src/world.js'
import {sites,jump,advance} from '../src/physics.js'
import {routes,fly,flyStep} from '../src/flight.js'
import {zones,drop,descend} from '../src/skydive/drop.js'
import {wires,walk,walkStep} from '../src/highwire/walk.js'
import {streets,run,runStep} from '../src/parkour/run.js'
import {trails,ride,rideStep} from '../src/moto/ride.js'
import {slopes,board,snowboardStep} from '../src/snowboard/run.js'
import {circuits} from '../src/f1/circuits.js'
import {race,raceStep} from '../src/f1/race.js'
import {breaks,surf,surfStep} from '../src/surf/swell.js'
import {passages,launchKayak,paddleStep} from '../src/kayak/paddle.js'
import {seas,race as jet,raceStep as jetStep} from '../src/jetski/race.js'
import {controls} from './fly-course.mjs'
import {crossing} from './highwire-driver.mjs'
import {play} from './parkour-driver.mjs'
import {driveStage} from './moto-driver.mjs'
import {rideSnow} from './snowboard-driver.mjs'
import {driveGP} from './f1-driver.mjs'
import {rideWave} from './surf-driver.mjs'
import {crossPassage} from './kayak-driver.mjs'
import {chase} from './jetski-driver.mjs'
const runs=[
 ['bungee',sites,s=>jump(s,.77),advance,null,[2.3,2,2.65]],
 ['wingsuit',routes,fly,flyStep,null,[2.65,3.24,3.11]],
 ['skydive',zones,drop,descend,null,[2.45,2.6,2.8]],
 ['highwire',wires,walk,walkStep,crossing,[10,11,9]],
 ['parkour',streets,run,runStep,play,[7.18,7,4.93]],
 ['moto',trails,ride,rideStep,driveStage,[6.13,5.57,6.24]],
 ['snowboard',slopes,board,snowboardStep,rideSnow,[11.93,9.43,8.4]],
 ['f1',circuits,race,raceStep,driveGP,[4.8,6.1,5.3]],
 ['surf',breaks,surf,surfStep,rideWave,[5.4,7,6]],
 ['kayak',passages,launchKayak,paddleStep,crossPassage,[11.5,8,10]],
 ['jetski',seas,jet,jetStep,chase,[5.86,6.88,4.25]]
]
const world=new World(document.querySelector('canvas')),r=world.renderer
const gl=r.getContext()
window.routes=runs.flatMap(([sport,list,,,,times])=>list.map(({id,name},i)=>({sport,id,name,i,tick:Math.round(times[i]*120)})))
let s,step,index,actions,input,route,quality
function advanceTo(n){
 while(s.n<n&&!s.end){
  if(route.sport==='bungee')input=[s.t<.35?1:0,false]
  else if(route.sport==='skydive')input=[s.t>2.1&&s.t<2.7?1:0,0,s.n===412?2:0]
  else if(route.sport==='wingsuit'){if(s.n%18===0)input=controls(s)}
  else if(actions[index]?.[0]===s.n)input=actions[index++].slice(1)
  world.trace?.buffer.write(s)
  step(s,...input)
 }
}
function draw(cam=0,motion=true){
 r.info.reset()
 world.draw(s,cam,s.t,0,motion,0,1/120)
 if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('WebGL failed: '+route.id)
}
window.start=async (row,q)=>{
 route=row;quality=q
 const [,list,create,simulate,driver]=runs.find(a=>a[0]===row.sport)
 const site=list[row.i]
 actions=driver?.(site).actions;step=simulate;index=0;input=[];s=create(site)
 const start=performance.now()
 await world.load(site,{quality})
 r.info.autoReset=false
 draw()
 return Math.round(performance.now()-start)
}
const raf=()=>new Promise(resolve=>requestAnimationFrame(resolve))
window.capture=async (bench,views)=>{
 const frames=[],times=[]
 const n=route.tick
 // Warm shaders and allow stateful trails to fill.
 for(let k=0;k<24;k++){
  advanceTo(n-48+2*k)
  draw()
  if(bench)await raf()
 }
 advanceTo(n)
 if(s.end)throw Error('Route ended before sample: '+route.id)
 for(const view of views){
  draw(view)
  frames.push(r.domElement.toDataURL('image/png').split(',')[1])
 }
 draw()
 const {calls,triangles}=r.info.render
 const {textures,geometries}=r.info.memory
 const stats={calls,triangles,textures,geometries,width:gl.drawingBufferWidth,height:gl.drawingBufferHeight}
 if(bench){
  let last=await raf()
  for(let j=0;j<120;j++){
   advanceTo(n+2*j);draw()
   const now=await raf()
   times.push(now-last);last=now
  }
  times.sort((a,b)=>a-b)
  Object.assign(stats,{ms50:+times[60].toFixed(2),ms95:+times[114].toFixed(2),over33:times.filter(t=>t>33.5).length})
 }
 return {frames,stats}
}

// A four-second take per discipline at normal speed. One camera throughout,
// sampled exactly every fourth simulation tick. No HUD, generated tween or
// visual effects outside the game's own draw. Save input traces for parity.
const startTicks={ridge:180,sky:168,lagoon:252,towers:828,port:480,timber:510,
 powder:1182,marina:672,jade:464,swell:1080,motu:459}
window.take=(from,count)=>{
 const frames=[],inputs=[]
 for(let i=from;i<from+count;i++){
  const tick=startTicks[route.id]+i*4
  advanceTo(tick)
  if(s.n!==tick)throw Error('Short take at '+tick)
  draw()
  frames.push(r.domElement.toDataURL('image/jpeg',.95).split(',')[1])
  inputs.push([tick,...input])
 }
 return {frames,inputs}
}
