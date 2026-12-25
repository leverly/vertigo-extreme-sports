import test from 'node:test'
import assert from 'node:assert/strict'
import {circuits,position,pace,ahead,wrap} from '../src/f1/circuits.js'
import {race,raceStep,raceScore,gridTime,elapsed} from '../src/f1/race.js'
import {driveGP} from '../tools/f1-driver.mjs'
import {dt} from '../src/physics.js'

test('F1 closed courses have tangent joins and lap boundaries',()=>{
 for(const site of circuits){
  assert.equal(site.length,site.lap*2)
  const end=position(site,site.lap),start=position(site,0)
  for(const key of Object.keys(start))assert.ok(Math.abs(end[key]-start[key])<1e-10)
  assert.equal(wrap(site,-1),site.lap-1)
  for(let d=0;d<site.lap;d++){
   const a=position(site,d),b=position(site,d+1)
   assert.ok(Math.abs(Math.hypot(a.x-b.x,a.z-b.z)-1)<.001)
   assert.ok(Math.abs(Math.sin(a.a-b.a))<.03)
   assert.ok(Number.isFinite(pace(site,d)))
  }
  for(const c of site.turns){
   assert.equal(ahead(site,c.start+.1).turn,c)
   assert.ok(pace(site,c.start)<=c.v+.01)
  }
 }
})
test('F1 grid lock, steering, braking, slipstream and ERS energy',()=>{
 const state=race(circuits[0])
 for(let i=0;i<gridTime/dt;i++)raceStep(state,0,1,true)
 assert.equal(state.d,0);assert.equal(elapsed(state),0)
 assert.equal(state.rank,6);assert.equal(state.ers,100)
 for(let i=0;i<120;i++)raceStep(state,0,1,false)
 assert.ok(state.draft>0)
 const boosted=structuredClone(state)
 for(let i=0;i<50;i++){
  raceStep(state,0,1,false);raceStep(boosted,-1,1,true)
 }
 assert.ok(boosted.speed>state.speed&&boosted.ers<state.ers)
 assert.ok(boosted.offset<state.offset)
 const charge=boosted.ers
 for(let i=0;i<50;i++)raceStep(boosted,0,-1,true)
 assert.ok(boosted.ers>charge&&boosted.v<state.v&&!boosted.boost)
})
test('F1 collisions cost speed, stalled drivers time out and throttle alone cannot win',()=>{
 for(const site of circuits){
  const s=race(site)
  while(!s.end)raceStep(s,0,1,false)
  assert.ok(s.faults>0&&s.rank>1)
  const idle=race(site)
  while(!idle.end)raceStep(idle,0,0,false)
  assert.equal(elapsed(idle),site.limit)
  assert.equal(raceScore(idle).grade,'F')
  assert.equal(idle.won,false)
 }
})
for(const site of circuits)test('F1 '+site.id+' two-lap race, opponents and deterministic playback',()=>{
 const {s,actions}=driveGP(site)
 assert.ok(s.won&&s.rank===1&&s.faults===0)
 assert.equal(raceScore(s).grade,'S')
 assert.ok(s.peak>300&&s.first>0&&s.first<elapsed(s))
 const replay=race(site)
 let i=0,turn=0,gas=0,ers=false
 while(!replay.end){
  if(actions[i]?.[0]===replay.n)[,turn,gas,ers]=actions[i++]
  raceStep(replay,turn,gas,ers)
  assert.ok(replay.ers>=0&&replay.ers<=100)
  assert.ok(replay.gear>=1&&replay.gear<=8)
  assert.ok(Math.abs(replay.offset)<site.width+2)
  assert.ok(replay.rank>=1&&replay.rank<=6)
 }
 assert.deepEqual(replay,s)
})
