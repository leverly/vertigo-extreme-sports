import test from 'node:test'
import assert from 'node:assert/strict'
import {Review,snapshot,earns} from '../src/training.js'
import {practiceResult,practiceTicks,targetFor,displayedTime,inputIndex,replayInputs} from '../src/practice.js'
import {seas,race as jet,raceStep as jetStep} from '../src/jetski/race.js'
import {dt,sites,jump,advance} from '../src/physics.js'
import {zones,drop,descend} from '../src/skydive/drop.js'
import {fly,routes,flyStep} from '../src/flight.js'
import {wires,walk,walkStep,wireWarning} from '../src/highwire/walk.js'
import {breaks,surf,surfStep} from '../src/surf/swell.js'
import {rideWave} from '../tools/surf-driver.mjs'
import {passages,launchKayak,paddleStep} from '../src/kayak/paddle.js'
import {crossPassage} from '../tools/kayak-driver.mjs'
import {slopes,board,snowboardStep} from '../src/snowboard/run.js'
import {trails,ride,rideStep} from '../src/moto/ride.js'
import {streets,run,runStep} from '../src/parkour/run.js'
import {circuits} from '../src/f1/circuits.js'
import {race,raceStep} from '../src/f1/race.js'
import {driveGP} from '../tools/f1-driver.mjs'

