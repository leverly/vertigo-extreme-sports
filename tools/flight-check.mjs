import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {routes} from '../src/flight.js'
import {run} from './fly-course.mjs'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const logs=routes.map((route,site)=>{
  const {score,record}=run(route,0)
  return {...score,seed:0,date:Date.now(),site,actions:record}
 })
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const key='vertigo-v1'
 await page.addInitScript(({key})=>{
   if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({count:4,best:[730,0,0],site:0,logs:[{date:Date.now(),site:0,power:.77,seed:0,points:607,grade:'B',actions:[[0,0,false]]}]}))
 },{key})
 const click=action=>page.locator('[data-action="'+action+'"]:visible').first().click()
 const pic=async name=>{await page.waitForTimeout(280);await page.screenshot({path:'production/flight/'+name+'.jpg',quality:92})}
 await page.goto(pathToFileURL(resolve(process.argv[2]||'dist','index.html')).href)
 await page.locator('[data-action="sport"][data-id="1"]').click()
 assert.equal(await page.textContent('h1'),'翼装飞行')
 await pic('menu')
 await page.keyboard.press('1')
 await click('history')
 assert.match(await page.innerText('#sheet'),/730/)
 await click('historyReplay');await page.waitForSelector('#replay')
 await click('endReplay');await click('close')
 await page.keyboard.press('2')
 await click('guide');await pic('guide');await click('close')
 await page.evaluate(({key,logs})=>{
    const save=JSON.parse(localStorage.getItem(key))
    save.flight={site:0,best:logs.map(l=>l.points),logs,count:3}
    localStorage.setItem(key,JSON.stringify(save))
 },{key,logs})
 await page.reload()
 assert.equal(await page.textContent('h1'),'翼装飞行')
 await click('history')
 for(const [site,marks] of [[0,[0,3,15,34,41]],[1,[0,23]],[2,[0,22,47]]]){
  await page.locator('[data-action=historyReplay]').nth(site).click()
  await page.waitForSelector('#replay')
  await click('camera')
  for(const t of marks){
    await page.locator('#scrub').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},t)
    await pic('sim-'+site+'-'+t)
  }
  await click('endReplay')
 }
 await click('close')
 const data=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.equal(data.flight.logs.length,3);assert.equal(data.logs.length,1);assert.equal(data.count,4)
 assert.equal(data.best[0],730);assert.deepEqual(errors,[])
 console.log('Legacy save, sport switch, bungee replay, flight guide and three flight replays passed.')
}finally{await browser.close()}
