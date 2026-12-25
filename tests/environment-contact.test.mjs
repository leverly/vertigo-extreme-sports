import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {windTab} from '../src/wind-tab.js'
import {detailSort,visibleCount} from '../src/detail-range.js'
import {palmDetail} from '../src/skydive/landscape.js'
import {palm} from '../src/palms.js'
import {surfaceTrace} from '../src/surface-trace.js'
import {slopes,board,snowboardStep} from '../src/snowboard/run.js'
import {trails,ride,rideStep} from '../src/moto/ride.js'
import {breaks,surf,surfStep} from '../src/surf/swell.js'
import {circuits} from '../src/f1/circuits.js'
import {race,raceStep} from '../src/f1/race.js'
import {seas,race as jet,raceStep as jetStep} from '../src/jetski/race.js'
import {passages,launchKayak,paddleStep} from '../src/kayak/paddle.js'

test('路边碎石 · 可逆剔除只移除远处实例，倒放时恢复所有近景',()=>{
 const items=[.09,.2,1,1.8].map(r=>[new T.Matrix4().makeScale(r,r,r).setPosition(0,0,-700)])
 const {detailStarts,detailEnd}=detailSort(items,.002,1)
 const count=d=>visibleCount(detailStarts,d,detailEnd)
 assert.equal(count(690),4)
 assert.ok(count(0)<4)
 assert.equal(count(1900),0)
 assert.equal(count(690),4)
})

test('跳伞 · 在高度切换细节时树木数量与位置保持一致',()=>{
 const parent=new T.Group(),trees=new T.InstancedMesh(palm(),new T.MeshLambertMaterial(),6)
 parent.add(trees)
 const heights=[11,13,9,16,18,8]
 heights.forEach((r,i)=>{
  trees.setMatrixAt(i,new T.Matrix4().makeScale(r,r,r).setPosition(i,0,0))
  trees.setColorAt(i,new T.Color('white'))
 })
 const change=palmDetail(parent,trees)
 for(const altitude of [1460,505,318,11,1480]){
  change(altitude)
  const visible=new Set()
  for(const mesh of parent.children)if(mesh.visible)for(let i=0;i<mesh.count;i++){
   const m=new T.Matrix4()
   mesh.getMatrixAt(i,m)
   const x=m.elements[12]
   assert.equal(m.elements[0],heights[x]);visible.add(x)
  }
  assert.equal(visible.size,6)
 }
 assert.ok(parent.children[1].geometry.index.count<trees.geometry.index.count/3)
})

test('风带 · 固定挂点，随风换向，暂停和减弱动态时不抖动',()=>{
 const parent=new T.Object3D()
 parent.rotation.x=Math.PI/2
 const update=windTab(parent,[0,0,0],.54,.092,1,true)
 const p=parent.children[0].geometry.attributes.position
 function sample(wind,t,motion){
  update({site:{},t,wind},motion)
  const mid=i=>new T.Vector3().fromBufferAttribute(p,i).lerp(new T.Vector3().fromBufferAttribute(p,i+1),.5)
  assert.equal(mid(0).length(),0)
  let length=0
  for(let i=2;i<p.count;i+=2)length+=mid(i).distanceTo(mid(i-2))
  assert.ok(Math.abs(length-.54)<1e-5)
  return mid(p.count-2)
 }
 assert.ok(sample(8,1,true).x>.4)
 assert.ok(sample(-8,1,true).x<-.4)
 assert.deepEqual(sample(6,1,false),sample(6,3,false))
 assert.deepEqual(sample(5,2,true),sample(5,2,true))
})

for(const [site,create,step,args] of [
 [slopes[0],board,snowboardStep,[0,1,false,0]],
 [trails[0],ride,rideStep,[0,1,false]],
 [circuits[2],race,raceStep,[0,1,false]],
 [breaks[0],surf,surfStep,[0,false]],
 [seas[0],jet,jetStep,[0,1,0]],
 [passages[0],launchKayak,paddleStep,[0,1,false]]
]){
 test(site.name+' · 路面痕迹和水花可由回放逐点重建，重试清空历史',()=>{
  const {mesh,buffer,draw}=surfaceTrace(new T.Scene(),site)
  const s=create(site),frames=[]
  for(let i=0;i<408;i++){
   frames.push({...s});buffer.write(s);step(s,...args)
  }
  const read=()=>{
   const {index,drawRange,attributes}=mesh.geometry
   const keys=index.array.slice(0,drawRange.count)
   assert.ok(mesh.visible&&keys.length>0)
   return Object.values(attributes).flatMap(a=>Array.from(keys,i=>[a.getX(i),a.getY(i),a.getZ(i)]).flat())
  }
  const frozen=JSON.stringify(s)
  draw(s)
  const live=read()
  assert.ok(live.every(Number.isFinite))
  buffer.clear()
  draw(s);assert.ok(!mesh.visible)
  draw(s,frames);assert.deepEqual(read(),live)
  draw(frames[40],frames);draw(s,frames);assert.deepEqual(read(),live)
  assert.equal(JSON.stringify(s),frozen)
 })
}

test('单板 · 腾空与重生边界不拉出跨越断崖的痕迹',()=>{
 const site=slopes[0],{mesh,buffer,draw}=surfaceTrace(new T.Scene(),site)
 const s=board(site)
 for(let i=0;i<120;i++){
  buffer.write(s);snowboardStep(s,0,1,false,0)
 }
 draw(s)
 assert.ok(mesh.visible)
 for(let n=120;n<320;n++)buffer.write({...s,n,air:1})
 draw({...s,n:320,air:0});assert.ok(!mesh.visible)
 draw({...s,reset:1});assert.ok(!mesh.visible)
})