function simulate(id,s,step,controls=()=>[],until=Infinity){
 const r=new Review(id)
 r.read(s)
 while(!s.end&&s.n<until){
  step(s,...controls(s))
  r.read(s)
 }
 return r
}
function replay(actions){
 let i=0,input=[]
 return s=>{
  if(actions[i]?.[0]===s.n)input=actions[i++].slice(1)
  return input
 }
}
function compare(id,base,step,target,controls){
 const s=snapshot(base),review=simulate(id,s,step,controls,base.n+practiceTicks)
 return practiceResult(target,base,s,review)
}
const full=()=>[0,1]
test('摩托艇 · 同一浮门，刹车未到、再次漏门、修正穿过有三种结果',()=>{
 const r=simulate(9,jet(seas[0]),jetStep,full)
 const e=r.events[r.focus()],base=jet(seas[0])
 assert.equal(e.key,'gate3')
 simulate(9,base,jetStep,full,e.n-360)
 const check=f=>compare(9,base,jetStep,e,f)
 assert.equal(check(()=>[0,-1]).status,'pending')
 assert.equal(check(full).status,'miss')
 assert.match(check(full).detail,/偏右 .*A 向左/)
 const good=check(s=>[s.n-base.n<72?-1:0,1])
 assert.equal(good.status,'done')
 assert.match(good.headline,/通过第 3/)
})
test('冲浪 · 默认致命落水，仍能选择漏切点，练习通过同一浪管',()=>{
 for(const site of breaks){
  const r=simulate(7,surf(site),surfStep)
  const e=r.events[r.focus()]
  assert.match(e.label,/被浪头拍倒/)
  assert.notEqual(r.focus(),0)
  assert.equal(targetFor(r.events,0,false,r.events[0]),r.events[0])
  const success=simulate(7,surf(site),surfStep,replay(rideWave(site).actions))
  assert.equal(success.events.length,site.tubes.length)
  assert.ok(success.events.every(e=>!e.bad))
 }
 const r=simulate(7,surf(breaks[0]),surfStep)
 const t=r.events[r.focus()],base=surf(breaks[0])
 simulate(7,base,surfStep,undefined,t.n-360)
 const good=compare(7,base,surfStep,t,s=>[0,s.d<231])
 assert.equal(good.status,'done')
 assert.match(good.headline,/穿过第 1/)
 const bad=compare(7,surf(breaks[0]),surfStep,r.events[0],()=>[0,true])
 assert.match(bad.headline,/滑出浪底/)
})
test('单板 · 局中最近失误与回放指定目标独立，拖过后不追溯',()=>{
 const r=simulate(5,board(slopes[0]),snowboardStep,full,17/dt)
 const [a,b]=r.events.slice(-2)
 assert.equal(targetFor(r.events,13/dt,true).key,'gate5')
 assert.equal(targetFor(r.events,13/dt,false,a),a)
 assert.equal(targetFor(r.events,a.n,false,a),b)
})
test('跳伞 · 三跳区单次或同向重复不盖章，交替达到各场目标才算',()=>{
 for(const site of zones){
  const state={site,landed:true,opened:1,brake:1,auto:false,rolls:site.goal,chain:1}
  assert.ok(!earns(2,state))
  assert.ok(earns(2,{...state,chain:site.goal}))
  assert.ok(!earns(2,{...state,chain:site.goal,auto:true}))
 }
 const s=drop(zones[0])
 const r=simulate(2,s,descend,s=>[0,0,s.n===300?-2:[2316,5268].includes(s.n)?1:0])
 assert.ok(s.landed&&s.brake&&!s.auto)
 assert.equal(s.chain,1)
 assert.ok(!earns(2,s))
 assert.equal(r.events[r.focus()].key,'rolls')
})
test('F1 · 首弯三次碰撞合并在同一圈，制动停车不能算通过',()=>{
 const site=circuits[0],r=simulate(6,race(site),raceStep,full)
 const e=r.events[r.focus()]
 assert.equal(e.contacts,3)
 assert.equal(displayedTime(e.n,6).toFixed(2),'7.77')
 assert.equal(r.events.filter(e=>e.key==='turn1-1').length,1)
 assert.ok(r.events.some(e=>e.key==='turn2-1'))
 const s=race(site)
 simulate(6,s,raceStep,full,e.n-480)
 assert.equal(compare(6,s,raceStep,e,()=>[0,-1]).status,'pending')
 assert.equal(compare(6,s,raceStep,e,full).status,'miss')
 const early=compare(6,race(site),raceStep,e,replay(driveGP(site).actions))
 assert.equal(early.status,'pending')
 const base=race(site),control=replay(driveGP(site).actions)
 simulate(6,base,raceStep,control,650)
 assert.equal(compare(6,base,raceStep,e,control).status,'done')
})
test('钢丝 · 291 个无输入风况，提前预警且不改变实际失衡时间',()=>{
 for(const site of wires)for(let seed=0;seed<97;seed++){
  const s=walk(site,seed)
  let warning,red
  while(!s.end){
   walkStep(s)
   if(wireWarning(s))warning??=s.t
   if(Math.abs(s.roll)>.92||s.alarm>.1)red??=s.t
  }
  assert.ok(!s.won&&s.t-warning>=.60&&warning<red)
 }
})
test('蹦极 · 从离台练，未翻转、回正不足和准确展体分别反馈',()=>{
 const site=sites[0],base=jump(site,site.target)
 const e=simulate(0,snapshot(base),advance,s=>[0,s.t<1.1]).events[0]
 assert.equal(e.n*dt,e.lead)
 for(const [hold,status] of [[0,'pending'],[.8,'miss'],[1.1,'done']]){
  const result=compare(0,base,advance,e,s=>[0,s.t<hold])
  assert.equal(result.status,status)
  assert.match(result.headline,/姿态/)
 }
})
test('越野摩托 · 对比同一飞坡的速度损失',()=>{
 const s=ride(trails[0]),r=simulate(4,snapshot(s),rideStep,full)
 const e=r.events[r.focus()]
 simulate(4,s,rideStep,full,e.n-360)
 const result=compare(4,s,rideStep,e,()=>[])
 assert.equal(result.status,'done')
 assert.match(result.detail,/103 → 0/)
})
test('跑酷 · 通过原障碍后另一次失误单列',()=>{
 const base=run(streets[0]),r=simulate(3,snapshot(base),runStep,undefined,444)
 const result=compare(3,base,runStep,r.events[0],s=>[0,false,s.n===342])
 assert.equal(result.status,'done')
 assert.match(result.detail,/另有失误/)
})
test('皮划艇 · 全程成功仍记录每道横浪与已完成的分流',()=>{
 for(const site of passages){
  const r=simulate(10,launchKayak(site),paddleStep,replay(crossPassage(site).actions))
  assert.equal(r.events.filter(e=>e.key.startsWith('front')).length,site.fronts.length)
  if(site.rank===1)assert.ok(r.events.find(e=>e.key==='fork').split.time>0)
 }
})
test('翼装 · 轨迹中间接管不重复计算已开伞和旧失误',()=>{
 const s=fly(routes[0])
 while(!s.opened)flyStep(s)
 const review=simulate(1,s,flyStep,undefined,s.n+2)
 assert.equal(review.events.length,0)
})
test('录像 · 按操作变化跳转，区分冲浪、翻转、滑铲、拉刹与转体',()=>{
 const keys=(id,...values)=>replayInputs(id,[[0,...values]])[0].label
 assert.equal(keys(7,1,true),'A + 空格')
 assert.equal(keys(9,0,1,-1),'W + Q')
 assert.equal(keys(2,1,0,-2),'D + Q')
 assert.equal(keys(2,0,0,1),'空格')
 assert.equal(keys(3,-1,true,false,true),'A + W + S')
 assert.equal(keys(5,1,0,true,1),'D + 空格 + E')
 const changes=replayInputs(1,[[0,0,1],[6,0,1],[31,1,0],[32,0,0]])
 assert.equal(changes.length,3)
 assert.equal(inputIndex(changes,31*dt),1)
 assert.equal(inputIndex(changes,32*dt),2)
})
