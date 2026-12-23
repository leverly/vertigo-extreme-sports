import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {zones} from '../src/skydive/drop.js'
import {relief,waterLine} from '../src/skydive/topography.js'
import {terrain} from '../src/skydive/biomes.js'
import {seabirds} from '../src/seabirds.js'

for(const zone of zones)test('风景 · '+zone.name+' 保留完整跳区，水深与三角网格吻合',()=>{
 const scene=new T.Scene(),map=new T.Texture()
 const alpine=zone.id==='glacier'
 terrain(scene,zone,map,map,alpine?map:null,alpine?map:null)
 const [land]=scene.children
 const water=scene.children.find(o=>o.material.userData.sunWater)
 const {position:p}=land.geometry.attributes
 const {depthM,position:wp}=water.geometry.attributes
 assert.equal(water.position.x,zone.x)
 assert.equal(water.position.z,-zone.d)
 assert.equal(water.geometry.index,land.geometry.index)
 let ocean=0,coast=0,peak=0
 for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),y=p.getY(i)
   assert.ok(Number.isFinite(y))
   assert.equal(wp.getY(i),waterLine)
   assert.ok(Math.abs(y+depthM.getX(i)-waterLine)<.0002)
   if(Math.hypot(x,z)<=585)assert.equal(y,0)
   if(y<waterLine)ocean++
   if(Math.abs(y-waterLine)<5)coast++
   peak=Math.max(peak,y)
 }
 assert.ok(ocean&&coast&&peak>50)
 assert.equal(relief(zone.id,400,400),0)
 if(alpine)assert.ok(peak>900)
 for(const obj of scene.children.filter(o=>o.isInstancedMesh)){
   assert.ok(obj.count>0&&obj.count<=obj.instanceMatrix.count)
   obj.computeBoundingSphere()
   assert.ok(Number.isFinite(obj.boundingSphere.radius))
 }
})

test('风景 · 飞鸟在暂停及回放跳转后保持同一位置',()=>{
 const scene=new T.Scene(),tick=seabirds(scene,[[-18,-17,-112,17,5]])
 const vertices=scene.children[0].geometry.attributes.position.array
 tick(1.25)
 const frame=vertices.slice()
 assert.ok(frame.every(Number.isFinite))
 tick(8)
 assert.notDeepEqual(vertices,frame)
 tick(1.25)
 assert.deepEqual(vertices,frame)
})
