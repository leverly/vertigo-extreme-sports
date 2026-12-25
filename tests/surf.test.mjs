import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {breaks,surf,surfStep,surfScore,barrel,target} from '../src/surf/swell.js'
import {surface,swellRow} from '../src/surf/water.js'
import {rideWave} from '../tools/surf-driver.mjs'

for(const site of breaks){
 test('巨浪冲浪 · '+site.name+' 的 97 种横流相位均可切浪穿管',()=>{
  for(let seed=0;seed<97;seed++){
   const {s,points,grade}=rideWave(site,seed,24)
   assert.equal(s.won,true)
   assert.equal(s.d,site.length)
   assert.ok(points>=920&&points<=1000)
   assert.equal(grade,'S')
   assert.equal(s.tubes,site.tubes.length)
   assert.equal(s.hits,site.marks.length)
   assert.ok(s.t>36&&s.t<85)
   assert.equal(target(s),null)
   const end={...s}
   surfStep(s,1,true)
   assert.deepEqual(s,end)
  }
 })
 test('巨浪冲浪 · '+site.name+' 的按键记录能重现整局',()=>{
  const {s,actions}=rideWave(site,54,19)
  const copy=surf(site,s.seed)
  let i=0,axis=0,tuck=false
  while(!copy.end&&copy.n<=s.n){
   if(copy.n===actions[i]?.[0])[,axis,tuck]=actions[i++]
   surfStep(copy,axis,tuck)
  }
  assert.deepEqual(copy,s)
 })
 test('巨浪冲浪 · '+site.name+' 的落水条件、修正和得分',()=>{
  for(const [axis,low,reason] of [[-1,false,'滑出浪底'],[1,false,'卷入浪峰'],[0,true,'滑出浪底'],[0,false,'被浪头拍倒']]){
   const s=surf(site)
   while(!s.end&&s.t<30)surfStep(s,axis,low)
   assert.equal(s.reason,reason)
   assert.equal(s.won,false)
   assert.equal(surfScore(s).grade,'D')
  }
  const s=surf(site)
  while(s.danger<.32)surfStep(s,1)
  for(let i=0;i<276;i++)surfStep(s,s.lane>.62?-1:0)
  assert.equal(s.danger,0)
  assert.equal(s.wipe,0)
 })
 test('巨浪冲浪 · '+site.name+' 的板面和卷浪几何连续，安全区在浪管内',()=>{
  for(const [from,to] of site.tubes){
   const d=(from+to)/2,t=d/site.pace
   const row=swellRow(site,d,t)
   assert.equal(barrel(site,d),1)
   const p=u=>surface(new Vector3(),row,u)
   for(const u of [0,1,1.55,2,2.5])assert.ok(p(u+.00001).distanceTo(p(u-.00001))<.025)
   for(let j=1;j<=100;j++){
    const a=p((j-1)/100),b=p(j/100)
    assert.ok(a.x>b.x&&a.y<b.y)
   }
   assert.ok(p(1.55).y>p(.7).y+1.8)
   assert.ok(p(1.93).x>p(0).x)
   assert.ok(p(2).y<p(0).y)
  }
 })
}
