import {test} from 'node:test'
import assert from 'node:assert/strict'
import {slopes,board,snowboardStep,snowScore,clearanceSpeed,inGap,snowY,base} from '../src/snowboard/run.js'
import {rideSnow} from '../tools/snowboard-driver.mjs'

function approach(site,index,v=30,distance=10){
 const s=board(site)
 s.next=index;s.d=site.lips[index].d-distance;s.y=snowY(site,s.d);s.v=v
 s.gate=site.gates.filter(([d])=>d<s.d).length
 return s
}
function until(s,goal,controls=()=>[]){
 while(!s.end&&!goal(s))snowboardStep(s,...controls(s))
 assert.ok(goal(s))
 return s
}
test('carve has inertia, skidded braking trades speed for control and full tuck accelerates',()=>{
 const s=board(slopes[0])
 until(s,s=>s.t>=3)
 const [l,r,fast,slow]=[[-1,0],[1,0],[0,1],[0,-1]].map(input=>until({...s},s=>s.t>=3.5,()=>input))
 assert.ok(l.offset<0&&r.offset>0&&slow.v<r.v&&fast.v>r.v)
 const x=l.offset;snowboardStep(l)
 assert.ok(l.offset<x)
 until(r,s=>s.reset,()=>[1])
 assert.equal(r.faults,1)
 until(r,s=>!s.reset)
 assert.equal(r.offset,0)
})
test('a tap in the final 15 metres increases hang time, a held spin causes a fall',()=>{
 const approachLip=approach(slopes[0],0,27,16)
 snowboardStep(approachLip,0,1,true)
 assert.equal(approachLip.pop,false)
 until(approachLip,s=>s.d>=242)
 const plain={...approachLip}
 snowboardStep(approachLip,0,1,true)
 assert.equal(approachLip.pop,true)
 for(const run of [approachLip,plain])until(run,s=>s.air)
 assert.ok(approachLip.vy>plain.vy+3)
 const failed={...approachLip}
 for(const run of [approachLip,plain])until(run,s=>!s.air)
 assert.ok(approachLip.bestAir>plain.bestAir+.4)
 until(failed,s=>!s.air,()=>[0,0,false,1])
 assert.equal(failed.faults,1);assert.equal(failed.tricks,0)
 assert.equal(failed.points,0)
})
test('all crevasses require enough speed and allow recovery without farming points',()=>{
 for(const site of slopes)for(const [i,lip] of site.lips.entries()){
  if(!lip.gap)continue
  assert.ok(inGap(site,lip.d+lip.gap/2))
  assert.equal(snowY(site,lip.d+lip.gap),base(site,lip.d+lip.gap))
  const v=clearanceSpeed(site,lip,true)/3.6
  for(const delta of [-1,1]){
   const s=approach(site,i,v+delta,.004)
   snowboardStep(s,0,1,true)
   until(s,s=>!s.air)
   if(delta>0){assert.equal(s.clean,1);continue}
   assert.equal(s.faults,1)
   const gate=s.gate
   until(s,s=>!s.reset)
   assert.equal(s.d,lip.d-52)
   assert.equal(s.points,0)
   until(s,s=>s.air,s=>[0,1,lip.d-s.d<10])
   assert.equal(s.gate,gate)
   until(s,s=>!s.air)
   assert.equal(s.clean,1,site.id+' '+lip.d)
   assert.equal(s.faults,1)
  }
 }
})
for(const site of slopes){
 test(site.name+' requires active steering and rewards continuous gates, spins and a fast finish',()=>{
  const idle=until(board(site),s=>s.end)
  assert.equal(idle.won,false)
  const safe=rideSnow(site,0,12).s
  const {s,actions}=rideSnow(site,1,12)
  assert.equal(safe.won,true);assert.equal(safe.tricks,0)
  assert.ok(s.points>safe.points)
  assert.equal(s.passed,site.gates.length);assert.equal(s.faults,0)
  assert.equal(s.tricks,site.lips.length);assert.equal(s.bestCombo,s.tricks+s.passed)
  assert.equal(snowScore(s).grade,'S')
  assert.ok(rideSnow(site,2,4).s.biggest>=720)
  const replay=board(site)
  let input=[],index=0
  until(replay,r=>r.end,r=>{
   if(r.n===actions[index]?.[0])input=actions[index++].slice(1)
   return input
  })
  assert.deepEqual(s,replay)
  assert.ok(actions.every(([tick])=>tick%12===0))
 })
}
