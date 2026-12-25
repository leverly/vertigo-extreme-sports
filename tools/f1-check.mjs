import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {circuits} from '../src/f1/circuits.js'
import {raceScore} from '../src/f1/race.js'
import {driveGP} from './f1-driver.mjs'

const source=process.argv[2]||'dist/index.html'
const offline=!source.endsWith('index.html')
const args=['--enable-unsafe-swiftshader']
if(!offline)args.push('--allow-file-access-from-files')
const browser=await chromium.launch({args})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(0,850));if(m.type()==='error')errors.push(m.text().slice(0,180))})
 const logs=circuits.map((c,site)=>{
  const {s,actions}=driveGP(c,18)
  return {...raceScore(s),actions,date:Date.now(),site}
 })
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({f1:{count:3,logs,best:logs.map(r=>r.time),site:0}}))
  let pending=[],now=0
  window.requestAnimationFrame=fn=>pending.push(fn)
  window.frame=()=>{now+=100;const active=pending;pending=[];for(const fn of active)fn(now)}
 },logs)
 if(offline)await page.context().setOffline(true)
 await page.goto(pathToFileURL(resolve(source)).href+(source.includes('F1赛车')?'':'#f1'))
 const pic=async name=>{await page.screenshot({path:'production/f1/'+name+'.jpg',quality:93});console.log(name)}
 const key=k=>page.keyboard.press(k)
 const click=(a,i=0)=>page.locator('[data-action="'+a+'"]').nth(i).evaluate(el=>el.click())
 const ready=(mode='ready')=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{polling:100,timeout:18000})
 const step=(n=1)=>page.evaluate(n=>{for(let i=0;i<n;i++)window.frame()},n)
 const get=id=>page.locator('#'+id).textContent()
 const seek=t=>page.evaluate(t=>{const el=document.querySelector('#scrub');el.value=t??el.max;el.dispatchEvent(new Event('input'));window.frame()},t)
 assert.equal(await get('sportTitle'),'F1 赛车')
 for(let i=0;i<3;i++){
  const site=circuits[i]
  await click('site',i);await page.waitForTimeout(650)
  assert.ok(await page.locator('#backdrop .shown').evaluate(img=>img.complete&&img.naturalWidth>0))
  await pic('home-'+site.id)
  if(!i){
   await click('guide');assert.equal(await get('heading'),'赛车指南');await click('close')
   for(const [width,height] of [[960,600],[1280,800]]){
    await page.setViewportSize({width,height})
    const bounds=await page.locator('#home header>*').evaluateAll(items=>items.map(el=>{
     const {left,right}=el.getBoundingClientRect()
     return [left,right]
    }))
    assert.ok(bounds[0][1]<=bounds[1][0]&&bounds[1][1]<=bounds[2][0]&&bounds[2][1]<=width,JSON.stringify(bounds))
   }
  }
  await click('history');await click('historyReplay',i);await ready('replay')
  await seek([6.4,10.3,8.8][i]);await pic('orbit-'+site.id)
  await key('c');await seek([5.1,6.3,9.7][i]);await pic('follow-'+site.id)
  await seek([12.8,16.3,14.6][i]);await pic('turn-'+site.id)
  await key('c');await seek([7.5,9.2,8.8][i]);await pic('pov-'+site.id)
  await seek(null);assert.equal(await get('gpMeters'),'剩余　0 m')
  assert.equal(await get('gpClock'),logs[i].time.toFixed(2)+' s')
  assert.equal(await get('gpRank'),'P'+logs[i].rank)
  await click('endReplay');await click('close')
  assert.deepEqual(errors,[])
 }
 await click('site');await key('Enter');await ready();await step();await pic('ready')
 await page.keyboard.down('w');await step(15);await pic('grid');await step(34)
 assert.ok(+await get('gpSpeed')>70)
 await page.keyboard.down('Space');await step(6);await pic('race')
 await key('Escape');const paused=await get('gpClock');await step();assert.equal(await get('gpClock'),paused)
 await page.keyboard.up('w');await page.keyboard.up('Space');await key('Escape');await key('r');await ready();await step()
 assert.equal(await get('gpSpeed'),'0')
 await click('back');await key('5');assert.equal(await get('sportTitle'),'越野摩托车')
 await key('Enter');await ready();await step();await click('back')
 await key('7');assert.equal(await get('sportTitle'),'F1 赛车')
 assert.deepEqual(errors,[])
 console.log('OK',source)
}finally{await browser.close()}
