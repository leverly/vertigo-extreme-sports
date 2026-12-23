import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {trails,rideScore} from '../src/moto/ride.js'
import {driveStage} from './moto-driver.mjs'

const browser=await chromium.launch({args:['--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',msg=>{if(msg.type()==='error'){console.error(msg.text());errors.push(msg.text())}})
 const logs=trails.map((site,i)=>{
  const {s,actions}=driveStage(site,26)
  return {...rideScore(s),actions,date:Date.now(),site:i}
 })
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({moto:{count:3,logs,best:logs.map(r=>r.time),site:0}}))
  let pending=[],now=0
  window.requestAnimationFrame=fn=>pending.push(fn)
  window.frame=()=>{now+=100;const active=pending;pending=[];for(const fn of active)fn(now)}
 },logs)
 await page.goto(pathToFileURL(resolve('VERTIGO.app/Contents/Resources/Game/index.html')).href+'#moto')
 const pic=async name=>{await page.screenshot({path:'production/moto/'+name+'.jpg',quality:92});console.log(name)}
 const key=k=>page.keyboard.press(k)
 const click=(a,i=0)=>page.locator('[data-action="'+a+'"]').nth(i).evaluate(el=>el.click())
 const ready=(mode='ready')=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{polling:100,timeout:40000})
 const step=(n=1)=>page.evaluate(n=>{for(let i=0;i<n;i++)window.frame()},n)
 const get=id=>page.locator('#'+id).textContent()
 const seek=t=>page.evaluate(t=>{const el=document.querySelector('#scrub');el.value=t??el.max;el.dispatchEvent(new Event('input'));window.frame()},t)
 for(let i=0;i<3;i++){
  const site=trails[i]
  await key('5');await click('site',i);await page.waitForTimeout(700)
  assert.equal(await get('sportTitle'),'越野摩托车')
  await pic('home-'+site.id)
  if(!i){
   await click('guide');assert.equal(await get('heading'),'骑行指南');await click('close')
   await page.setViewportSize({width:960,height:600})
   const [brand,tabs,nav]=await page.evaluate(()=>['.brand','.sports','#home nav'].map(sel=>{
     const {left,right}=document.querySelector(sel).getBoundingClientRect();return {left,right}
   }))
   assert.ok(tabs.left>=brand.right&&nav.left>=tabs.right,JSON.stringify({brand,tabs,nav}))
   await page.setViewportSize({width:1280,height:800})
  }
  await click('history');await click('historyReplay',i);await ready('replay')
  await seek([6.6,5.8,6.8][i]);await pic('orbit-'+site.id)
  await key('c');await seek([3.2,3.7,2.1][i]);await pic('follow-'+site.id)
  await key('c');await seek([7.5,13,14][i]);await pic('pov-'+site.id)
  await seek(null);assert.equal(await get('mxDist'),String(site.length))
  assert.equal(await get('mxTime'),logs[i].time.toFixed(2))
  await click('endReplay');await click('close')
 }
 await click('site');await key('Enter');await ready();await step();await pic('ready')
 await key('Space');await page.keyboard.down('w')
 await step(6);await page.keyboard.down('d');await step(4);await page.keyboard.up('d')
 assert.ok(+await get('mxSpeed')>15)
 await pic('ride')
 await key('Escape');const paused=await get('mxTime');await step();assert.equal(await get('mxTime'),paused)
 await page.keyboard.up('w');await key('Escape');await key('r');await ready();await step()
 assert.equal(await get('mxTime'),'0.00')
 await page.keyboard.down('ArrowUp');await step()
 assert.ok(+await get('mxSpeed')>0)
 await page.keyboard.up('ArrowUp');await key('Escape');await click('home')
 for(const k of ['1','2','3','4']){
  await key(k);await key('Enter');await ready();await step()
  assert.ok(!await page.locator('#mx').isVisible())
  console.log(k,await get('phase'))
  await click('back')
 }
 assert.deepEqual(errors,[])
 console.log('DONE')
}finally{await browser.close()}
