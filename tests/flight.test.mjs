import {test} from 'node:test'
import assert from 'node:assert/strict'
import {fly,flyStep,routes,flightScore,terrainHeight,archContact,openZone} from '../src/flight.js'
import {dt} from '../src/physics.js'
import {run} from '../tools/fly-course.mjs'
for (const site of routes){
 test(site.id+' · every gate and landing achievable across all wind seeds',()=>{
  const scores=[]
  for(let i=0;i<97;i++){
    const {s,score}=run(site,i)
    assert.equal(s.hit,site.gates.length)
    assert.equal(s.landed,true)
    assert.equal(s.auto,false)
    assert.equal(score.timing,150)
    assert.ok(score.points<=1000&&score.points>=900)
    scores.push(score.points)
  }
  console.log(site.name,'97 seeds, scores',Math.min(...scores),Math.max(...scores))
 })
 test(site.id+' · saved commands reproduce the flight independent of display rate',()=>{
   const {s,record}=run(site,12)
   const commands=JSON.parse(JSON.stringify(record))
   for(let hz of [30,60,144]){
    const p=fly(site,12)
    let lag=0,steer=0,pitch=0,open=false,k=0
    while(!p.end){
      lag+=1/hz
      while(lag>=dt&&!p.end){
        if(commands[k]?.[0]===p.n)[,steer,pitch,open]=commands[k++]
        flyStep(p,steer,pitch,open)
        lag-=dt
      }
    }
    assert.deepEqual(p,s)
   }
 })
 test(site.id+' · bank, pitch, collision, input extremes and time bound',()=>{
   const left=fly(site),right=fly(site),level=fly(site)
   for(let i=0;i<360;i++){flyStep(left,-1,-1);flyStep(right,1,1);flyStep(level)}
   assert.ok(left.x<level.x&&right.x>level.x)
   assert.ok(left.y>level.y&&right.y<level.y)
   assert.ok(right.speed>level.speed)
   const crash=run(site,1,()=>[1,0,false]).s
   assert.ok(!crash.landed&&crash.end&&crash.t<50)
   assert.equal(flightScore(crash).landing,0)
   for(let a of [-1,0,1])for(let b of [-1,0,1]){
    const {s}=run(site,5,()=>[a,b,false])
    assert.ok(s.end&&s.t<=130)
    assert.ok([s.x,s.y,s.z,s.speed,s.vy].every(Number.isFinite))
   }
   assert.equal(terrainHeight(site,0,site.length),0)
 })
}
test('parachute locks, inflates progressively, cannot reset, fallback earns no timing points',()=>{
 const s=fly(routes[0])
 assert.equal(openZone(s),false)
 for(let i=0;i<240;i++)flyStep(s,0,0,true)
 assert.equal(s.opened,0)
 while(s.y>89)flyStep(s)
 assert.equal(openZone(s),true)
 flyStep(s,0,0,true)
 const opened=s.opened
 for(let i=0;i<120;i++)flyStep(s,0,0,true)
 assert.equal(s.opened,opened);assert.ok(s.opening>0&&s.opening<1)
 while(!s.end)flyStep(s)
 assert.ok(s.landed&&s.opening===1)
 const free=run(routes[0],0,()=>[0,0,false])
 assert.ok(free.s.auto&&free.score.timing===0)
})
test('rock arch has an open passage and solid sides',()=>{
 const s=fly(routes[2]),g=s.site.gates[3]
 s.x=g.x;s.y=g.y;s.z=-g.d;assert.equal(archContact(s),false)
 s.x+=81;assert.equal(archContact(s),true)
 s.x=g.x;s.y+=73;assert.equal(archContact(s),true)
})
