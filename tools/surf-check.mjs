import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {breaks} from '../src/surf/swell.js'
import {rideWave} from './surf-driver.mjs'

const input=process.argv[2]||'dist/index.html'
const offline=input.endsWith('网页版.html')
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader',...offline?[]:['--allow-file-access-from-files']]})
const dest=offline?'.build/surf/web':'production/surf'
await mkdir(dest,{recursive:true})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',msg=>{if(msg.type()==='error'||msg.type()==='warning'&&msg.text().includes('海浪声')){console.error(msg.text().slice(0,600));errors.push(msg.text().slice(0,120))}})
 const logs=breaks.map((site,i)=>{
  const {s,actions,points,grade}=rideWave(site,i,12)
  return {actions,points,grade,site:i,seed:i,date:Date.now(),won:s.won}
 })
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({best:[123,0,0],surf:{count:3,logs,best:logs.map(r=>r.points),site:0}}))
  let pending=[],now=0
  window.requestAnimationFrame=fn=>pending.push(fn)
  window.frame=()=>{now+=100;const active=pending;pending=[];for(const fn of active)fn(now)}
  window.decoded=[]
  const decoder=AudioContext.prototype.decodeAudioData
  AudioContext.prototype.decodeAudioData=async function(...args){
   const buffer=await decoder.apply(this,args)
   window.decoded.push(buffer.duration)
   return buffer
  }
 },logs)
 if(offline)await page.context().setOffline(true)
 await page.goto(pathToFileURL(resolve(input)).href+'#surf')
 const pic=async name=>{await page.screenshot({path:dest+'/'+name+'.jpg',quality:92});console.log(name)}
 const key=k=>page.keyboard.press(k)
 const click=(a,i=0)=>page.locator('[data-action="'+a+'"]').nth(i).evaluate(el=>el.click())
 const ready=(mode='ready')=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{polling:100,timeout:30000})
 const step=(n=1)=>page.evaluate(n=>{for(let i=0;i<n;i++)window.frame()},n)
 const get=id=>page.locator('#'+id).textContent()
 const seek=t=>page.evaluate(t=>{const el=document.querySelector('#scrub');el.value=t??el.max;el.dispatchEvent(new Event('input'));window.frame()},t)
 assert.equal(await get('sportTitle'),'巨浪冲浪')
 for(let i=0;i<3;i++){
  const site=breaks[i]
  await key('8');await click('site',i);await page.waitForTimeout(650)
  assert.equal(await get('height'),String(site.height))
  assert.equal(await page.locator('#backdrop img.shown').evaluate(el=>el.complete&&el.naturalWidth>0),true)
  await pic('home-'+site.id)
  if(!i){
   await click('guide');assert.equal(await get('heading'),'冲浪指南');await click('close')
   for(const [width,height] of [[960,600],...offline?[[390,844],[844,390]]:[]]){
    await page.setViewportSize({width,height})
    await pic('menu-'+width)
    const overlap=await page.locator('#home button').evaluateAll(els=>els.filter(el=>{
     const box=el.getBoundingClientRect()
     return box.width&&!el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2))
    }).map(el=>el.title||el.textContent))
    assert.deepEqual(overlap,[])
   }
   await page.setViewportSize({width:1280,height:800})
  }
  await click('history');await click('historyReplay',i);await ready('replay')
  await seek([8.8,5.4,2.3][i]);await pic('orbit-'+site.id)
  await key('c');await seek([10.4,4.9,18][i]);await pic('face-'+site.id)
  await seek([14,16,10][i]);await pic('tube-'+site.id)
  await key('c');await seek([16,17,12][i]);await pic('pov-'+site.id)
  await seek(null)
  assert.equal(await get('surfDist'),String(site.length))
  assert.equal(await get('surfPoints'),String(logs[i].points))
  assert.equal(await page.evaluate(()=>document.querySelector('canvas').getContext('webgl2').getError()),0)
  await click('endReplay');await click('close')
 }
 await click('site');await key('Enter');await ready();await step();await pic('ready')
 await key('Space');await step(6);await page.keyboard.down('ArrowLeft');await step(3)
 assert.ok(+await get('surfSpeed')>12)
 assert.ok(await page.locator('#surfUp.held').count())
 await key('Escape');const paused=await get('surfDist');await step();assert.equal(await get('surfDist'),paused)
 await page.keyboard.up('ArrowLeft');await key('Escape');await key('r');await ready();await step()
 assert.equal(await get('surfDist'),'0')
 await key('Space');await page.keyboard.down('d')
 for(let i=0;i<14&&await page.locator('#modal').isHidden();i++)await step(5)
 await page.keyboard.up('d')
 assert.equal(await get('heading'),'翡翠浪湾 · 滑出浪底')
 await page.waitForTimeout(250);await pic('wipeout')
 const prefs=await page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')))
 assert.equal(prefs.surf.count,4);assert.equal(prefs.surf.best[0],logs[0].points)
 assert.equal(prefs.best[0],123)
 await click('replay');await ready('replay');await seek(null);assert.equal(await get('surfCall'),'落水')
 await click('endReplay');await click('home');await key('5')
 assert.equal(await get('sportTitle'),'越野摩托车')
 await key('Enter');await ready();await step()
 assert.ok(!await page.locator('#surfHUD').isVisible())
 await click('back');await key('8');await key('Enter');await ready();await step()
 assert.equal(await get('place'),'翡翠浪湾')
 assert.ok(await page.evaluate(()=>window.decoded.some(d=>d>15&&d<15.3)))
 assert.deepEqual(errors,[])
 console.log('PASS',input)
}finally{await browser.close()}
