import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {dt,sites,jump,advance} from '../src/physics.js'
import {trails,ride,rideStep,rough} from '../src/moto/ride.js'
import {bike} from '../src/moto/bike.js'
import {tyreRadius,riderPose} from '../src/moto/dynamics.js'
import {driveStage} from '../tools/moto-driver.mjs'
import {footAt,runner} from '../src/parkour/runner.js'
import {streets} from '../src/parkour/run.js'
import {play} from '../tools/parkour-driver.mjs'
import {athlete} from '../src/athlete.js'
import {pilot} from '../src/pilot.js'
import {fly,flyStep,routes} from '../src/flight.js'
import {zones,drop,descend} from '../src/skydive/drop.js'
import {harness} from '../src/air-motion.js'

function close(a,b,tol=1e-8){assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`)}
const point=(...coords)=>new T.Vector3(...coords)
const stage=trails[0]

test('摩托 · 在硬地按三维路程滚动，松软路面给油时只有后轮打滑',()=>{
 let dry=0,soft=0
 for(const site of trails){
  let prev
  driveStage(site,26,s=>{
   if(prev&&!prev.air&&!s.air){
    const travel=Math.hypot(s.x-prev.x,s.y-prev.y,s.z-prev.z)
    close((s.frontSpin-prev.frontSpin)*tyreRadius,travel)
    const rear=(s.spin-prev.spin)*tyreRadius
    if(rough(site,prev.d)&&s.drive>0&&s.v>=6){close(rear,travel*1.065);soft++}
    else {close(rear,travel);dry++}
   }
   prev={...s}
  })
 }
 assert.ok(dry>10000&&soft>100)
 const s=ride(stage)
 for(let i=0;i<120;i++)rideStep(s)
 assert.equal(s.frontSpin+s.spin,0)
})

test('摩托 · 离地时前轮靠惯性，后轮响应油门和刹车',()=>{
 const s=ride(stage)
 while(!s.air&&!s.end)rideStep(s,0,1,true)
 assert.ok(s.air)
 const b={...s},entry=s.frontRate
 for(let i=0;i<42;i++){rideStep(s,0,1);rideStep(b,0,-1)}
 assert.ok(s.air&&b.air)
 close(s.frontSpin,b.frontSpin)
 assert.ok(s.frontRate<entry&&s.frontRate>entry*.95)
 assert.ok(s.rearRate>entry&&b.rearRate<entry)
})

test('摩托 · 前后悬挂分开受力，刹车后移，落地收膝后回升',()=>{
 const a=ride(stage)
 while(a.t<2)rideStep(a,0,1)
 const b={...a}
 let squat=0,dive=0
 for(let i=0;i<48;i++){
  rideStep(a,0,1);rideStep(b,0,-1)
  // Average across the last 0.2 s so one rut cannot mask weight transfer.
  if(i>=24){
   squat+=a.shockTravel-a.forkTravel
   dive+=b.forkTravel-b.shockTravel
  }
 }
 assert.ok(riderPose(b,b.t).z-riderPose(a,a.t).z>.15)
 assert.ok(dive/24>.03&&squat/24>.015)
 const samples=[]
 driveStage(stage,26,s=>{
  if([840,899,960].includes(s.n))samples.push(riderPose(s,s.t))
 })
 const [flying,landing,recovery]=samples
 assert.ok(flying.y-landing.y>.1&&recovery.y-landing.y>.05)
 assert.ok(landing.knees>flying.knees+.12&&landing.elbow>recovery.elbow)
})

test('摩托 · 车轮转向正确，高速淡出辐条，暂停后几何和胎纹复原',()=>{
 const scene=new T.Scene(),pose=bike(scene,new T.MeshStandardMaterial())
 const s=ride(stage),wheel=scene.getObjectByName('front wheel')
 pose(s,false,s.t,true,0)
 const start=wheel.rotation.x
 while(s.t<4)rideStep(s,0,1)
 pose(s,false,s.t,true,0)
 const rest=wheel.children.filter(o=>o.visible)
 const angle=wheel.rotation.x
 rideStep(s,0,1)
 pose(s,false,s.t,true,1/120)
 close(wheel.rotation.x-angle,-s.frontRate*dt)
 const moving=wheel.children.filter(o=>o.visible)
 assert.equal(rest.filter(o=>!moving.includes(o)).length,2)
 assert.equal(moving.filter(o=>!rest.includes(o)).length,2)
 pose(s,false,s.t,true,0)
 close(wheel.rotation.x,start-s.frontSpin)
 assert.ok(wheel.children.every(o=>o.visible===rest.includes(o)))
})

test('摩托 · 三条赛道手心贴把、靴底贴踏板，倒序定位不依赖中间帧',()=>{
 const scene=new T.Scene(),pose=bike(scene,new T.MeshStandardMaterial())
 const frame=scene.getObjectByName('sprung frame'),bars=scene.getObjectByName('steering head')
 const parts=[-1,1].map(side=>{
  const name=side<0?'left':'right'
  return {side,glove:scene.getObjectByName(name+' glove'),boot:scene.getObjectByName(name+' boot')}
 })
 function check(s){
  const p=pose(s,false,s.t)
  for(const {side,glove,boot} of parts){
   const handle=bars.localToWorld(point(side*.38,.162,.052))
   const palm=glove.localToWorld(point(0,-.065,0))
   const peg=frame.localToWorld(point(side*.203,.335,.06))
   const sole=boot.localToWorld(point(0,-.108,0))
   close(handle.distanceTo(palm),0,.003)
   close(peg.distanceTo(sole),0,.003)
  }
  return p
 }
 for(const site of trails){
  const poses=[]
  driveStage(site,26,s=>{
   if(s.n%23===0)poses.push([{...s},check(s)])
  })
  for(const [s,p] of poses.reverse())assert.deepEqual(check(s),p)
 }
})

test('跑酷 · 不同速度下脚掌支撑阶段不滑步，起飞、腾空、落地姿态有别',()=>{
 for(const v of [5,7.5,9,11]){
  const a=footAt(.02,v),b=footAt(.08,v)
  close(a[0],.11);close(b[0],.11)
  close(b[1]-a[1],v*.06*2/(1.62+.216*v))
 }
 const rig=runner(new T.Scene()),angles=[]
 let last
 play(streets[0],undefined,s=>{
  if(s.t<7||s.t>9)return
  rig.pose(s,s.t)
  if(s.event==='jump')assert.ok(Math.abs(rig.chest.rotation.x-last)<.03)
  last=rig.chest.rotation.x
  if([905,962,1016].includes(s.n))angles.push(rig.limbs.map(l=>l.hip.rotation.x))
 })
 assert.equal(angles.length,3)
 for(const [i,j] of [[0,1],[1,2]]){
  assert.ok(angles[i].some((x,k)=>Math.abs(x-angles[j][k])>.34))
 }
})

test('翼装 · 反方向压弯改变肘、膝和头部朝向',()=>{
 const rig=pilot(new T.Scene())
 function bank(direction){
  const s=fly(routes[0])
  for(let i=0;i<96;i++)flyStep(s,direction,0,false)
  rig.pose(s,s.t,false)
  return [rig.arms[0].elbow.rotation.x,rig.legs[0].knee.rotation.x,rig.head.rotation.y]
 }
 const a=bank(1),b=bank(-1)
 assert.ok(a.every((n,i)=>Math.abs(n-b[i])>.07))
})

test('跳伞 · 伞绳受力后双腿摆荡，余摆逐渐减弱，近地准备着陆',()=>{
 const s=drop(zones[0])
 while(!s.opened&&!s.end)descend(s,0,0,s.y<=265?1:0)
 const poses=[]
 for(const age of [1.32,1.75,2.36,6.2]){
  while(s.t<s.opened+age)descend(s,0,0,0)
  poses.push(harness(s,false))
 }
 assert.ok(poses[0].pull>.99&&poses[1].kick-poses[2].kick>.22)
 assert.ok(Math.abs(poses[3].kick)<.06)
 assert.equal(poses[3].landing,0)
 while(!s.end)descend(s,0,0,0)
 assert.equal(harness(s).landing,1)
})

test('蹦极 · 绳索受力后收臂，回弹时躯干缓冲，脚踝绑点保持连续',()=>{
 const rig=athlete(new T.Scene()),s=jump(sites[0],.77)
 let last,spread,loaded
 while(s.t<7.8){
  advance(s)
  const ankle=rig.pose(s,0,s.t).clone()
  if(last)assert.ok(ankle.distanceTo(last)<dt*45)
  last=ankle
  if(s.n===420)spread=rig.arms[1].arm.rotation.z
  if(s.n===780){
   assert.ok(spread-rig.arms[1].arm.rotation.z>.4)
   loaded=rig.body.rotation.x
  }
 }
 assert.ok(s.vy>0&&rig.body.rotation.x<loaded-.12)
})
