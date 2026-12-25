import test from 'node:test'
import assert from 'node:assert/strict'
import {trials} from '../tools/tryouts.mjs'
import clips from '../src/tryouts.json' with {type:'json'}
import {dt} from '../src/physics.js'
import {snapshot} from '../src/training.js'
import {liveFrame,betweenTicks} from '../src/frame-sampling.js'

test('33 条实机路线 · 画面采样不改写物理、碰撞、对手、分数或操作记录',()=>{
 let tested=0
 for(const [id,sites,start,step] of trials)for(const [i,site] of sites.entries()){
  const clip=clips[id+'-'+i],s=start(site),ref=start(site)
  const actions=structuredClone(clip.actions)
  let j=-1
  while(s.n<clip.stop){
   if(clip.actions[j+1]?.[0]===s.n)j++
   const input=clip.actions[j]
   step(s,...input.slice(1))
   step(ref,...actions[j].slice(1))
   if(s.n%7===0){
    const frame=liveFrame(id,s,.39*dt,input)
    assert.deepEqual(s,ref,site.name)
    assert.ok(frame.t>=s.t&&frame.t<=s.t+dt)
    for(const k of Object.keys(s))if(Number.isFinite(s[k]))assert.ok(Number.isFinite(frame[k]),site.name+'/'+k)
    assert.equal(frame.n,s.n)
    assert.equal(frame.end,s.end)
   }
   assert.equal(s.end,false,site.name)
  }
  assert.deepEqual(clip.actions,actions)
  assert.deepEqual(s,ref)
  tested++
 }
 assert.equal(tested,33)
})
test('90 / 144 / 165 Hz · 匀速区间跨刷新率补齐，镜头时钟与回放一致',()=>{
 for(const [id,sites,start,step] of trials){
  for(const hz of [90,144,165]){
   const site=sites[0],s=start(site),input=clips[id+'-0'].actions[0]
   for(let frame=1;frame<=hz;frame++){
    const time=frame/hz
    while(s.n<Math.floor(time/dt+1e-8))step(s,...input.slice(1))
    const b=snapshot(s)
    step(b,...input.slice(1))
    const result=liveFrame(id,s,time-s.t,input)
    assert.deepEqual(result,betweenTicks(id,s,b,(time-s.t)/dt),site.name)
    if(result!==s||Math.abs(time-s.t)<1e-7)assert.ok(Math.abs(result.t-time)<1e-7)
   }
  }
 }
})
test('重生、落差、翻转与失败 · 禁止倒穿场景或提前结算',()=>{
 const a={site:{},n:4,d:8,x:.2,y:2,floor:1,end:false,spin:Math.PI*2-.1,pitch:Math.PI*2-.1}
 const b={...a,n:5,d:9,x:.4,y:3,spin:0,pitch:0}
 for(const p of [{d:2},{floor:0},{site:{}},{reset:1},{faults:1},{end:true},{n:14}]){
  assert.equal(betweenTicks(3,a,{...b,...p},.5),a)
 }
 for(const id of [2,5,9]){
  const c=betweenTicks(id,a,b,.5)
  assert.ok(Math.abs(c.spin-2*Math.PI+.05)<1e-9)
  if(id===9)assert.equal(c.pitch,c.spin)
 }
})

import {framing} from '../src/viewport.js'
import {race,raceStep} from '../src/f1/race.js'
import {circuits} from '../src/f1/circuits.js'

test('镜头 · 33 个场地从窄屏切回宽屏时恢复原焦距，不叠加钢丝避让',()=>{
 for(const [id,sites] of trials)for(const site of sites)for(const cam of [0,1,2]){
  let last=0
  for(const a of [.39,.425,.5,.7,.9,1,1.1,1.33,1.6,2]){
   const z=framing(site,cam,a)
   assert.ok(z>=.57&&z>=last&&z<=1,site.id)
   if(id===11||a>=1.1)assert.equal(z,1)
   last=z
  }
 }
})
test('赛车 · 先响应加力，再展开视野，松手后平滑回落',()=>{
 const s=race(circuits[0])
 while(s.v<15&&!s.end)raceStep(s,0,1,false)
 assert.equal(s.boostLens,0)
 raceStep(s,0,1,true)
 assert.equal(s.boost,true)
 assert.ok(s.boostLens>0&&s.boostLens<.1)
 for(let i=0;i<30;i++)raceStep(s,0,1,true)
 const peak=s.boostLens
 assert.ok(peak>.9)
 raceStep(s,0,1,false)
 assert.equal(s.boost,false)
 assert.ok(s.boostLens<peak&&s.boostLens>.8)
 for(let i=0;i<90;i++)raceStep(s,0,1,false)
 assert.ok(s.boostLens<.01)
})
