import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Controls,recordedAxis} from '../src/controls.js'
import {advanceTour,canWear,courses,cups,daily,dayOf,medal,recommend,restoreTour,total} from '../src/tour.js'
import {dress,kits,team} from '../src/kit.js'
import {craft} from '../src/jetski/craft.js'
import {race,raceStep,seas} from '../src/jetski/race.js'
import {marinePose} from '../src/riding.js'
import {chase} from '../tools/jetski-driver.mjs'
const axis=(h,p={})=>h.axis('KeyA','KeyD',p)
test('转向 · 重叠映射、双 Shift 和触屏独立释放，切走清除输入',()=>{
 const h=new Controls()
 for(const key of ['ShiftLeft','ShiftRight'])h.change('Shift',true,key)
 for(const key of ['KeyA','ArrowLeft',23])h.change('KeyA',true,key)
 h.change('Shift',false,'ShiftLeft')
 h.change('KeyA',false,'ArrowLeft')
 h.change('KeyA',false,23,true)
 assert.equal(axis(h,{fine:0}),-.25)
 h.change('Shift',false,'ShiftRight')
 assert.equal(axis(h),-1)
 h.change('KeyD',true,'KeyD')
 assert.equal(axis(h),0)
 h.clear()
 assert.equal(axis(h),0)
})
test('转向 · 帧间轻点只采一次，反向从低力度开始，原始力度可回看',()=>{
 const h=new Controls()
 h.change('Shift',true,1);h.change('KeyD',true,2);h.change('KeyD',false,2);h.change('Shift',false,1)
 assert.equal(axis(h,{fine:1,curve:1}),.12)
 assert.equal(axis(h),0)
 h.change('KeyD',true,2)
 const log=Array.from({length:23},(_,n)=>[n,axis(h,{curve:1})])
 assert.equal(recordedAxis(log,0),.3)
 assert.equal(recordedAxis(log,21/120),1)
 for(let i=1;i<23;i++)assert.ok(log[i][1]>=log[i-1][1])
 h.change('KeyD',false,2);h.change('KeyA',true,3)
 assert.equal(axis(h,{curve:1}),-.3)
})
test('转向 · 翡翠潟湖加速两秒后点按 100 ms，半秒时记录横移',()=>{
 function steer(curve,fine){
  const s=race(seas[0]),h=new Controls()
  for(let i=0;i<240;i++)raceStep(s,0,1)
  h.change('KeyD',true,'d')
  if(fine!=null)h.change('Shift',true,'shift')
  for(let i=0;i<60;i++){
   if(i===12)h.change('KeyD',false,'d')
   raceStep(s,axis(h,{curve,fine}),1)
  }
  return Math.round(s.x*100)
 }
 assert.deepEqual([steer(0),steer(1),steer(0,1),steer(1,1),steer(0,0),steer(0,2)],[90,40,36,16,23,54])
})
test('水上骑姿 · 预压、旋转、展体、缓冲和回正可按时间反向求解',()=>{
 const s={...race(seas[0]),v:25}
 const rest=marinePose(s,0)
 s.d=s.site.waves[0].d-2
 assert.ok(marinePose(s,0).y<rest.y-.035)
 Object.assign(s,{air:.48,omega:5.95,vy:4})
 const before=marinePose(s,1)
 s.locked=true
 assert.ok(marinePose(s,1).y>before.y)
 const land=age=>marinePose({...s,air:0,d:145,next:1,impact:.96**(age*120)},1+age,false)
 assert.ok(land(.09).y<land(0).y&&land(.09).y<land(.36).y)
 s.locked=false
 assert.deepEqual(marinePose(s,1),before)
})
test('摩托艇三条赛道 · 采样检查左右手到握把的误差，切换镜头保持接触',()=>{
 const prev=global.document
 global.document={createElement:()=>({getContext:()=>({beginPath(){},roundRect(){},fill(){},fillText(){}})})}
 const world=new T.Scene(),pose=craft(world)
 if(prev)global.document=prev
 else delete global.document
 const body=world.getObjectByName('athlete').children[0]
 const arms=body.children.filter(c=>c.isGroup&&c.position.y===.408)
 assert.equal(arms.length,2)
 const bar=arms.map(a=>world.getObjectByName('bar grip '+Math.sign(a.position.x)))
 let maxGap=0
 function measure(s){
  pose(s,s.t,s.n%24===0)
  for(const [i,a] of arms.entries()){
   const hand=a.children[0].localToWorld(new T.Vector3(0,-.323,0))
   maxGap=Math.max(maxGap,hand.distanceTo(bar[i].getWorldPosition(new T.Vector3())))
  }
 }
 for(const site of seas){
  const s=race(site),{actions}=chase(site)
  let i=0
  while(!s.end){
   if(actions[i+1]?.[0]===s.n)i++
   raceStep(s,...actions[i].slice(1))
   if(s.n%6===0)measure(s)
  }
 }
 for(const steer of [-1,1])measure({...race(seas[0]),steer,grip:-1,roll:-steer*.4})
 assert.ok(maxGap<.002,'hand gap '+maxGap)
})
test('巡回赛 · 33 站互不重复，低分不覆盖，刷一站无法反复领星',()=>{
 assert.equal(cups.length,11)
 const t=restoreTour({})
 for(const id of [0,1,2,3,4,5,6,7,9,10,11])for(let i=0;i<3;i++)assert.ok(courses.includes(id+'-'+i))
 assert.equal(courses.length,33)
 assert.equal(advanceTour(t,'0-0',1,'C',false).unlock,kits[1])
 assert.equal(advanceTour(t,'0-0',1,'C',false).gain,0)
 assert.equal(advanceTour(t,'0-0',3,'A',true).gain,2)
 assert.equal(advanceTour(t,'0-0',0,'D',false).gain,0)
 assert.equal(total(t),3)
 for(const key of courses)advanceTour(t,key,3,'S',true)
 assert.equal(total(t),99)
 assert.ok(canWear(t,kits.length-1))
 assert.equal(recommend(t),null)
})
test('巡回赛 · 失败不发星，盖章与 A 级需要在同场达成',()=>{
 assert.equal(medal(0,{}, {points:399,grade:'D'},false),0)
 assert.equal(medal(2,{landed:false},{grade:'A'},true),0)
 assert.equal(medal(6,{won:false},{grade:'B'},false),0)
 assert.equal(medal(6,{won:true},{grade:'A'},false),2)
 assert.equal(medal(6,{won:true},{grade:'C'},true),2)
 assert.equal(medal(6,{won:true},{grade:'A'},true),3)
})
test('巡回赛 · 旧印章继承且不损坏历史，修正未解锁配色',()=>{
 const prefs={stamps:{'1-2':true},logs:[{site:1}],kit:5}
 const t=restoreTour(prefs)
 assert.equal(total(t),2);assert.equal(prefs.kit,0)
 advanceTour(t,'1-2',3,'A',true)
 assert.equal(total(restoreTour(JSON.parse(JSON.stringify(prefs)))),3)
 assert.deepEqual(prefs.logs,[{site:1}])
})
test('今日三项 · 本地跨日、固定种子、分次累计，旧日挑战不计入次日',()=>{
 const now=dayOf(new Date(2026,10,30,23,59))
 assert.equal(dayOf(new Date(2026,11,1,0,1)),now+1)
 const t=restoreTour({}),c=daily(now)
 assert.deepEqual(daily(now),c)
 assert.notDeepEqual(daily(now+1).legs,c.legs)
 for(const leg of c.legs)advanceTour(t,leg,1,'C',false,c)
 assert.equal(t.days[now],0)
 for(const leg of c.legs)advanceTour(t,leg,3,'S',true,c)
 assert.equal(t.days[now],7)
 for(let i=1;i<=10;i++){
  const d=daily(now+i)
  advanceTour(t,d.legs[0],3,'A',true,d)
  assert.equal(t.days[now+i],1)
 }
 assert.equal(Object.keys(t.days).length,7)
})
test('装备 · 只替换玩家选中的材质，原颜色和自发光可无损恢复',()=>{
 const world=new T.Scene(),base={color:0xfd6230,emissive:0x310f00}
 const m=team(new T.MeshStandardMaterial(base)),other=new T.MeshStandardMaterial(base)
 for(const material of [m,other,m])world.add(new T.Mesh(new T.BoxGeometry(),material))
 dress(world,1)
 assert.equal(m.color.getHex(),kits[1].color);assert.equal(other.color.getHex(),base.color)
 assert.ok(Number.isFinite(m.emissive.g))
 dress(world,0)
 assert.equal(m.color.getHex(),base.color);assert.equal(m.emissive.getHex(),base.emissive)
})
