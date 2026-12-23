import test from 'node:test'
import assert from 'node:assert/strict'
import {run,runStep,streets,oldStreets,runScore,current,loadX,windowSize,airTime,rollWindow,toLand} from '../src/parkour/run.js'
import {inputs,play} from '../tools/parkour-driver.mjs'
import {dt} from '../src/physics.js'
import {Scene} from 'three'
import {runner} from '../src/parkour/runner.js'

function replay(site,actions,hz){
 const s=run(site)
 let budget=0,input=[],i=0
 while(!s.end){
   budget+=1/hz
   while(budget>=dt&&!s.end){
     if(actions[i]?.[0]===s.n)input=actions[i++].slice(1)
     runStep(s,...input)
     budget-=dt
   }
 }
 return s
}
for(const [index,site] of streets.entries()){
 test(site.name+' · 全程冲刺、检查点、垂直位移与按键重现',()=>{
   assert.ok(site.length>oldStreets[index].length*3.5)
   assert.ok(site.obstacles.length>oldStreets[index].obstacles.length*3)
   let floor=0,minimum=0
   const sections=new Set()
   const {s,actions}=play(site,inputs,s=>{
     assert.notEqual(s.move,'miss',s.reason)
     assert.ok(Math.abs(s.floor+s.y-floor)<.2)
     floor=s.floor+s.y;minimum=Math.min(minimum,s.y)
     sections.add(s.section)
     assert.ok(s.perfect<=s.i)
   })
   assert.equal(sections.size,site.checks.length)
   assert.ok(minimum<-site.maxDrop+.2)
   assert.equal(s.floor,-site.totalDrop)
   assert.equal(s.rolls,site.drops)
   assert.equal(s.d,site.length);assert.equal(s.chain,site.obstacles.length)
   assert.ok(s.won&&s.t>80)
   assert.equal(runScore(s).grade,'S')
   for(const hz of [30,60,120])assert.deepEqual(replay(site,actions,hz),s)
   const late=play(site,s=>inputs(s,true,.43)).s
   assert.ok(late.won&&!late.faults)
 })
 test(site.name+' · 末段失误退回检查点，恢复高度、进度和翻滚数，不重复得分',()=>{
   const cp=site.checks.at(-1)
   let failure=0,restored=false
   const {s,actions}=play(site,s=>{
     if(!s.faults&&s.i===cp.i+2)return [0,false,false,true]
     return inputs(s)
   },s=>{
     if(s.event==='miss')failure=s.t
     if(s.event==='resume'){
       assert.ok(s.t-failure>=1.12)
       assert.equal(s.d,cp.d);assert.equal(s.floor,cp.floor)
       assert.equal(s.i,cp.i);assert.equal(s.chain,0)
       assert.equal(s.perfect,s.bank);restored=true
     }
   })
   assert.equal(s.faults,1);assert.ok(s.won&&restored)
   assert.equal(s.rolls,site.drops);assert.ok(s.perfect<=site.obstacles.length)
   assert.notEqual(runScore(s).grade,'S')
   assert.deepEqual(replay(site,actions,60),s)
 })
 test(site.name+' · 不操作无法绕过障碍，超时不能计入成绩',()=>{
   const {s}=play(site,()=>[])
   assert.equal(s.t,site.limit);assert.equal(s.won,false)
   assert.equal(s.i,0);assert.ok(s.faults>1)
   assert.equal(runScore(s).grade,'—')
 })
}

