import test from 'node:test'
import assert from 'node:assert/strict'
import {PlaneGeometry} from 'three'
import {flow} from '../src/optics.js'
import {waveNormals} from '../src/surf/normals.js'
import {surface,swellRow} from '../src/surf/water.js'
import {breaks} from '../src/surf/swell.js'
import {Vector3} from 'three'
test('surface normals follow fully curling waves and survive seeking to a flat frame',()=>{
 const geo=new PlaneGeometry(1,1,90,70),p=geo.attributes.position,v=new Vector3()
 for(const site of breaks)for(const t of [11.5,3,0]){
  for(let j=0;j<=70;j++){
   const row=swellRow(site,j*4,t)
   for(let i=0;i<=90;i++){
    surface(v,row,i/30-.4)
    p.setXYZ(91*j+i,v.x,v.y,v.z)
   }
  }
  const reference=geo.clone()
  reference.computeVertexNormals()
  waveNormals(geo)
  const values=geo.attributes.normal.array,expected=reference.attributes.normal.array
  for(let i=0;i<values.length;i++)assert.ok(Math.abs(values[i]-expected[i])<.000001)
 }
})
test('peripheral motion stays bounded, respects camera and never moves during precision balance',()=>{
 for(const site of [{},{wing:true},{sky:true},{park:true},{snow:true},{surf:true,pace:17},{kayak:true},{jetski:true},{moto:true}]){
  const s={site,t:6,v:120,speed:320}
  assert.equal(flow(s,0,false),0)
  assert.equal(flow(s,2,true),0)
  assert.equal(flow({...s,end:true},0,true),0)
  assert.equal(flow({...s,t:0},0,true),0)
  assert.ok(flow(s,0,true)>0&&flow(s,0,true)<=1)
  assert.equal(flow({...s,speed:0,v:0},0,true),0)
 }
 assert.equal(flow({site:{wing:true},t:3,speed:180,opening:1},0,true),0)
 assert.equal(flow({site:{wire:true},t:6,speed:250},0,true),0)
})
