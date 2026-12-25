import {test} from 'node:test'
import assert from 'node:assert/strict'
import clips from '../src/tryouts.json' with {type:'json'}
import {tryout,isTrial,displayedKeys,tips} from '../src/tryout.js'
import {makeClips,trials} from '../tools/tryouts.mjs'
import {current,airflow} from '../src/airflow.js'
import {PerspectiveCamera,Scene} from 'three'
import {pulse} from '../src/gamepad.js'

test('all 33 demos are reproducible with the current routes and controls',()=>{
 assert.equal(Object.keys(clips).length,33)
 assert.deepEqual(makeClips(),clips)
})
test('transient demo follows the selected route, rules and uniform, never a legacy course',()=>{
 for(const [id,list] of trials)for(const [index,site] of list.entries()){
  const demo=tryout(id,index,site,4)
  assert.equal(demo.version,site.version)
  if(id===3)assert.equal(demo.version,2)
  assert.equal(demo.route,site.id)
  assert.equal(demo.kit,4)
  assert.equal(demo.rules,2)
  assert.ok(isTrial(demo)&&tips[id])
  assert.ok(!isTrial(JSON.parse(JSON.stringify(demo))))
  assert.throws(()=>tryout(id,index,list[(index+1)%3],4))
 }
})
test('short taps remain legible without holding the control longer',()=>{
 const inputs=[{n:0,label:'W'},{n:44,label:'W + 空格'},{n:45,label:'W'}]
 assert.equal(displayedKeys(inputs,1,44/120),'W + 空格')
 assert.equal(displayedKeys(inputs,2,46/120),'点按 空格')
 assert.equal(displayedKeys(inputs,2,64/120),'W')
 assert.equal(inputs[2].label,'W')
})
test('airflow is finite and seekable and every sport has a tactile contact in its own demo',()=>{
 for(const [id,sites,init,step] of trials){
  let hits=0
  for(const [index,site] of sites.entries()){
   const s=init(site),{stop,actions}=tryout(id,index,site,0)
   let j=0,input=[]
   const scene=new Scene(),camera=new PerspectiveCamera()
   const update=airflow(scene,camera,site,1)
   const skipScene=new Scene()
   airflow(skipScene,camera,site,0)(s,true)
   assert.equal(skipScene.children.length,0)
   while(s.n<stop&&!s.end){
    if(actions[j]?.[0]===s.n)input=actions[j++].slice(1)
    const prev={...s}
    step(s,...input)
    if(pulse(id,s,prev))hits++
    if(s.n%60===0)assert.ok(Object.values(current(s)).every(Number.isFinite),site.name+' '+s.t)
   }
   const state={...s}
   update(s,true);update(s,false)
   assert.ok(scene.children.every(o=>!o.visible))
   assert.deepEqual(state,s)
  }
  assert.ok(hits>0,'No feedback for '+id)
 }
})
