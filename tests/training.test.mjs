import {medal} from '../src/tour.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {earns,Review,ghostAt,snapshot} from '../src/training.js'
import {sites,advance,jump,score} from '../src/physics.js'
import {run as flyCourse,controls} from '../tools/fly-course.mjs'
import {routes,fly,flyStep,flightScore} from '../src/flight.js'
import {zones,drop,descend,forecast,optimum,dropScore} from '../src/skydive/drop.js'
import {play} from '../tools/parkour-driver.mjs'
import {streets,run,runStep,runScore} from '../src/parkour/run.js'
import {rideSnow} from '../tools/snowboard-driver.mjs'
import {slopes,board,snowboardStep,snowScore} from '../src/snowboard/run.js'
import {rideWave} from '../tools/surf-driver.mjs'
import {breaks,surfScore} from '../src/surf/swell.js'
import {passages,launchKayak,paddleStep,channel,braceZone,kayakScore} from '../src/kayak/paddle.js'
import {crossPassage} from '../tools/kayak-driver.mjs'
import {crossing} from '../tools/highwire-driver.mjs'
import {wires} from '../src/highwire/walk.js'
import {seas,oldLagoon,race as jet,raceScore as js,raceStep as jstep} from '../src/jetski/race.js'
import {chase} from '../tools/jetski-driver.mjs'
import {driveStage} from '../tools/moto-driver.mjs'
import {driveGP} from '../tools/f1-driver.mjs'
import {ride,rideStep,rideScore,trails} from '../src/moto/ride.js'
import {race,raceStep,elapsed,raceScore} from '../src/f1/race.js'
import {circuits} from '../src/f1/circuits.js'
function jumper(site){
 const s=jump(site,site.target)
 let side=0
 while(!s.end){
  if(s.n%24===0){
   const drift=s.roll+s.rate*.3
   side=Math.abs(drift)>.06?-Math.sign(drift):0
  }
  advance(s,side,s.t<1.1)
 }
 return {s}
}
function skydive(site){
 const s=drop(site)
 let a=0,b=0
 while(!s.end){
  let e=s.t>3&&s.chain<site.goal&&!s.trick?(s.lastDir===1?-2:2):0
  if(!s.opened&&s.y<optimum||!s.brake&&s.y<4.4)e=1
  if(s.opening===1&&s.n%72===0){
   const {dx,dz}=forecast(s)
   a=s.y>15&&Math.abs(dx)>3?Math.sign(dx):0
   b=s.y>15&&Math.abs(dz)>3?Math.sign(dz):0
  }
  descend(s,a,b,e)
 }
 return {s}
}
const goals=[[0,sites,jumper,score],[1,routes,flyCourse],[2,zones,skydive],[3,streets,play],[4,trails,driveStage],[5,slopes,rideSnow],[6,circuits,driveGP],[7,breaks,rideWave],[9,seas,chase,js],[10,passages,crossPassage],[11,wires,site=>{const r=crossing(site,0);return {s:{...r,site,t:r.time}}},s=>s]]
for(const [id,levels,drive,grade] of goals){
 test('护照目标 · 项目 '+id+' 三个场地可用离散输入达成',()=>{
  for(const site of levels){
   const {s}=drive(site)
   const result=(grade??({1:flightScore,2:dropScore,3:runScore,4:rideScore,5:snowScore,6:raceScore,7:surfScore,10:kayakScore})[id])(s)
   assert.ok(earns(id,s,result),site.name)
   assert.equal(medal(id,s,result,true),3,site.name+' 巡回赛三星')
  }
 })
}
function fork(x){
 const site=passages[0],s=launchKayak(site)
 let a=0
 while(s.d<151&&!s.end){
  if(s.n%12===0){
   const error=(s.d<99?channel(site,s.d+5):x)-s.x-s.dx*.63
   a=Math.abs(error)>.45?Math.sign(error):0
  }
  paddleStep(s,a,+(s.d<35||s.d>105),braceZone(s)&&!s.braced)
 }
 return s
}
test('长风岬两条水路都能无碰撞过标，急流快一秒以上，背风多保留二十点体力',()=>{
 const safe=fork(-7.5),fast=fork(-14.5)
 for(const s of [safe,fast])assert.equal(s.hits+s.miss,0)
 assert.ok(safe.split.time>fast.split.time+1)
 assert.ok(safe.split.energy>fast.split.energy+20)
})
test('摩托艇直冲、走线、花式有三档明确回报，旧版输入仍能复现',()=>{
 function straight(site){
  const s=jet(site)
  while(!s.end)jstep(s,0,1)
  return s
 }
 const old=straight(oldLagoon),site=seas[0],idle=straight(site)
 const safe=chase(site,'pass').s,expert=chase(site).s
 assert.equal(old.t.toFixed(2),'55.73');assert.equal(old.hits,9)
 assert.equal(js(idle).first,false);assert.equal(js(idle).grade,'C')
 assert.ok(js(safe).first&&!safe.flips)
 assert.ok(expert.flips===5&&expert.t+2<safe.t)
})
test('松湖林道直冲只能得 C，复盘优先定位掉速最严重的落地',()=>{
 const s=ride(trails[0]),review=new Review(4,true)
 while(!s.end){review.read(s);rideStep(s,0,1)}
 assert.equal(rideScore(s).grade,'C')
 assert.equal(s.clean,0);assert.ok(!earns(4,s,rideScore(s)))
 const event=review.events[review.focus()]
 assert.equal(event.loss,Math.max(...review.events.map(e=>e.loss)))
 assert.match(event.label,/损失/)
 assert.ok(ghostAt(review.trace,{n:1200,d:0}).gap<0)
 const old=ride({...trails[0],classic:true})
 while(!old.end)rideStep(old,0,1)
 assert.equal(old.t.toFixed(2),'73.12')
})
test('F1 无静止尾流，首直道只踩油门不白送名次，练习不改变录像对手',()=>{
 const s=race(circuits[0])
 while(s.t<4)raceStep(s,0,0,false)
 assert.equal(s.draft,0)
 const raceStart=race(circuits[0])
 while(raceStart.d<circuits[0].turns[0].start){raceStep(raceStart,0,1,false);assert.equal(raceStart.rank,6)}
 const frame=snapshot(raceStart),d=frame.rivals[0].d
 raceStep(raceStart,1,1,true)
 assert.equal(frame.rivals[0].d,d)
 assert.notEqual(d,raceStart.rivals[0].d)
})
test('雪峰山谷全风况直飞只获第一环',()=>{
 for(let seed=0;seed<97;seed++){
  const s=fly(routes[0],seed)
  while(!s.end)flyStep(s)
  assert.equal(s.mask,1)
 }
})
test('跑酷横梁区分没按、抢按、提前松开与完成动作',()=>{
 function beam(at,until){
  const s=run(streets[0])
  while(!s.faults&&s.t<7)runStep(s,0,s.t>=at&&s.t<until,s.n===342)
  return s
 }
 assert.match(beam(10,11).reason,/未起滑/)
 assert.match(beam(4,7).reason,/起滑太早.*按下.*撞梁/)
 assert.match(beam(5.1,5.2).reason,/松手太早.*松开/)
 assert.equal(beam(5.41,7).i,2)
})
test('被动离台不给花式分，错过过多旗门立刻告知失去达标机会',()=>{
 const s=board(slopes[0])
 while(!s.end&&!s.air)snowboardStep(s)
 const gatePoints=s.points
 assert.equal(s.passed,1)
 while(!s.end&&!s.clean)snowboardStep(s)
 assert.ok(s.clean);assert.equal(s.points,gatePoints)
 assert.match(s.note,/安全通过/)
 while(!s.end&&!s.outOfReach)snowboardStep(s)
 assert.ok(s.outOfReach&&!s.end)
 assert.ok(s.passed+s.site.gates.length-s.gate<s.site.quota)
})
test('翻转偏差和松键时刻可以复现，姿态分与实际回正精度一致',()=>{
 function flip(hold){
  const s=jump(sites[0],sites[0].target)
  while(!s.end)advance(s,0,s.t<hold)
  return s
 }
 const late=flip(1.5),early=flip(1.04)
 assert.equal(late.flip,1);assert.equal(early.flip,1)
 assert.ok(late.pullTurns>1.3&&early.pullTurns<1)
 assert.ok(late.releaseAt>early.releaseAt)
 assert.ok(score(early).form>score(late).form+100)
})
test('雪峰山谷两条线在 97 种风况下均可全穿环着陆，低位线更快到达第三环',()=>{
 const site=routes[0],gates=site.gates.slice()
 gates[1]=gates[1].low
 const lowSite={...site,gates}
 for(let seed=0;seed<97;seed++){
  const split=[]
  for(const low of [false,true]){
   let third
   const {s}=flyCourse(site,seed,s=>{
    if(s.gate===3)third??=s.prevGateTime
    return controls(low?{...s,site:lowSite}:s)
   })
   assert.equal(s.lowLine,low)
   assert.ok(s.landed&&s.hit===site.gates.length)
   split.push(third)
  }
  assert.ok(split[0]-split[1]>.2,'seed '+seed+' '+split)
 }
})
