// Fractional display between 120 Hz simulation ticks. The working copy never
// enters high scores, the input log, the audio engine or the next physics step.
import {dt,lerp,clamp,advance} from './physics.js'
import {flyStep} from './flight.js'
import {descend} from './skydive/drop.js'
import {walkStep} from './highwire/walk.js'
import {runStep} from './parkour/run.js'
import {rideStep} from './moto/ride.js'
import {motionKeys} from './moto/dynamics.js'
import {snowboardStep} from './snowboard/run.js'
import {raceStep} from './f1/race.js'
import {surfStep} from './surf/swell.js'
import {paddleStep} from './kayak/paddle.js'
import {raceStep as jetStep} from './jetski/race.js'
import {snapshot} from './training.js'

const step={0:advance,1:flyStep,2:descend,3:runStep,4:rideStep,5:snowboardStep,6:raceStep,7:surfStep,9:jetStep,10:paddleStep,11:walkStep}
const common=['driftX','t','x','y','z','d','vx','vy','vz','v','speed','height','load','wind','yaw','tuck','roll','rate','pitch','steer','offset','impact']
const extra={
 0:['stretch','turn','tuck','spin'],
 1:['gamma','yaw','opening','command','flare','agl'],
 2:['opening','flare','dist'],
 3:['steps','slide'],
 4:['air','trim',...motionKeys],
 5:['air','edge','grab','brake','yaw'],
 6:['boostLens','rpm','spin','draft','slip'],
 7:['lane','turn','wipe','danger','duck'],
 9:['air','grip','rivalX','rivalD','rivalV','boost'],
 10:['stroke','energy','dx','brace','surge','heel','flow'],
 11:['pole','fast','gust','alarm','steps']
}
const keys=Object.fromEntries(Object.entries(extra).map(([k,list])=>[k,[...new Set([...common,...list])]]))
const spinIds=new Set([2,5,9])
const arc=(a,b,k,u)=>{
 const delta=b[k]-a[k]
 return a[k]+Math.atan2(Math.sin(delta),Math.cos(delta))*u
}

// Cut on contact discontinuities. A respawn or a change of local floor
// coordinates must never produce a one-frame flight through solid scenery.
export function betweenTicks(id,a,b,fraction){
 if(!b||a.end||b.end||a.site!==b.site||b.n!==a.n+1||fraction<=1e-7||
    b.d<a.d||a.floor!==b.floor||!!a.reset!==!!b.reset||a.faults!==b.faults||
    a.bails!==b.bails||a.move!==b.move||a.opened!==b.opened)return a
 const u=clamp(fraction),out={...a}
 for(const k of keys[id]){
  if(Number.isFinite(a[k])&&Number.isFinite(b[k]))out[k]=lerp(a[k],b[k],u)
 }
 if(spinIds.has(id))out.spin=arc(a,b,'spin',u)
 if(id===9)out.pitch=arc(a,b,'pitch',u)
 if(id===6)out.rivals=a.rivals.map((r,i)=>{
   const to=b.rivals[i]
   return {...r,d:lerp(r.d,to.d,u),offset:lerp(r.offset,to.offset,u)}
 })
 return out
}

export function liveFrame(id,state,lag,input){
 if(!input||state.end||lag<=1e-7)return state
 const [,a,b,c,d]=input
 const preview=snapshot(state)
 // Only ERS and the jet's flip are held on channel 3. A jump, paddle brace
 // or parachute deployment is a one-shot and must never be issued twice.
 step[id](preview,a,b,id===6||id===9?c:0,d)
 return betweenTicks(id,state,preview,lag/dt)
}
