import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {readFile,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
const shots='.build/kinetics/'
const errors=[]
function listen(p){
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,320))})
}
try{
 const p=await browser.newPage({offline:true})
 listen(p)
 await p.goto(pathToFileURL('qa/画面与体感复盘.html').href)
 await p.waitForFunction(()=>document.querySelector('video').readyState>=1)
 assert.equal(await p.locator('tbody tr').count(),33)
 assert.equal(await p.locator('#picks button').count(),11)
 for(let i=0;i<11;i++){
  await p.locator('#picks button').nth(i).click()
  await p.waitForFunction(i=>{const v=document.querySelector('video');return !v.paused&&v.readyState>=2&&v.currentTime>i*4&&v.currentTime<i*4+1.5},i)
 }
 await p.locator('#picks button').nth(6).click()
 await p.locator('#repeat').click()
 await p.waitForFunction(()=>document.querySelector('video').currentTime>24.4)
 await p.locator('video').evaluate(v=>v.pause())
 for(const [width,height] of [[1280,800],[390,844]]){
  await p.setViewportSize({width,height})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.evaluate(()=>window.scrollTo(0,0))
  await p.screenshot({path:shots+'report-'+width+'.jpg',quality:90})
 }
 assert.deepEqual(errors,[])
 console.log('11/11 clip seeks, both widths OK')
 await p.close()
 if(process.argv.includes('--load')){
  const report={browser:browser.version(),size:[1440,900],builds:{},runs:[]}
  const names=['before','after']
  const files=[shots+'base/极境网页版.html','极境网页版.html']
  for(let i=0;i<2;i++)report.builds[names[i]]=createHash('sha256').update(await readFile(files[i])).digest('hex')
  for(const key of [0,1,1,0]){
   const page=await browser.newPage({viewport:{width:1440,height:900},offline:true})
   listen(page)
   await page.goto(pathToFileURL(files[key]).href)
   const times=[]
   for(const id of [0,1,2,11,3,4,5,6,7,10,9]){
    const result=await page.evaluate(async id=>{
     const find=s=>document.querySelector(s)
     const tick=()=>new Promise(r=>requestAnimationFrame(r))
     find('.sports [data-id="'+id+'"]').click()
     find('#sites .site').click()
     await find('body.park #cityCovers img.shown,body:not(.park) #backdrop img.shown').decode()
     await tick()
     const start=performance.now()
     find('#home [data-action=start]').click()
     while(document.body.dataset.mode!=='ready'||!find('#loading').hidden){
      if(performance.now()-start>15000)throw Error('stage failed: '+id)
      await tick()
     }
     await tick()
     const ms=Math.round(performance.now()-start)
     const name=find('#place').textContent
     find('[data-action=back]').click()
     await tick()
     return {id,name,ms}
    },id)
    times.push(result)
    assert.deepEqual(errors,[])
   }
   console.log(names[key],times.map(t=>t.ms).join(' '))
   report.runs.push({version:names[key],times})
   await page.close()
  }
  await writeFile('qa/motion/ready.json',JSON.stringify(report,null,2)+'\n')
 }
}finally{await browser.close()}
