// Exercise the shipped UI offline. Advance only the display clock. Never write a score.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {trials} from './tryouts.mjs'
const [file='极境网页版.html',out='.build/matchplay/check',which]=process.argv.slice(2)
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
const errors=[],summary=[]
const hash=async()=>createHash('sha256').update(await readFile(file)).digest('hex')
const build=await hash()
await mkdir(out,{recursive:true})
try{
 const page=await browser.newPage({offline:true,viewport:{width:1280,height:800}})
 page.setDefaultTimeout(25000)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,400))})
 await page.addInitScript(()=>{
  let t=0,q=[]
  window.requestAnimationFrame=fn=>q.push(fn)
  window.runFrames=(n,ms=16.6667)=>{for(let k=0;k<n;k++){t+=ms;const batch=q;q=[];for(const f of batch)f(t)}}
 })
 const step=n=>page.evaluate(n=>window.runFrames(n),n)
 const click=(k,extra='')=>page.locator('[data-action="'+k+'"]'+extra+':visible').first().click({force:true})
 const wait=m=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.querySelector('#loading').hidden,m,{polling:70})
 const press=k=>page.keyboard.press(k)
 const save=()=>page.evaluate(()=>localStorage.getItem('vertigo-v1'))
 async function snap(name){
  await step(1);await page.waitForTimeout(100)
  await page.screenshot({path:out+'/'+name+'.jpg',quality:92})
 }
 async function inside(selector){
  const bad=await page.locator(selector).evaluateAll(nodes=>nodes.filter(n=>{
   const r=n.getBoundingClientRect()
   const hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
   return r.width<1||r.height<1||r.x<0||r.right>innerWidth+1||r.bottom>innerHeight+1||r.y<0||!n.contains(hit)||n.disabled
  }).map(n=>n.outerHTML.slice(0,140)))
  assert.deepEqual(bad,[],selector+' '+bad.join(' '))
 }
 await page.goto(pathToFileURL(file).href)
 for(const [id,sites] of trials)for(const [i,site] of sites.entries()){
  const key=id+'-'+i
  if(which&&!which.split(',').includes(key))continue
  await click('sport','[data-id="'+id+'"]')
  await page.locator('#sites .site').nth(i).click({force:true})
  await page.waitForTimeout(610)
  await inside('#home .intro .actions button:visible')
  const still=await page.evaluate(id=>{
   const img=document.querySelector(id===3?'#cityCovers .shown':'#backdrop .shown')
   return [img?.naturalWidth,img?.naturalHeight,img?.src.startsWith('data:image/webp;'),document.querySelector('#stillLabel')?.textContent]
  },id)
  assert.ok(still[0]>960&&still[1]>540&&still[2]&&still[3]?.includes('实机'),site.name+JSON.stringify(still))
  const saved=await save()
  await snap(key+'-home')
  await click('tryout')
  await wait('replay')
  await step(4)
  assert.equal(await page.locator('#place').innerText(),site.name)
  if(id===3)assert.equal(await page.evaluate(()=>window.__GA__.phase()),site.id)
  assert.equal(await page.locator('#rate').innerText(),'1×')
  await inside('#moments button:visible, #replay button:visible')
  const at=[2.27,4.6,3.6,3.35,5.93,11.6,6,7,0,6.1,8.3,8.8][id]
  const seek=target=>page.locator('#scrub').evaluate((el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))},target)
  await seek(at-.35);await press('Space');await step(20);await snap(key+'-play')
  await press('Space')
  const slider=page.locator('#scrub')
  const t=await slider.inputValue()
  assert.ok(Math.abs(+t-at)<.06,t+' != '+at)
  await press('c');await step(1);await press('c');await step(1);await press('c')
  await click('practice')
  assert.equal(await page.locator('#sheet').getAttribute('data-panel'),'prepare')
  await press('Enter');await wait('fly')
  await page.keyboard.down('d');await step(12);await page.keyboard.up('d')
  await press('Escape');await click('restore');await wait('replay')
  assert.equal(await slider.inputValue(),t)
  await seek(1000);await step(1)
  assert.match(await page.locator('#phase').innerText(),/演示结束/)
  await click('play');await step(4)
  assert.ok(+await slider.inputValue()<.12)
  if(i===0){
   await page.setViewportSize({width:390,height:844});await step(2)
   await inside('#moments button:visible,#replay button:visible');await snap(key+'-mobile')
   await page.setViewportSize({width:1280,height:800})
  }
  if(i===2){
   await click('startTrialRace');await wait('ready');await step(2)
   assert.equal(await page.locator('#place').innerText(),site.name)
   await click('back')
  }else await press('Escape')
  await wait('home')
  assert.equal(saved,await save(),'Trial altered career at '+key)
  if(i===0){
   for(const [width,height] of [[320,640],[390,844],[960,600]]){
    await page.setViewportSize({width,height})
    await inside('#home .intro .actions button:visible')
    if(width===390)await snap(key+'-phone')
   }
   await page.setViewportSize({width:1280,height:800})
  }
  assert.deepEqual(errors,[])
  summary.push({key,name:site.name,time:+t,duration:+await slider.getAttribute('max')})
  console.log(key,site.name,'OK')
 }
 assert.equal(await hash(),build,'Offline export changed while checking it')
 await writeFile(out+'/build.txt',build)
 await writeFile(out+'/runs.json',JSON.stringify(summary,null,2))
} catch(e){
 console.error(errors)
 await browser.contexts()[0].pages()[0].screenshot({path:out+'/error.jpg'})
 throw e
} finally{await browser.close()}
