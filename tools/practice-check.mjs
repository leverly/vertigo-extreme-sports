// Offline keyboard smoke test. The clock drives the public animation loop, never the model.
import sharp from 'sharp'
import {chromium} from 'playwright'
import {existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {mkdir,copyFile} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
const output='.build/practice-check'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},offline:true})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',m=>{if(m.type()==='error'){console.error(m.text().slice(0,250));errors.push(m.text().slice(0,140))}})
 await page.addInitScript(()=>{
  let now=0,q=[]
  window.requestAnimationFrame=fn=>q.push(fn)
  window.framesForTest=n=>{while(n--){now+=100;const a=q;q=[];for(const fn of a)fn(now)}}
 })
 const wait=mode=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.querySelector('#loading').hidden,mode,{polling:80,timeout:12000})
 const tick=async n=>{while(n>0){const count=Math.min(n,35);await page.evaluate(m=>window.framesForTest(m),count);n-=count}}
 const snap=async name=>{await tick(1);await page.waitForTimeout(150);await page.screenshot({path:output+'/'+name+'.jpg',quality:90})}
 const click=(act,extra='')=>page.locator('[data-action="'+act+'"]'+extra).first().evaluate(el=>el.click(),null,{timeout:2500})
 const key=k=>page.keyboard.press(k)
 const modal=()=>page.locator('#sheet').innerText()
 const data=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')))
 const load=async()=>{await click('start');await wait('ready');await tick(2)}
 const pick=id=>click('sport','[data-id="'+id+'"]')
 const home=async()=>{await key('Escape');await click('home');await wait('home')}
 // Keep cold-load comparisons on one immutable build even during a rebuild.
 const snapshot=output+'/offline.html'
 await copyFile('极境网页版.html',snapshot)
 const offline=pathToFileURL(snapshot).href
 await page.goto(offline+'#jetski')
 await snap('home');await click('passport');await snap('passport');await key('Escape')
 await click('settings');await snap('settings');await click('bindings')
 await click('bind','[data-key="KeyW"]');await key('u')
 assert.equal((await data()).bindings.KeyU,'KeyW')
 await key('Escape')
 await load();await page.keyboard.down('u');await wait('fly')
 await tick(29);await snap('chase');await tick(560);await page.keyboard.up('u')
 console.log('finish',await modal());await snap('finish')
 const before=(await data()).jetski
 assert.equal(before.count,1);assert.equal(before.logs[0].grade,'C')
 await click('moment');await wait('replay');await snap('replay')
 await key('d');await tick(1);console.log('second',await page.locator('#momentText').innerText())
 await key('t');assert.match(await modal(),/接管这一段/)
 await key('Enter');await tick(14);await key('r');assert.match(await modal(),/接管这一段/)
 await key('Enter');await tick(122);assert.match(await modal(),/分段练习结束/)
 await snap('drill');await click('restore');await wait('replay')
 await key('Escape');assert.match(await modal(),/第二名/)
 assert.deepEqual((await data()).jetski,before)
 await key('r');await wait('ready');await key('Space');await tick(49);await snap('ghost')
 assert.match(await page.locator('#split').innerText(),/落后/)
 await home();await click('history');await click('historyReplay');await wait('replay');await key('t');await key('Escape');await wait('replay');await key('Escape');await wait('home')
 assert.deepEqual((await data()).jetski,before)
 await key('Escape')
 for(const [id,name] of [[4,'bike'],[2,'sky'],[11,'wire'],[6,'gp'],[5,'snow'],[1,'wing'],[7,'surf'],[10,'kayak'],[3,'park'],[0,'bungee']]){
  await pick(id);await load();await snap(name+'-start')
  if(id===4){await key('c');await key('c');await snap('bike-side')}
  if(id===0){await page.keyboard.down('Space');await tick(1);await page.keyboard.up('Space')}
  else if([6,4].includes(id))await page.keyboard.down('w')
  else await key('Space')
  await tick(id===6?55:20);await snap(name+'-run')
  if(id===2){
   await tick(218);await snap('sky-drop')
   await tick(250);await snap('sky-end');await click('home');await wait('home');continue
  }
  if(id===1){await tick(27);await snap('fork')}
  if(id===6){await tick(89);await snap('gp-wall')}
  if(id===10){await tick(118);await snap('kayak-fork');await tick(115);await snap('kayak-lanes')}
  if(id===4){await tick(750);await page.keyboard.up('w');await snap('bike-finish')
   const result=await modal();console.log(result);assert.match(result,/74.68/)
   await click('moment');await wait('replay');await snap('bike-replay')
   await key('Escape');await click('home');await wait('home');continue
  }
  if(id===3){
   await tick(13);await snap('park-miss');await key('t');assert.match(await modal(),/返回原局/)
   await key('Enter');await tick(27);await key('Escape');await click('restore')
   assert.match(await modal(),/已暂停/);assert.equal((await data()).parkour.count,0)
   await click('close')
  }
  if(id===11){await key('v');await snap('wire-lite');await key('v');await key('v')}
  if(id===0){await tick(280);console.log('bungee',await modal());await snap('bungee-result');await click('home')}
  else {await page.keyboard.up('w');await home()}
  console.log(name,'ok')
 }
 // A successful stamp must survive the same browser storage and replay round trip.
 await click('passport');await click('stage','[data-id="0"][data-site="0"]');await wait('ready')
 await page.keyboard.down('Space');await tick(9);await page.keyboard.up('Space')
 await page.keyboard.down('Space');await tick(11);await page.keyboard.up('Space')
 await tick(280);await snap('stamp')
 const saved=await data()
 assert.equal(saved.stamps['0-0'],true)
 await page.locator('#sheet .scoreline[role=button]').evaluate(el=>el.click())
 await wait('replay');await key('Escape');await click('home')
 await page.reload();await snap('reload')
 assert.match(await page.locator('#passport').innerText(),/1 . 33/)
 // An unversioned 1.1 input log must still encounter the original lagoon.
 await page.evaluate(()=>{
  const prefs=JSON.parse(localStorage.getItem('vertigo-v1'))
  prefs.jetski.logs.unshift({site:0,date:1,actions:[[0,0,1,0]],won:true,grade:'B',points:545})
  localStorage.setItem('vertigo-v1',JSON.stringify(prefs))
 })
 await page.reload();await pick(9);await click('history');await click('historyReplay')
 await wait('replay')
 const duration=await page.locator('#scrub').evaluate(el=>+el.max)
 assert.equal(duration.toFixed(2),'55.73')
 await key('Escape');await key('Escape');await pick(0)
 // A cold start and a switch from wingsuit must render the same surfer.
 await page.goto(offline+'#surf');await page.reload();await pick(7);await load()
 await key('Space');await tick(20);await snap('surf-cold')
 const centre=name=>sharp(output+'/'+name+'.jpg').extract({left:490,top:221,width:174,height:308}).removeAlpha().raw().toBuffer()
 const fresh=await centre('surf-cold'),switched=await centre('surf-run')
 const difference=fresh.reduce((n,v,i)=>n+Math.abs(v-switched[i]),0)/fresh.length
 console.log('Surfer cold vs switched mean channel difference',difference)
 assert.ok(difference<2,'missing rider details after switching scenes')
 await home();await pick(0)
 await page.setViewportSize({width:390,height:844});await snap('mobile');await click('passport');await snap('mobile-tasks')
 await key('Escape');await click('tour');await snap('mobile-tour')
 assert.ok(await page.locator('#sheet').evaluate(s=>s.scrollWidth<=s.clientWidth+1))
 await page.setViewportSize({width:1280,height:800})
 await click('cup','[data-id="0"]');await snap('tour')
 const career=await data()
 assert.equal(career.tour.best['0-0'],2)
 assert.equal(career.tour.best['9-0'],1)
 await click('tourTab','[data-id="1"]');await snap('today')
 await click('tourRun');await wait('ready')
 assert.ok(await page.locator('#dailyCue').isVisible())
 await snap('daily-entry');await click('back');await wait('home')
 await click('tour');await click('tourTab','[data-id="2"]');await click('equip','[data-id="1"]')
 await snap('kit');await key('Escape');await page.reload()
 assert.equal((await data()).kit,1)
 await click('settings');await click('option','[data-key="curve"][data-id="1"]')
 await click('option','[data-key="motion"][data-id="0"]');await key('Escape')
 await pick(9);await load();await page.keyboard.down('w');await tick(24)
 await page.keyboard.down('Shift');await page.keyboard.down('d');await tick(1);await snap('precision')
 await page.keyboard.up('Shift');await page.keyboard.up('d')
 for(let i=0;i<32&&!await page.locator('#sheet[data-panel=results]').isVisible();i++)await tick(35)
 await page.keyboard.up('w')
 assert.ok(await page.locator('#sheet[data-panel=results]').isVisible())
 const updated=await data(),race=updated.jetski.logs[0]
 assert.equal(race.kit,1)
 assert.equal(race.actions[1][1],.12)
 assert.ok(race.actions.some(a=>a[1]===.4))
 assert.ok(race.actions.every(a=>Math.abs(a[1])<=.4))
 await click('home');await click('settings');await click('option','[data-key="curve"][data-id="0"]')
 await key('Escape');await click('history');await click('historyReplay');await wait('replay')
 assert.ok(Math.abs(+await page.locator('#scrub').getAttribute('max')-race.time)<.0001)
 await page.locator('#scrub').evaluate(el=>{el.value=2.58;el.dispatchEvent(new Event('input'))})
 await snap('precision-replay')
 assert.match(await page.locator('#replayKeys').innerText(),/40%/)
 await key('Escape');await key('Escape')
 assert.deepEqual((await data()).tour,updated.tour)
 await pick(3);await load();await key('Space');await tick(10);await snap('park-kit')
 // A known daily schedule, local noon. Only the isolated page clock is changed.
 await page.addInitScript(()=>{
  const Clock=Date
  window.Date=class extends Clock{
   constructor(...args){super(...(args.length?args:[2026,9,10,12]))}
  }
 })
 await page.reload();await click('tour');await click('tourTab','[data-id="1"]')
 await click('tourRun','[data-key="0-0"]');await wait('ready')
 await page.keyboard.down('Space');await tick(9);await page.keyboard.up('Space')
 await page.keyboard.down('Space');await tick(11);await page.keyboard.up('Space')
 await tick(290)
 assert.equal((await data()).logs[0].seed,75)
 assert.equal((await data()).tour.days[20736],1)
 await page.reload();await click('tour');await click('tourTab','[data-id="1"]')
 assert.match(await modal(),/✓ 完成/)
 await snap('daily-win')
 const report='qa/极境-人物操控与巡回赛.html'
 if(existsSync(report)){
  await page.goto(pathToFileURL(report).href)
  assert.equal(await page.locator('main img').evaluateAll(images=>images.every(im=>im.naturalWidth>0)),true)
  await snap('report')
  await page.locator('.zoom').first().evaluate(b=>b.click())
  assert.ok(await page.locator('dialog').isVisible())
  await key('Escape')
  await page.setViewportSize({width:390,height:844})
  assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
 }
 assert.deepEqual(errors,[])
 console.log('Offline practice checks passed')
}finally{await browser.close()}
