import test from 'node:test'
import assert from 'node:assert/strict'
import {zones,drop,descend,dropScore,forecast,inBand,optimum,limit,reserve,rollTime} from '../src/skydive/drop.js'
import {dt} from '../src/physics.js'

function glide(s,until,fn=()=>[0,0,0]){
 while(!s.end&&!until(s)){
   assert.ok(s.t<100,'jump timed out')
   descend(s,...fn(s))
 }
 return s
}
const toGround=(s,fn)=>glide(s,()=>false,fn)
const deployAt=h=>s=>[0,0,!s.opened&&s.y<=h?1:0]
const launch=(site,seed=0)=>drop(site,seed)

test('跳伞 · 离机重力、阻力限速、开伞减速和辅助开伞',()=>{
 for(const site of zones){
   const s=launch(site)
   descend(s,0,0,1)
   assert.equal(s.opened,0);assert.equal(s.vy,-9.81*dt)
   glide(s,s=>s.y<=limit)
   assert.ok(-s.vy>50&&-s.vy<57)
   descend(s,0,0,1)
   assert.ok(s.opened>0&&!s.auto)
   const openedAt=s.y
   glide(s,s=>s.opening>=1)
   assert.ok(s.y<openedAt-65&&s.y>openedAt-99)
   assert.equal(s.vy,-6.8)
   const auto=toGround(launch(site))
   assert.ok(auto.auto&&auto.openAt<=reserve&&auto.openAt>reserve-1)
   assert.equal(auto.y,0);assert.equal(dropScore(auto).timing,0)
   const saved={...auto};descend(auto,1,1,1);assert.deepEqual(auto,saved)
 }
})

test('跳伞 · 开伞边界、翻滚交替与未回正扣分',()=>{
 for(const site of zones){
   for(const delta of [-site.band,site.band]){
     const s=launch(site)
     s.y=optimum+delta
     assert.ok(inBand(s))
     s.y+=Math.sign(delta)*.01
     assert.ok(!inBand(s))
   }
   const s=glide(launch(site),s=>s.t>=1)
   for(const dir of [-2,-2,2]){
     descend(s,0,0,dir)
     const end=s.t+rollTime
     glide(s,s=>s.t>end)
   }
   assert.equal(s.rolls,3);assert.equal(s.chain,2)
   glide(s,s=>s.y<=optimum+6)
   const stable={...s}
   descend(s,0,0,2)
   descend(s,0,0,1);descend(stable,0,0,1)
   assert.equal(dropScore(stable).timing,200)
   assert.equal(dropScore(s).timing,90)
   assert.ok(s.unstable)
 }
})
test('跳伞 · 着陆减速一次生效，过早或错过时的接地速度更大',()=>{
 const s=glide(launch(zones[0]),s=>s.y<9,deployAt(optimum))
 descend(s,0,0,1);assert.equal(s.brake,0)
 const early=toGround({...s},s=>[0,0,1])
 const timed=toGround({...s},s=>[0,0,s.y<4.4?1:0])
 const missed=toGround({...s})
 assert.ok(timed.impact<3&&early.impact>timed.impact&&missed.impact>6)
 assert.equal(dropScore(timed).brake,150)
 assert.equal(dropScore(missed).brake,0)
})
test('跳伞 · 地面截断、外圈边缘与飞出范围',()=>{
 const site=zones[0]
 for(const e of [-.001,0,.001]){
   const s=glide(launch(site),s=>s.y<1,deployAt(optimum))
   s.x=site.x+site.radius+e;s.z=-site.d;s.y=0
   descend(s)
   assert.equal(s.landed,e<=0)
   assert.equal(dropScore(s).grade==='—',e>0)
 }
 const lost=toGround(launch(zones[2]),()=>[-1,-1,0])
 assert.equal(lost.reason,'飞出跳区');assert.ok(lost.y>0)
})
test('跳伞 · 松开按键后的落点预测与实际轨迹重合，预测不改变状态',()=>{
 for(const site of zones){
   const s=glide(launch(site,53),s=>s.t>4,()=>[1,1,0])
   const before={...s},aim=forecast(s)
   assert.deepEqual(s,before)
   toGround(s,s=>[0,0,(!s.opened&&s.y<=optimum||!s.brake&&s.y<=4.4)?1:0])
   assert.equal(aim.miss,s.dist)
 }
})
test('跳伞 · 三个跳区均可操控着陆，30 / 60 / 120 帧重放一致',()=>{
 for(const site of zones){
   for(let seed=0;seed<97;seed++){
     const s=launch(site,seed),inputs=[]
     let x=0,z=0
     toGround(s,s=>{
       let event=0
       if(s.t>3&&s.chain<site.goal&&!s.trick)event=s.lastDir===1?-2:2
       if(!s.opened&&s.y<optimum||!s.brake&&s.y<4.4)event=1
       if(s.opening===1&&s.n%72===0){
         const {dx,dz}=forecast(s)
         x=s.y>15&&Math.abs(dx)>3?Math.sign(dx):0
         z=s.y>15&&Math.abs(dz)>3?Math.sign(dz):0
       }
       const last=inputs.at(-1)
       if(!last||x!==last[1]||z!==last[2]||event!==last[3])inputs.push([s.n,x,z,event])
       return [x,z,event]
     })
     assert.ok(s.landed&&dropScore(s).points>900,site.name+' '+seed+' '+s.dist)
     const actions=JSON.parse(JSON.stringify(inputs))
     for(const fps of [30,60,120]){
       const r=launch(site,seed)
       let i=0,a,b,c
       while(!r.end&&r.n<=s.n){
         const steps=r.n===120?12:120/fps
         for(let j=0;j<steps&&!r.end;j++){
           if(actions[i]?.[0]===r.n)[,a,b,c]=actions[i++]
           descend(r,a,b,c)
         }
       }
       assert.deepEqual(r,s)
     }
   }
 }
})
