// Integrate the public course data once, then compare replays after a browser save/reload.
import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {inputs} from './parkour-driver.mjs'
import {streets,oldStreets,current,run,runStep,runScore} from '../src/parkour/run.js'

const samples=[]
const logs=streets.map((site,index)=>{
 const s=run(site),actions=[],shots=[],targets=[[20,37,54,61,67,256,728,733,737,740],[11,59,65,1090],[35,39,80,231,1464,1469,1476,1481]][index]
 while(!s.end){
   const input=inputs(s)
   if(!actions.length||input.some((v,i)=>v!==actions.at(-1)[i+1]))actions.push([s.n,...input])
   runStep(s,...input)
   if(s.d>=targets[shots.length])shots.push([Math.floor(s.d),s.t])
 }
 assert.ok(s.won&&!s.faults)
 samples.push(shots)
 return {site:index,actions,date:Date.now(),...runScore(s)}
})
const legacy=oldStreets.map((site,index)=>{
 const s=run(site),actions=[]
 while(!s.end){
   const o=current(s),left=o?o.d-s.d:Infinity
   const input=[o?.side||0,o?.kind==='slide'&&left<=3,
     s.move==='run'&&left>0&&left<(o?.kind==='vault'?3.0:2.1)&&!!(o?.hole||o?.kind==='vault'),true]
   if(!actions.length||input.some((v,i)=>v!==actions.at(-1)[i+1]))actions.push([s.n,...input])
   runStep(s,...input)
 }
 assert.ok(s.won&&!s.faults)
 return {site:index,actions,date:Date.now(),...runScore(s)}
})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const key='vertigo-v1',url=pathToFileURL(resolve(process.argv[2]||'dist','index.html')).href
 const click=action=>page.locator('[data-action="'+action+'"]:visible').first().click()
 const shot=async name=>{await page.waitForTimeout(550);await page.screenshot({path:'production/parkour/v2/'+name+'.jpg',quality:92})}
 await page.goto(url)
 await page.evaluate(({logs,key})=>{
    const p=JSON.parse(localStorage.getItem(key))
    p.best[0]=726;p.count=4;p.parkour={site:0,best:logs.map(l=>l.time),logs,count:3}
    localStorage.setItem(key,JSON.stringify(p))
 },{logs:legacy,key})
 await page.reload()
 await page.evaluate(({logs,key})=>{
    const p=JSON.parse(localStorage.getItem(key))
    if(p.parkour.version!==2||p.parkour.count||p.parkour.best.some(Boolean))throw Error('migration')
    Object.assign(p.parkour,{best:logs.map(l=>l.time),logs,count:3})
    localStorage.setItem(key,JSON.stringify(p))
 },{logs,key})
 await page.reload()
 await page.keyboard.press('4')
 assert.equal(await page.innerText('h1'),'城市跑酷')
 await shot('home')
 for(const id of [1,2,0]){
   await page.click('.site[data-id="'+id+'"]')
   if(id)await shot('cover-'+id)
   assert.equal(await page.locator('#cityCovers .shown').getAttribute('src'),'parkour/'+['rooftop','yard','spire'][id]+'.png')
 }
 await click('start');await page.waitForSelector('#launch')
 await shot('ready')
 await page.keyboard.press('Space')
 await page.waitForFunction(()=>Number(document.getElementById('runMeters').innerText)>=6)
 await shot('race')
 await page.keyboard.press('Escape')
 await page.waitForSelector('#modal')
 await click('home')
 await click('history');await shot('records')
 for(const [site,snaps] of samples.entries()){
   await page.locator('[data-action=historyReplay]').nth(site).click()
   await page.waitForSelector('#replay')
   await page.keyboard.press('c')
   for(const [d,t] of [...snaps,[streets[site].length,logs[site].time+.1]]){
     await page.locator('#scrub').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},t)
     await page.waitForFunction(n=>Math.abs(Number(document.getElementById('runMeters').innerText)-n)<=1,d)
     if(d===streets[site].length)console.log('end frame',await page.locator('#scrub').evaluate(el=>[el.value,el.max,el.step]))
     if(d===streets[site].length)assert.equal(await page.innerText('#runMeters'),String(d))
     else await shot('route-'+site+'-'+d)
   }
   assert.equal(await page.innerText('#chain'),String(streets[site].obstacles.length))
   console.log(streets[site].name,await page.innerText('#clock'),await page.innerText('#runCount'))
   await click('endReplay')
 }
 await click('legacy')
 for(const [i,site] of oldStreets.entries()){
   await page.locator('[data-action=historyReplay]').nth(i).click()
   await page.waitForSelector('#replay')
   await page.locator('#scrub').evaluate(el=>{el.value=el.max;el.dispatchEvent(new Event('input'))})
   await page.waitForFunction(n=>+document.getElementById('runMeters').innerText===n,site.length)
   assert.equal(await page.innerText('#chain'),String(site.obstacles.length))
   console.log('旧版',site.name,await page.innerText('#clock'))
   await click('endReplay')
 }
 await click('close')
 await page.reload()
 const data=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 assert.deepEqual(data.parkourV1.logs,legacy);assert.deepEqual(data.parkour.logs,logs);assert.equal(data.count,4);assert.equal(data.best[0],726)
 assert.equal(await page.innerText('h1'),'城市跑酷')
 assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
