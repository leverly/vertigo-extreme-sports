import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sites,advance,jump,score,dt,powerAt,halfWidth} from '../src/physics.js'
const inputs=s=>[Math.sign(-s.roll*4-s.rate),s.n>=60&&s.n<325]
function play(site,seed,fps){
 const s=jump(site,site.target,seed),history=[]
 let elapsed=0
 while(!s.end){
  elapsed+=1/fps
  while(elapsed>=dt&&!s.end){
   const a=inputs(s)
   history.push(a);advance(s,...a);elapsed-=dt
  }
 }
 return {s,history}
}
for(const site of sites){
 test(site.id+' · force phases and control effect',()=>{
  assert.ok(Math.abs(powerAt(site,site.target*site.period)-site.target)<1e-6)
  const {s}=play(site,3,60)
  assert.equal(s.bounces,2);assert.equal(s.flip,2)
  assert.ok(s.firstPull<s.firstBottom&&s.firstBottom<s.second&&s.second<s.t)
  assert.ok(s.peakG>1&&s.peakV>90&&score(s).points>940)
  const loose=jump(site,site.target,3)
  while(!loose.end)advance(loose)
  const tucked=jump(site,site.target,3)
  while(!tucked.end)advance(tucked,0,true)
  assert.ok(loose.peakV<tucked.peakV)
  assert.ok(loose.balance<s.balance)
  const low=jump(site,0,3)
  while(!low.end)advance(low)
  assert.ok(low.firstPull<loose.firstPull)
  assert.ok(score(low).points<score(loose).points)
 })
 test(site.id+' · 30/60/144 Hz and saved replay agree',()=>{
   const {s,history}=play(site,21,30)
   assert.deepEqual(play(site,21,144).s,s)
   assert.deepEqual(play(site,21,60).s,s)
   const replay=jump(site,site.target,21)
   for(let a of JSON.parse(JSON.stringify(history)))advance(replay,...a)
   assert.deepEqual(replay,s)
 })
 test(site.id+' · water, rocks and riverbank clearance',()=>{
   let minWater=Infinity,minBank=Infinity
   for(let seed=0;seed<97;seed++)for(let power of [0,site.target,1])for(let a of [-1,0,1])for(let b of [false,true]){
    const s=jump(site,power,seed)
    while(!s.end){
     advance(s,a,b)
     minWater=Math.min(minWater,s.height)
     if(s.height<18)minBank=Math.min(minBank,halfWidth(site,s.z)-Math.abs(s.x))
    }
    assert.equal(s.bounces,2);assert.ok(s.t<32)
   }
   console.log(site.id,'minimum water / bank',minWater.toFixed(2),minBank.toFixed(2))
   assert.ok(minWater>2);assert.ok(minBank>8)
 })
}