function approach(site,match){
 const s=run(site)
 while(!s.end&&!match(current(s)))runStep(s,...inputs(s))
 assert.ok(!s.end&&!s.faults)
 return s
}
function cross(s,choose){
 const i=s.i
 while(!s.end&&s.i===i&&s.move!=='miss')runStep(s,...choose(s))
 return s
}
test('低处落地晚于原地面，轻落差忘按翻滚会降速、断连',()=>{
 const s=approach(streets[0],o=>o.drop>0)
 let take,below=false
 cross(s,s=>{
   if(s.move==='jump'){take=s.since;if(s.y<0)below=true}
   const a=inputs(s);a[1]=false;return a
 })
 assert.ok(below&&Math.abs(s.t-take-airTime(3))<=dt)
 assert.equal(s.floor,-3);assert.ok(s.v<5);assert.equal(s.hard,1);assert.equal(s.chain,0)
})
test('6 米飞降需要在落地窗口内新按 S，提前长按无效',()=>{
 const at=approach(streets[0],o=>o.drop===6)
 for(const held of [true,false]){
   const s=cross({...at},s=>{const a=inputs(s);a[1]=held&&s.move==='jump';return a})
   assert.equal(s.move,'miss');assert.match(s.reason,/翻滚/)
 }
 const safe=cross({...at},inputs)
 assert.equal(safe.floor,at.floor-6);assert.equal(safe.rolls,at.rolls+1)
})
test('夜间窄台横向判定生效，盲目按住方向会越过安全区',()=>{
 const at=approach(streets[2],o=>o.kind==='pad')
 const bad=cross({...at},s=>{const a=inputs(s);a[0]=current(s).side;return a})
 assert.match(bad.reason,/窄台/)
 const good=cross({...at},inputs)
 assert.equal(good.i,at.i+1)
})
test('远跳在起跳时锁定助跑速度，空中再冲刺不能补足距离',()=>{
 const at=approach(streets[2],o=>o.kind==='gap'&&!o.drop&&o.end-o.d>9.65)
 const short=cross({...at},s=>inputs(s,s.move==='jump'))
 assert.match(short.reason,/距离不足/)
 assert.equal(cross({...at},inputs).faults,0)
 assert.ok(windowSize({...at,v:10.55},current(at))>1.8)
})
test('吊箱位置随时间变化。相同路线和站位，选择不同时刻通过的结果不同',()=>{
 const site=streets[1],o=site.obstacles[0]
 for(const side of [-1,1]){
   const s=run(site)
   while(loadX(o,s.t)*side<1.88)s.t=++s.n*dt
   s.d=o.d-.2;s.x=3.12;s.v=9
   runStep(s)
   assert.equal(s.move==='miss',side===1)
 }
})
test('S 级要求完美率、稳定落地与用时同时达标',()=>{
 const s=play(streets[0]).s
 assert.equal(runScore(s).grade,'S')
 for(const penalty of [{hard:1},{perfect:29},{faults:1},{t:s.site.goal+.01}])
   assert.equal(runScore({...s,...penalty}).grade,'A')
})

test('按提示延后 158、192、217 毫秒起跳、滑铲和翻滚，冲刺均可完赛',()=>{
 for(const site of streets)for(const delay of [19,23,26]){
   let cue=null
   const {s}=play(site,s=>{
     const o=current(s),a=inputs(s)
     if(!o)return a
     const leap=s.move==='run'&&(o.hole||o.kind==='vault')
     const slide=s.move==='run'&&o.kind==='slide'
     const roll=o.drop&&s.move==='jump'&&toLand(s)<=rollWindow(s)
     if(roll||((leap||slide)&&o.d-s.d<=windowSize(s,o)))cue??=s.n
     else cue=null
     const act=cue!==null&&s.n-cue>=delay
     a[2]=leap&&act
     a[1]=!!((slide||roll)&&act||s.move==='slide'&&s.t-s.since<.64)
     return a
   })
   assert.ok(s.won&&!s.faults,site.name+' '+delay+' '+s.reason)
 }
})
test('12 米飞降及翻滚全程各关节的变换有效，人物跟随落台高度',()=>{
 const scene=new Scene(),human=runner(scene)
 const s=approach(streets[2],o=>o.drop===12)
 const initial=s.floor
 let lowest=0,inverted=false
 while(!s.end&&(s.floor===initial||s.t-s.rollAt<=.55)){
   runStep(s,...inputs(s))
   assert.notEqual(s.move,'miss')
   human.pose(s,s.t)
   human.root.position.y+=s.floor
   scene.updateMatrixWorld(true)
   scene.traverse(node=>assert.ok(node.matrixWorld.elements.every(Number.isFinite)))
   if(s.t-s.rollAt<.52&&Math.abs(human.root.rotation.x+Math.PI)<.1)inverted=true
   lowest=Math.min(lowest,human.root.position.y-initial)
 }
 assert.ok(inverted&&lowest< -11&&lowest> -12)
})
