import test from 'node:test'
import assert from 'node:assert/strict'
import {trails,ride,rideStep,rideScore,road,center,rough} from '../src/moto/ride.js'
import {driveStage} from '../tools/moto-driver.mjs'

const [timber,badlands,summit]=trails
function run(s,ticks,a=0,b=1){
 for(let i=0;i<ticks;i++)rideStep(s,a,b)
 return s
}
test('throttle, coasting, braking, steering and tyre grip respond independently',()=>{
 const idle=run(ride(timber),120,0,0)
 assert.equal(idle.d,0)
 const moving=run(ride(timber),180)
 assert.ok(moving.speed>25)
 const coast=run({...moving},40,0,0)
 const brake=run({...moving},40,0,-1)
 assert.ok(brake.v<coast.v&&coast.v<moving.v)
 const right=run({...moving},40,1),left=run({...moving},40,-1)
 assert.ok(right.offset>left.offset&&right.roll>left.roll)
 const plain={...timber,rough:[]},mud={...timber,rough:[0]}
 assert.ok(rough(mud,8))
 assert.ok(run(ride(mud),160).v<run(ride(plain),160).v)
})
test('preload works only at the lip, flight is ballistic and trim matters',()=>{
 const s=ride(timber)
 while(s.d<72)rideStep(s,0,1)
 rideStep(s,0,1,true);assert.equal(s.boost,false)
 while(s.d<84)rideStep(s,0,1)
 const plain={...s}
 rideStep(s,0,1,true);assert.equal(s.boost,true)
 while(!s.air&&s.next===0)rideStep(s,0,1)
 while(!plain.air&&plain.next===0)rideStep(plain,0,1)
 assert.ok(s.air&&plain.air&&s.vy>plain.vy+1)
 const rise=run({...s},36,0,-1),dive=run({...s},36,0,1)
 assert.ok(Math.abs(rise.vy-(s.vy-9.81*.3))<1e-9)
 assert.ok(rise.pitch>dive.pitch&&rise.y>road(timber,rise.d,rise.offset))
 while(dive.air)rideStep(dive,0,1)
 while(s.air)rideStep(s,0,0)
 assert.equal(s.clean,1)
 assert.equal(dive.clean,0)
 assert.ok(s.v>dive.v)
})
test('roadside and barrier recoveries cost time and leave a free lane',()=>{
 const s=run(ride(timber),240,1)
 assert.equal(s.faults,1)
 const t=s.t
 while(s.reset)rideStep(s,0,1)
 assert.ok(s.t>t&&Math.abs(s.offset)<.2)
 const [d,side]=timber.gates[0]
 const hit={...ride(timber),d:d-.08,v:15,next:1}
 rideStep(hit,0,1)
 assert.equal(hit.faults,1)
 assert.equal(hit.v,0)
 while(hit.reset)rideStep(hit,0,1)
 assert.ok(hit.offset*side>1.3)
 assert.equal(hit.gate,1)
 assert.equal(hit.cleared,0)
 assert.ok(run(hit,80).d>d)
})
test('idle attempts expire, and throttle alone misses the two harder time limits',()=>{
 for(const site of trails){
  const s=run(ride(site),site.limit*120,0,0)
  assert.ok(s.end&&!s.won)
  assert.equal(rideScore(s).grade,'—')
  assert.deepEqual(run({...s},100),s)
 }
 for(const site of [badlands,summit]){
  const s=run(ride(site),site.limit*120)
  assert.ok(s.end&&!s.won&&s.faults>4)
 }
})
for(const site of trails)test(site.name+' is winnable and recorded controls replay exactly',()=>{
 let d=0
 const {s,actions}=driveStage(site,26,state=>{
  assert.ok(state.d>=d)
  d=state.d
  assert.ok(Math.abs(state.x-center(site,d)-state.offset)<1e-8)
  if(!state.air)assert.equal(state.y,road(site,d,state.offset))
 })
 assert.ok(s.won&&s.t<site.goal)
 assert.equal(s.cleared,site.gates.length)
 assert.equal(s.clean,site.jumps.length)
 assert.equal(s.faults,0)
 assert.equal(s.sector,site.checks.length)
 assert.equal(rideScore(s).grade,'S')
 const copy=ride(site)
 let i=0,a,b,c
 while(!copy.end){
  if(actions[i]?.[0]===copy.n)[,a,b,c]=actions[i++]
  rideStep(copy,a,b,c)
 }
 assert.deepEqual(copy,s)
})
