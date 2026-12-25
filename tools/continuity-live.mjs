// Native animation clock, shipped offline bundle, full HUD. Short samples
// are for regression triage and cannot replace sustained tests on hardware.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const base='.build/continuity'
await mkdir(base,{recursive:true})
const file=process.argv[2]||'极境网页版.html'
const sha256=createHash('sha256').update(await readFile(file)).digest('hex')
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const p=await browser.newPage({offline:true,viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,250))})
 p.setDefaultTimeout(15000)
 if(process.argv.includes('--report')){
  await p.goto(pathToFileURL('qa/实机一致性验收.html').href)
  await p.waitForSelector('#sites img')
  await p.evaluate(async()=>{
   const seen=new Set()
   for(let i=0;i<33;i++){
    for(let el of document.querySelectorAll('#modes button')){
     el.click()
     for(let img of document.querySelectorAll('.frame img'))await img.decode()
    }
    seen.add(document.querySelector('#venue').textContent)
    document.querySelector('#next').click()
   }
   if(seen.size!==33)throw Error('Cannot access all venues')
   document.querySelector('#modes button').click()
  })
  for(const [width,height] of [[1440,900],[390,844]]){
   await p.setViewportSize({width,height})
   await p.waitForFunction(()=>Array.from(document.images).every(x=>x.complete))
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await p.waitForTimeout(500)
   assert.equal(await p.locator("header").count(),1)
   console.log(width,await p.locator("footer").boundingBox())
   await p.screenshot({path:base+'/report-'+width+'.jpg',quality:88,fullPage:true})
  }
  assert.deepEqual(errors,[])
  console.log('Report checked, 33 venues, 4 comparisons, 2 viewports')
 }else{
  await p.goto(pathToFileURL(file).href)
  const click=(act,selector='')=>p.locator('[data-action='+act+']'+selector).first().evaluate(el=>el.click())
  const waiting=mode=>p.waitForFunction(mode=>document.body.dataset.mode===mode&&document.getElementById('loading').hidden,mode)
  const results=[]
  for(const id of [0,1,2,11,3,4,5,6,7,10,9]){
   await waiting('home')
   await click('sport','[data-id="'+id+'"]')
   await click('site','[data-id="0"]')
   const name=await p.locator('#place').textContent()
   const start=performance.now()
   await click('tryout')
   await waiting('replay')
   const load=Math.round(performance.now()-start)
   const sample=await p.evaluate(async()=>{
    const c=document.querySelector('#world'),gl=c.getContext('webgl2')
    const renderer=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
    const tick=()=>new Promise(r=>requestAnimationFrame(r))
    for(let i=0;i<30;i++)await tick()
    const ms=[],widths=new Set()
    let prev=await tick()
    for(let i=0;i<120;i++){
     const t=await tick()
     ms.push(t-prev);prev=t
     widths.add(c.width)
    }
    ms.sort((a,b)=>a-b)
    if(gl.isContextLost())throw Error('context lost')
    return {renderer,widths:[...widths],p50:+ms[59].toFixed(1),p95:+ms[113].toFixed(1),over34:ms.filter(t=>t>34).length}
   })
   assert.deepEqual(errors,[])
   results.push({id,name,load,...sample})
   console.log(name,load,sample.p50,sample.p95,sample.over34,sample.widths)
   await p.keyboard.press('Escape')
  }
  await writeFile('qa/实机帧间隔.json',JSON.stringify({sha256,browser:browser.version(),viewport:[1440,900],warm:30,samples:120,results},null,2)+'\n')
 }
}finally{await browser.close()}
