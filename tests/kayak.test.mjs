import {test} from 'node:test'
import assert from 'node:assert/strict'
import {launchKayak,passages,channel,nextFront,paddleStep,kayakScore,water} from '../src/kayak/paddle.js'
import {crossPassage} from '../tools/kayak-driver.mjs'
for(const site of passages){
 test(site.name+' · keyboard input, clear passage and deterministic replay',()=>{
  const {s,actions}=crossPassage(site,26)
  assert.ok(s.won)
  assert.equal(s.d,site.length)
  assert.equal(s.passed,site.line.length)
  assert.equal(s.saved,site.fronts.length)
  assert.equal(kayakScore(s).grade,'S')
  const copy=launchKayak(site)
  let i=0,a,b,brace
  while(!copy.end){
   if(copy.n===actions[i]?.[0])[,a,b,brace]=actions[i++]
   paddleStep(copy,a,b,brace)
   assert.ok(copy.energy>=0&&copy.energy<=100&&Number.isFinite(copy.roll))
  }
  assert.deepEqual(copy,s)
 })
 test(site.name+' · no steering times out and failure is terminal',()=>{
  const s=launchKayak(site)
  for(let i=0;i<120*site.limit;i++)paddleStep(s)
  assert.equal(s.end,true)
  assert.equal(s.won,false)
  assert.ok(s.miss+s.hits>0)
  assert.equal(kayakScore(s).grade,'D')
  const frozen={...s}
  paddleStep(s,1,1,true);assert.deepEqual(s,frozen)
 })
}
test('a timely brace absorbs a breaker, a missed brace costs momentum',()=>{
 const s=launchKayak(passages[0])
 Object.assign(s,{d:nextFront(s)-.06,v:4,gate:1})
 const late={...s}
 for(let i=0;i<50;i++){
  paddleStep(s,0,0,!i);paddleStep(late)
 }
 assert.equal(s.saved,1);assert.equal(late.saved,0)
 assert.ok(s.d>late.d&&s.speed>late.speed&&Math.abs(s.roll)<Math.abs(late.roll))
})
test('a rock strike recovers to the safe line with time still passing',()=>{
 const s=launchKayak(passages[1]),r=s.site.rocks[0]
 s.x=r.x;s.d=r.d
 paddleStep(s)
 assert.equal(s.hits,1)
 const d=s.d
 while(s.reset)paddleStep(s,1,1)
 assert.equal(s.d,d);assert.ok(s.t>2.5)
 assert.ok(Math.abs(s.x-channel(s.site,d))<.01)
})
test('sprint, brake, crosswind, stamina recovery and different swells',()=>{
 const fast=launchKayak(passages[0]),slow={...fast}
 for(let j=0;j<360;j++){paddleStep(fast,0,1);paddleStep(slow,0,-1)}
 assert.ok(fast.speed>slow.speed+8&&fast.energy<slow.energy)
 assert.notEqual(fast.x,0)
 const rest=fast.energy
 for(let j=0;j<120;j++)paddleStep(fast)
 assert.ok(fast.energy>rest)
 assert.notEqual(water(passages[1],0,5,1),water(passages[0],0,5,1))
})
