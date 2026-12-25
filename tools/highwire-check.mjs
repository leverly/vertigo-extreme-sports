// Verify the actual offline bundle without contacting a server. Use a temporary
// profile and a manual frame clock so software WebGL can seek directly.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {mkdir} from 'node:fs/promises'
import {wires} from '../src/highwire/walk.js'
import {crossing} from './highwire-driver.mjs'

const out='.build/highwire'
await mkdir(out,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))})
 const logs=wires.map((s,i)=>crossing(s,i,i))
 await page.context().setOffline(true)
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({mute:true,quality:0,best:[881,0,0],
    highwire:{site:0,logs,best:logs.map(x=>x.points),count:logs.length}}))
  let now=0,list=[]
  window.requestAnimationFrame=fn=>list.push(fn)
  window.frame=()=>{now+=100;const fns=list;list=[];for(const fn of fns)fn(now)}
 },logs)
 await page.goto(pathToFileURL(resolve('极境网页版.html')).href+'#highwire')
 const click=(action,i=0)=>page.evaluate(([a,i])=>document.querySelectorAll('[data-action='+a+']')[i].click(),[action,i])
 const ready=mode=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{polling:120,timeout:45000})
 const title=()=>page.locator('#sportTitle').innerText()
 assert.equal(await title(),'高空走钢丝')
 for(const [width,height] of [[1280,800],[960,600],[844,390],[390,844],[375,667]]){
  await page.setViewportSize({width,height})
  await page.waitForTimeout(610)
  const hidden=await page.evaluate(()=>Array.from(document.querySelectorAll('#home button')).filter(b=>{
   const r=b.getBoundingClientRect()
   return !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
  }).map(b=>b.title||b.textContent))
  console.log(width,height,'obscured',hidden)
  if(hidden.length)errors.push(width+' '+hidden.join(' '))
  await page.screenshot({path:out+'/offline-'+width+'.jpg',quality:87})
 }
 await page.setViewportSize({width:960,height:600})
 await page.keyboard.press('1')
 assert.equal(await title(),'高空蹦极')
 await page.keyboard.press('h')
 assert.equal(await title(),'高空走钢丝')
 await click('history')
 for(const [i,log] of logs.entries()){
  await click('historyReplay',i)
  await ready('replay')
  const [name,time,distance,error]=await page.evaluate(()=>{
   const el=id=>document.getElementById(id)
   const slider=el('scrub')
   slider.value=slider.max;slider.dispatchEvent(new Event('input'));window.frame()
   return [el('place').textContent,+slider.max,+el('hwDistance').textContent,el('world').getContext('webgl2').getError()]
  })
  console.log(name,time,distance,error)
  assert.equal(name,wires[i].name);assert.equal(error,0)
  assert.equal(distance,wires[i].length);assert.equal(time,log.time)
  await click('endReplay')
 }
 await click('close')
 await page.keyboard.press('Enter');await ready('ready')
 await page.keyboard.press('Space');await ready('fly')
 await page.keyboard.down('d')
 await page.evaluate(()=>{for(let i=0;i<17;i++)window.frame()})
 await page.keyboard.up('d')
 const prefs=await page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')))
 assert.equal(prefs.highwire.logs[0].reason,'失去平衡')
 assert.deepEqual(prefs.best,[881,0,0])
 assert.deepEqual(prefs.highwire.best,logs.map(l=>l.points))
 assert.deepEqual(errors,[])
 console.log('Offline checks passed')
}finally{await browser.close()}
