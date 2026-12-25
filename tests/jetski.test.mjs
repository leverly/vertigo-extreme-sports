import test from 'node:test'
import assert from 'node:assert/strict'
import {race,raceStep,raceScore,seas,seaHeight,releaseMin,releaseMax,tau} from '../src/jetski/race.js'
import {chase} from '../tools/jetski-driver.mjs'

for(const site of seas){
 test(site.name+' · alternating flips, gate hits, chase and deterministic replay',()=>{
  const {s,actions,events}=chase(site)
  assert.equal(s.hits,site.gates.length)
  assert.equal(s.flips,site.waves.length)
  assert.equal(s.bails,0)
  assert.ok(events.some(e=>e[2].includes('前空翻'))&&events.some(e=>e[2].includes('后空翻')))
  assert.ok(s.maxHeight>3&&s.maxHeight<8)
  assert.ok(s.t<site.limit&&s.rivalD<s.d)
  assert.equal(raceScore(s).points,1000)
  const copy=race(site)
  let k=0,input
  while(!copy.end){
   if(actions[k]?.[0]===copy.n)input=actions[k++].slice(1)
   raceStep(copy,...input)
  }
  assert.deepEqual(copy,s)
  raceStep(copy,1,-1,1)
  assert.deepEqual(copy,s)
 })
 test(site.name+' · controlled straight jumps beat repeated wipeouts',()=>{
  const clean=chase(site,'pass').s,late=chase(site,'late').s
  assert.ok(clean.won&&clean.flips===0&&clean.bails===0)
  assert.ok(late.bails>0&&late.flips===0&&late.t>clean.t)
  assert.equal(raceScore(late).first,false)
  assert.ok(raceScore(clean).points>raceScore(late).points)
 })
}
test('A breaker requires speed and alignment. A missed gate costs speed.',()=>{
 const site=seas[0],g=site.gates[0],w=site.waves[0]
 const approach=(x,v,d)=>{
  const s={...race(site),x,v,d:d-.01,gate:+(d>g.d)}
  raceStep(s,0,1,1)
  return s
 }
 assert.ok(approach(0,25,g.d).boost>0)
 assert.ok(approach(13,25,g.d).v<19)
 for(const [x,v] of [[0,10],[17,26]]){
  const s=approach(x,v,w.d)
  assert.equal(s.air,0)
  assert.equal(s.y,seaHeight(site,s.x,s.d,s.t))
 }
 assert.ok(approach(0,26,w.d).vy>6)
})
test('The release window works in either direction, with speed earned only on landing',()=>{
 for(const dir of [1,-1])for(const angle of [190,releaseMin-3,releaseMin,releaseMax-3,releaseMax+1,416]){
  const s=race(seas[0])
  while(s.d<165&&Math.abs(s.spin)*360/tau<angle)raceStep(s,0,1,dir)
  assert.ok(s.air&&Math.abs(s.spin)*360/tau-angle<3)
  assert.equal(s.flips,0)
  raceStep(s,0,1,0)
  while(s.air)raceStep(s,0,1,0)
  const success=angle>=releaseMin&&angle<releaseMax
  assert.equal(s.flips,+success)
  assert.equal(s.bails,+!success)
  assert.equal(s.boost>2,success)
 }
})
test('Braking to the time limit records an incomplete race',()=>{
 const s=race(seas[2])
 while(!s.end)raceStep(s,-1,-1,0)
 assert.equal(s.t,s.site.limit)
 assert.equal(s.won,false)
 assert.equal(raceScore(s).reason,'挑战超时')
 assert.ok(s.d<s.site.length&&s.x>=-28)
})
