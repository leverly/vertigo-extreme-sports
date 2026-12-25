// Isolated browser profile, fixed display clock. Rebuild first with npm run build.
import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {slopes,snowScore} from '../src/snowboard/run.js'
import {rideSnow} from './snowboard-driver.mjs'
import {mkdir} from 'node:fs/promises'

const path=process.argv[2]||'dist/index.html',dir=process.argv[3]||'.build/snowboard'
await mkdir(dir,{recursive:true})
const offline=path.endsWith('极境网页版.html')
const browser=await chromium.launch({args:offline?['--enable-unsafe-swiftshader']:['--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 if(offline)await page.context().setOffline(true)
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',msg=>{if(msg.type()==='error'){console.error(msg.text());errors.push(msg.text())}})
 const runs=slopes.map(site=>rideSnow(site))
 const logs=runs.map(({s,actions},site)=>({...snowScore(s),actions,date:Date.now(),site}))
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({best:[400,500,600],snowboard:{count:3,logs,best:logs.map(r=>r.points),site:0}}))
  let pending=[],now=0
  window.requestAnimationFrame=fn=>pending.push(fn)
  window.frame=()=>{now+=100;const active=pending;pending=[];for(const fn of active)fn(now)}
 },logs)
 await page.goto(pathToFileURL(resolve(path)).href+'#snowboard')
 const shot=async name=>{await page.screenshot({path:dir+'/'+name+'.jpg',quality:92});console.log(name)}
 const key=k=>page.keyboard.press(k)
 const click=(a,i=0)=>page.locator('[data-action="'+a+'"]').nth(i).evaluate(el=>el.click())
 const ready=mode=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{polling:100,timeout:90000})
 const step=(n=1)=>page.evaluate(n=>{for(let i=0;i<n;i++)window.frame()},n)
 const get=id=>page.locator('#'+id).textContent()
 const seek=t=>page.evaluate(t=>{const el=document.querySelector('#scrub');el.value=t??el.max;el.dispatchEvent(new Event('input'));window.frame()},t)
 for(const [i,site] of slopes.entries()){
  await key('6');await click('site',i);await page.waitForTimeout(690)
  assert.equal(await get('sportTitle'),'单板滑雪')
  await shot('home-'+site.id)
  if(!i){
   await click('guide');assert.equal(await get('heading'),'滑雪指南');await click('close')
   await page.setViewportSize({width:960,height:600})
   await shot('compact')
   if(offline)for(const [width,height] of [[390,844],[844,390],[1152,720]]){
    await page.setViewportSize({width,height})
    await shot('home-'+width)
    assert.ok(await page.locator('[data-action=sport][data-id="5"]').evaluate(el=>{
     const r=el.getBoundingClientRect()
     return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
    }))
   }
   await page.setViewportSize({width:1280,height:800})
  }
  await key('Enter');await ready('ready');await step();await shot('ready-'+site.id)
  await click('back');await click('history');await click('historyReplay',i);await ready('replay')
  const jump=runs[i].events.filter(e=>e[2]==='强力起跳')[i?1:0][0]
  await seek(jump+.53);await shot('spin-'+site.id)
  await key('c');await seek([5.25,5.9,4.6][i]);await shot('follow-'+site.id)
  await seek(jump-.35);await shot('lip-'+site.id)
  await seek(jump+.7);await shot('air-'+site.id)
  await key('c');await seek(jump+1.1);await shot('pov-'+site.id)
  await seek(null);assert.equal(await get('sbDist'),String(site.length))
  assert.equal(+await get('sbPoints'),logs[i].points)
  await click('endReplay');await click('close')
 }
 await click('site');await key('Enter');await ready('ready');await step()
 await key('Space');await page.keyboard.down('w')
 await step(5);await page.keyboard.down('d');await step(4);await page.keyboard.up('d')
 assert.ok(+await get('sbSpeed')>15)
 await shot('play')
 await key('Escape');const paused=await get('sbClock');await step();assert.equal(await get('sbClock'),paused)
 await page.keyboard.up('w');await key('Escape');await key('r');await ready('ready');await step()
 assert.equal(await get('sbSpeed'),'0')
 await page.keyboard.down('ArrowUp');await step()
 assert.ok(+await get('sbSpeed')>0)
 await page.keyboard.up('ArrowUp');await key('Escape');await click('home')
 for(const k of ['1','2','3','4','5']){
  await key(k);assert.notEqual(await get('sportTitle'),'单板滑雪')
  assert.ok(!await page.locator('#sb').isVisible())
 }
 assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')).best),[400,500,600])
 assert.deepEqual(errors,[])
 console.log('DONE')
}finally{await browser.close()}
