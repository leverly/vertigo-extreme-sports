import {test} from 'node:test'
import assert from 'node:assert/strict'
import {wires,walk,walkStep,wireScore,cableAt,stride} from '../src/highwire/walk.js'
import {footAt} from '../src/highwire/walker.js'
import {crossing} from '../tools/highwire-driver.mjs'

test('wire remains fixed at both anchors and the support foot stays on it',()=>{
 const s=walk(wires[0])
 for(let i=0;i<840;i++){
  const side=Math.floor(s.steps)%2?-1:1
  const before=footAt(s,side)
  const foot=cableAt(s,before.d)
  assert.equal(before.x,foot.x)
  assert.equal(before.y,foot.y+.022)
  for(const d of [0,s.site.length]){
   const anchor=cableAt(s,d)
   assert.ok(Math.hypot(anchor.x,anchor.y)<1e-12)
  }
  walkStep(s)
  if(Math.floor(s.steps)%2===(side===1?0:1))assert.equal(before.d,footAt(s,side).d)
 }
 assert.ok(!s.end&&s.d>4)
})

test('pole responds with inertia, either direction can recover a tilt',()=>{
 for(const direction of [-1,1]){
  const s=walk(wires[0])
  s.roll=.5*direction
  walkStep(s,-direction)
  assert.ok(-direction*s.pole>0&&Math.abs(s.pole)<1)
  for(let i=0;i<27;i++)walkStep(s,-direction)
  assert.ok(s.roll*direction<.47)
  const before=s.roll
  walkStep(s)
  assert.ok((before-s.roll)*direction>0)
 }
})

test('quick walking gains distance, bracing completes the swing and resumes from rest',()=>{
 const regular=walk(wires[0]),fast=walk(wires[0])
 for(let i=0;i<165;i++){walkStep(regular);walkStep(fast,0,1)}
 assert.ok(fast.d>regular.d*1.2)
 const d=regular.d
 for(let i=0;i<120;i++)walkStep(regular,0,-1)
 assert.ok(regular.d>d&&regular.d<=d+stride)
 assert.ok(Number.isInteger(regular.steps))
 assert.equal(regular.speed,0)
 const stopped=regular.d
 for(let i=0;i<240;i++)walkStep(regular,0,-1)
 assert.equal(regular.d,stopped)
 for(let i=0;i<75;i++)walkStep(regular)
 assert.ok(regular.d>stopped)
})

test('standing still times out, ignoring balance loses and repeated ticks leave the result intact',()=>{
 for(const site of wires){
  for(const pace of [-1,0,1]){
   const s=walk(site)
   while(!s.end)walkStep(s,0,pace)
   const final={...s}
   walkStep(s,1,1)
   assert.deepEqual(s,final)
   assert.equal(s.won,false)
   assert.equal(s.reason,pace===-1?'挑战超时':'失去平衡')
   assert.equal(wireScore(s).pace,0)
  }
 }
})

for(const [index,site] of wires.entries())test(site.name+' full crossing and exact playback using only recorded changes',()=>{
 for(const seed of [index,7,28,94]){
  const run=JSON.parse(JSON.stringify(crossing(site,index,seed)))
  assert.equal(run.grade,'S')
  const s=walk(site,seed)
  let active=0,steer=0,pace=0
  while(!s.end){
   if(run.actions[active]?.[0]===s.n)[,steer,pace]=run.actions[active++]
   walkStep(s,steer,pace)
   assert.ok(Math.abs(s.wind)<=site.wind)
   if(Math.abs(s.gust)>.5)assert.equal(Math.sign(s.wind),Math.sign(s.gust))
   assert.ok(Math.abs(s.d+s.z)<1e-8)
  }
  const result=wireScore(s)
  assert.equal(s.d,site.length)
  assert.equal(s.next,site.gusts.length)
  assert.equal(active,run.actions.length)
  assert.equal(result.points,run.points)
  assert.equal(result.time,run.time)
  assert.ok(result.points<=1000)
 }
})
