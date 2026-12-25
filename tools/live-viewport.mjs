// Public controls, default settings and normal play, including the live
// display sampler. Measure rAF intervals, not GPU execution or input latency.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const file='极境网页版.html',dir='qa/viewport'
const digest=async()=>createHash('sha256').update(await readFile(file)).digest('hex')
const report={sha256:await digest(),viewport:[1440,900],warmup:24,samples:120,results:[]}
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const p=await browser.newPage({offline:true,viewport:{width:1440,height:900}})
 report.browser=browser.version()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))})
 p.setDefaultTimeout(20000)
 const act=(action,suffix='')=>p.locator('[data-action="'+action+'"]'+suffix).first().evaluate(e=>e.click())
 const mode=m=>p.waitForFunction(v=>document.body.dataset.mode===v&&document.querySelector('#loading').hidden,m)
 await p.goto(pathToFileURL(file).href)
 for(const id of [0,1,2,3,4,5,6,7,9,10,11]){
  await mode('home')
  await act('sport','[data-id="'+id+'"]')
  await act('site','[data-id="0"]')
  const site=await p.locator('#place').textContent()
  const start=performance.now()
  await act('start')
  await mode('ready')
  const load=Math.round(performance.now()-start)
  const drive=[4,5,6,9,10].includes(id)
  if(drive)await p.keyboard.down('w')
  else await p.keyboard.press('Space',{delay:id===0?930:40})
  await mode('fly')
  if(id===6)await p.waitForTimeout(2600)
  const sample=await p.evaluate(async ({warmup,samples})=>{
   const c=document.querySelector('#world'),gl=c.getContext('webgl2')
   const gpu=gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
   const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
   for(let i=0;i<warmup;i++)await next()
   const ms=[],width=new Set()
   let then=await next()
   for(let i=0;i<samples;i++){
    const now=await next()
    if(document.body.dataset.mode!=='fly'||!document.querySelector('#modal').hidden)throw Error('Interrupted game')
    ms.push(now-then);then=now;width.add(c.width)
   }
   if(gl.isContextLost())throw Error('WebGL lost')
   const sorted=[...ms].sort((a,b)=>a-b)
   const percentile=f=>+sorted[Math.ceil(samples*f)-1].toFixed(1)
   return {gpu,p50:percentile(.5),p95:percentile(.95),long:ms.filter(t=>t>34).length,width:[...width],intervals:ms.map(v=>+v.toFixed(2))}
  },{warmup:report.warmup,samples:report.samples})
  if(drive)await p.keyboard.up('w')
  report.results.push({id,site,load,...sample})
  console.log(site,sample.p50,sample.p95,sample.long)
  assert.deepEqual(errors,[])
  await p.keyboard.press('Escape')
  await p.locator('#sheet [data-action=home]').click()
 }
 assert.equal(await digest(),report.sha256)
 await mkdir(dir,{recursive:true})
 await writeFile(dir+'/live.json',JSON.stringify(report,null,1)+'\n')
}finally{await browser.close()}
