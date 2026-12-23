import test from 'node:test'
import assert from 'node:assert/strict'
import {run,runStep,streets,runScore,current,timeLimit,windowSize} from '../src/parkour/classic.js'
import {dt} from '../src/physics.js'

function inputs(s,sprint=false,late=0){
 const o=current(s)
 if(!o)return [0,false,false,sprint]
 const dist=o.d-s.d
 const take=o.kind==='vault'?3.1:Math.min(2,windowSize(s,o))
 return [o.side,o.kind==='slide'&&dist<3.1,(o.hole||o.kind==='vault')&&dist<take-late&&s.move==='run'&&dist>-.86,sprint]
}
function play(site,sprint,late=0){
 const s=run(site),record=[]
 while(!s.end){
   const a=inputs(s,sprint,late)
   if(!record.length||a.some((v,i)=>record.at(-1)[i+1]!==v))record.push([s.n,...a])
   runStep(s,...a)
   assert.notEqual(s.move,'miss',JSON.stringify([s.i,s.reason,s.d]))
 }
 assert.equal(s.won,true)
 assert.equal(s.i,site.obstacles.length)
 assert.equal(s.faults,0)
 return {s,record}
}
for(const site of streets){
 test(site.name+' · 基础速度、冲刺、延后起跳和回放',()=>{
   const normal=play(site,false),fast=play(site,true)
   assert.ok(fast.s.t<normal.s.t)
   assert.equal(runScore(fast.s).grade,'S')
   play(site,false,.72)
   for(const hz of [30,60,120]){
     const r=run(site)
     let pending=0,action=[],i=0
     while(!r.end){
       pending+=r.n===60?.083:1/hz
       while(pending>=dt&&!r.end){
         if(fast.record[i]?.[0]===r.n)action=fast.record[i++].slice(1)
         runStep(r,...action)
         pending-=dt
       }
     }
     assert.deepEqual(r,fast.s)
   }
 })
}
test('错过障碍后回退，不能跳过判定，超时不记通关',()=>{
 for(const site of streets){
   const s=run(site)
   while(!s.end)runStep(s)
   assert.equal(s.t,timeLimit);assert.equal(s.i,0)
   assert.ok(s.faults>1);assert.equal(runScore(s).won,false)
 }
})
test('每种障碍均能在失误后重试，计时不停、已过障碍不重复计数',()=>{
 const s=run(streets[2]),seen=new Set()
 while(!s.end){
   const o=current(s)
   if(!o||seen.has(o.kind))runStep(s,...inputs(s))
   else {
     runStep(s,-o.side)
     if(s.move==='miss'){
       seen.add(o.kind)
       const i=s.i,d=s.d,t=s.t
       while(s.move==='miss')runStep(s)
       assert.equal(s.i,i);assert.ok(s.d<d&&s.t>t);assert.equal(s.chain,0)
     }
   }
 }
 assert.equal(seen.size,5);assert.equal(s.faults,5);assert.ok(s.won)
})
test('边缘起跳宽限与空中连按限制',()=>{
 for(const ticks of [9,14]){
   const s=run(streets[1])
   while(s.d<current(s).d)runStep(s)
   for(let i=0;i<ticks;i++)runStep(s)
   runStep(s,0,false,true)
   if(ticks===14)assert.equal(s.move,'miss')
   else {
     assert.equal(s.move,'jump')
     for(let i=0;i<30;i++)runStep(s)
     const vy=s.vy
     runStep(s,0,false,true)
     assert.ok(s.vy<vy)
     while(!s.i&&s.t<7)runStep(s)
     assert.equal(s.i,1)
   }
 }
})
test('扣时边界与超时成绩',()=>{
 const s=run(streets[0])
 s.won=true
 for(const [extra,faults,grade] of [[0,0,'S'],[0,1,'A'],[2,1,'A'],[2.01,0,'B'],[9.01,1,'C'],[22.01,1,'D']]){
   s.t=s.site.goal+extra;s.faults=faults
   assert.equal(runScore(s).grade,grade)
 }
 s.won=false
 assert.equal(runScore(s).grade,'—')
})
test('跟随提示选位、延迟按键，按住与松开冲刺各跑一轮',()=>{
 for(const route of streets)for(const sprint of [false,true])for(const delay of [8,15,24,30]){
   const s=run(route)
   let cue=-1,done=-1
   while(!s.end){
     const o=current(s)
     const ready=o&&o.d-s.d<=windowSize(s,o)
     if(ready&&cue<0)cue=s.n
     if(!ready)cue=-1
     const act=ready&&s.n-cue>=delay
     const jump=act&&(o.hole||o.kind==='vault')&&done!==s.i
     if(jump)done=s.i
     const steer=o?.side&&s.x*o.side<1.8?o.side:0
     runStep(s,steer,act&&o.kind==='slide',jump,sprint)
     assert.notEqual(s.move,'miss',JSON.stringify([route.id,sprint,delay,s.i,s.reason]))
   }
   assert.ok(s.won)
 }
})
