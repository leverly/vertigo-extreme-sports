import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {jumper,skydiveCamera} from '../src/skydive/diver.js'
import {drop,zones,descend} from '../src/skydive/drop.js'
import {pilot} from '../src/pilot.js'
import {athlete} from '../src/athlete.js'
import {World} from '../src/world.js'
import {fly,routes,flyStep} from '../src/flight.js'
import {jump,sites,advance} from '../src/physics.js'

const camera=()=>new T.PerspectiveCamera(54,1.6,.18,12500)
const ray=new T.Raycaster(),target=new T.Vector3(),direction=new T.Vector3()
function sight(cam,head,offsetX=0,offsetY=0){
 const centre=new T.Vector3(0,.13,-.01).applyMatrix4(head.matrixWorld)
 target.set(offsetX,offsetY,0).applyQuaternion(cam.quaternion).add(centre)
 ray.set(cam.position,direction.subVectors(target,cam.position).normalize())
 ray.far=cam.position.distanceTo(target)
 return ray
}
function visibleHelmet(scene,cam,head){
 const visible=[],helmet=new Set()
 head.traverse(o=>helmet.add(o))
 scene.traverseVisible(o=>{if(o.isMesh)visible.push(o)})
 return [[0,0],[.08,0],[-.08,0],[0,.08],[0,-.08]].filter(([x,y])=>{
   const hit=sight(cam,head,x,y).intersectObjects(visible,false)[0]
   return hit&&helmet.has(hit.object)
 }).length
}

test('跳伞 · 三个跳区手动、翻滚中和自动开伞，伞面与背包均不遮住头盔中心',()=>{
 const scene=new T.Scene(),pose=jumper(scene),cam=camera()
 const canopy=scene.getObjectByName('canopy'),pack=scene.getObjectByName('pack')
 for(const [i,site] of zones.entries()){
   const s=drop(site)
   while(!s.end&&s.opening<1){
     const manual=i!==2&&s.y<=265
     const roll=i===1&&s.y<298&&!s.trick
     descend(s,0,0,manual?1:roll?2:0)
     if(!s.opened||s.opening===0)continue
     const head=pose(s,s.t,false)
     scene.updateMatrixWorld()
     for(const view of [0,2]){
       skydiveCamera(s,head,cam,view,s.t,i!==2,0)
       cam.updateMatrixWorld()
       const blocked=sight(cam,head).intersectObjects([canopy,pack])
       assert.equal(blocked.length,0,`${site.name} 镜头 ${view} 在 ${s.t}s 遮挡`)
       assert.ok(Math.abs(target.project(cam).y)<.93)
     }
   }
   assert.equal(s.opening,1)
   assert.equal(s.auto,i===2)
   assert.equal(s.unstable,i===1)
 }
})

test('跳伞 · 舱门、离机、翻滚、开伞、滑翔都能辨认头部，切回跟随后人物完整',()=>{
 const scene=new T.Scene(),pose=jumper(scene),cam=camera(),s=drop(zones[0])
 for(const t of [0,.54,1.18,3.3,4.47,4.71,8,18.94,19.12,19.35,19.56,19.94,20.3,24,26.4]){
   while(s.n<Math.round(120*t))descend(s,0,0,s.n===480?2:s.y<=265&&!s.opened?1:0)
   const head=pose(s,t,true)
   let firstMeshes=0
   scene.traverseVisible(o=>{if(o.isMesh)firstMeshes++})
   assert.equal(firstMeshes,0)
   pose(s,t,false)
   scene.updateMatrixWorld()
   for(const view of [0,2]){
     skydiveCamera(s,head,cam,view,t,true,0)
     cam.updateMatrixWorld()
     assert.ok(visibleHelmet(scene,cam,head)>=3,`镜头 ${view} 在 ${t}s 遮挡`)
   }
 }
})

// Use the live camera code without constructing the WebGL landscape.
test('翼装与蹦极 · 跟拍与环绕视角保留头盔轮廓',()=>{
 const noop=()=>{}
 for(const wing of [true,false]){
   const scene=new T.Scene(),human=wing?pilot(scene):athlete(scene)
   const world=Object.assign(Object.create(World.prototype),{
    scene,human,camera:camera(),renderer:{render:noop},tick:noop,trails:noop,rope:noop,lighting:{reflect:noop,update:noop}
   })
   const s=wing?fly(routes[0]):jump(sites[0],.77)
   for(const t of wing?[0,2,9,14.5,16,27.4,28.6,30]:[0,1.4,2.25,4,4.6,5.2,10.9]){
     while(!s.end&&s.n<Math.round(120*t))wing?flyStep(s,0,0,s.y<87):advance(s)
     for(const view of [0,2]){
       world.draw(s,view,t,0,true,0)
       scene.updateMatrixWorld()
       world.camera.updateMatrixWorld()
       assert.ok(visibleHelmet(scene,world.camera,human.head)>=3,`${s.site.name} 镜头 ${view} 在 ${t}s 遮挡`)
     }
   }
 }
})
