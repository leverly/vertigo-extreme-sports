import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import sharp from 'sharp'
import {mkdir,writeFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {frames} from './field-stills.mjs'
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio']})
const out='.build/parity/field'
await mkdir(out,{recursive:true})
const errors=[],checks=[]
const release=process.argv[2]||'极境网页版.html'
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},offline:true})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,260))})
 await page.goto(pathToFileURL(release).href)
 const snap=async tag=>page.screenshot({path:out+'/'+tag+'.jpg',quality:90,animations:'disabled'})
 for(const {id,key,path} of frames){
  const index=Number(key.split('-')[1])
  await page.locator('.sports button[data-id="'+id+'"]').click()
  await page.locator('#sites .site').nth(index).click()
  const src=await page.evaluate(async()=>{
   const el=document.querySelector('body.park #cityCovers img.shown,body:not(.park) #backdrop img.shown')
   await el.decode()
   if(el.naturalWidth!==1672||el.naturalHeight!==941)throw Error('Wrong artwork size')
   const thumb=document.querySelector('.site[aria-pressed=true]')
   if(!thumb.style.getPropertyValue('--pic').includes(el.src))throw Error('Thumbnail mismatch')
   if(document.querySelector('#home').innerText.includes('实机截图'))throw Error('Artwork mislabeled')
   return el.src
  })
  const expected=await sharp('public/'+path).webp({quality:88}).toBuffer()
  assert.ok(src==='data:image/webp;base64,'+expected.toString('base64'),key)
  checks.push({id:key,sha256:createHash('sha256').update(expected).digest('hex')})
  if(index)continue
  for(const [width,height] of [[390,844],[320,640],[844,390],[1280,800]]){
   await page.setViewportSize({width,height})
   const problems=await page.evaluate(()=>{
    const r=e=>e.getBoundingClientRect()
    const items=[...document.querySelectorAll('#home button')].filter(el=>el.getClientRects().length)
    const issues=items.filter(e=>{
     const a=r(e)
     return a.top<-.5||a.bottom>innerHeight+.5||a.left<-.5||a.right>innerWidth+.5||
       !e.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2))
    }).map(e=>e.id||e.textContent)
    if(r(document.querySelector('.intro')).bottom>r(document.querySelector('.pick')).top)issues.push('intro + picker')
    return issues
   })
   if(problems.length)errors.push({key,width,problems})
   if([1,3,5,7,9,10,11].includes(id))await snap(key+'-'+width)
  }
 }
 if(process.argv[3]){
  await page.goto(pathToFileURL(process.argv[3]).href)
  await page.locator('#sport').selectOption('7')
  await page.locator('#site').selectOption('7-2')
  await page.locator('#poster').click()
  await page.evaluate(async()=>Promise.all([...document.images].map(i=>i.decode())))
  await snap('comparison')
 }
 await writeFile(out+'/checks.json',JSON.stringify({checks,errors},null,2))
 console.log('Checked original covers',checks.length,'Errors',JSON.stringify(errors))
 assert.equal(errors.length,0)
}finally{await browser.close()}
