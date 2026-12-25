import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Controls} from '../src/controls.js'

test('a sub-frame press reaches exactly one physics tick, never the next catch-up tick',()=>{
 for(const k of ['KeyW','KeyS','KeyQ','KeyE','KeyA','KeyD','Space']){
  const c=new Controls()
  c.change(k,true,1);c.change(k,false,1)
  assert.equal(c.has(k),false)
  assert.equal(c.sample(k),true)
  c.finishTick()
  assert.equal(c.sample(k),false)
 }
})
test('brief vertical controls retain precision and simultaneous opposites cancel',()=>{
 const c=new Controls(),p={fine:1}
 c.change('Shift',true,2)
 c.change('KeyS',true,1);c.change('KeyS',false,1)
 c.change('Shift',false,2)
 assert.equal(c.axis('KeyS','KeyW',p),-.4)
 assert.equal(c.axis('KeyS','KeyW',p),0)
 c.change('KeyW',true,1);c.change('KeyS',true,2)
 assert.equal(c.axis('KeyS','KeyW',p),0)
})
test('remaps and touch share a key until last release, cancel and blur discard taps',()=>{
 const c=new Controls()
 c.change('KeyW',true,'KeyW')
 c.change('KeyW',true,2)
 c.change('KeyW',false,2,true)
 c.finishTick()
 assert.equal(c.sample('KeyW'),true)
 c.change('KeyW',false,'KeyW')
 assert.equal(c.sample('KeyW'),false)
 c.change('Space',true,4);c.change('Space',false,4,true)
 assert.equal(c.sample('Space'),false)
 c.change('KeyE',true,2);c.clear()
 assert.equal(c.sample('KeyE'),false)
})

import {FrameBudget,bufferRatio} from '../src/frame-budget.js'

const run=(b,n,ms)=>{
 let changes=0
 for(let i=0;i<n;i++)changes+=b.observe(ms*.001)
 return changes
}
test('resolution does not oscillate at the refresh boundary or react to isolated hitches',()=>{
 const b=new FrameBudget()
 b.reset(true)
 for(let i=0;i<10;i++){
  assert.equal(run(b,70,16.67),0)
  assert.equal(run(b,1,95),0)
 }
 assert.equal(run(b,200,21),0)
 assert.equal(b.scale,1)
 b.observe(2)
 assert.equal(run(b,40,33.34),0)
 assert.equal(run(b,200,33.34),2)
 assert.equal(b.scale,.78)
 assert.equal(run(b,100,16.67),0)
 assert.equal(run(b,600,16.67),2)
 assert.equal(b.scale,1)
})
test('fixed mode, reload and compact viewports protect the chosen detail level',()=>{
 const b=new FrameBudget()
 assert.equal(run(b,400,44),0)
 b.reset(true)
 run(b,120,44)
 assert.equal(b.scale,.78)
 b.reset(false)
 assert.equal(b.scale,1)
 assert.equal(b.lastFps,0)
 assert.equal(bufferRatio(360,720,1,1,.78),1)
 assert.equal(bufferRatio(1280,720,1,1,.78),1)
 assert.ok(bufferRatio(1920,1080,1,1,.78)<1)
 assert.equal(bufferRatio(2000,1250,2,1),1)
 assert.equal(bufferRatio(2000,1250,2,1,.89),.89)
})
