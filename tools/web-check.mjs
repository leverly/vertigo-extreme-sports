// Uses normal browser file permissions. The optional URL should point at
// the static export, running on a local web server.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {mkdir} from 'node:fs/promises'
const home=pathToFileURL(resolve('极境网页版.html')).href
const output='.build/web-check'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const names=['高空蹦极','翼装飞行','直升机跳伞','城市跑酷','越野摩托车','单板滑雪']
try{
 for(const url of [process.argv[2],home].filter(Boolean)){
  const local=url===home,kind=local?'offline':'online'
  const page=await browser.newPage({viewport:{width:1280,height:800}})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,150))})
  page.on('response',res=>{if(res.status()>=400)errors.push(res.status()+' '+res.url().slice(0,130))})
  if(local)await page.context().setOffline(true)
  await page.goto(url+'#moto')
  const text=id=>page.locator('#'+id).textContent()
  const shot=name=>page.screenshot({path:output+'/'+kind+'-'+name+'.jpg',quality:88})
  const ready=mode=>page.waitForFunction(target=>document.body.dataset.mode===target&&document.querySelector('#loading').hidden,mode,{timeout:35000})
  assert.equal(await text('sportTitle'),names[4],errors.join(' '))
  await page.waitForTimeout(650)
  if(!local){
   for(const [width,height] of [[1280,800],[820,620],[390,844],[844,390]]){
    await page.setViewportSize({width,height})
    await shot('home-'+width)
    const controls=await page.locator('#home button').evaluateAll(nodes=>nodes.filter(node=>{
     const r=node.getBoundingClientRect(),target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
     return !node.contains(target)
    }).map(node=>node.outerHTML.slice(0,80)))
    assert.deepEqual(controls,[])
   }
   await page.setViewportSize({width:1152,height:720})
  }
  try{
   for(const i of [5,4,3,2,1,0]){
    await page.locator('.sports button[data-id="'+i+'"]').click()
    assert.equal(await text('sportTitle'),names[i])
    for(const n of local?[0]:[0,1,2]){
     await page.locator('.site').nth(n).click()
     await page.waitForFunction(()=>[...document.querySelectorAll('#backdrop .shown,#cityCovers .shown')].some(img=>img.complete&&img.naturalWidth>0))
     await page.locator('[data-action=start]').click()
     await ready('ready')
     assert.ok(await page.evaluate(()=>{
      const gl=document.querySelector('#world').getContext('webgl2')
      return gl&&!gl.isContextLost()&&gl.getError()===gl.NO_ERROR
     }))
     console.log(kind,names[i],await text('place'))
     if(i===4&&n===0){
      await page.keyboard.down('w')
      await ready('fly')
      await page.waitForFunction(()=>Number(document.querySelector('#mxSpeed').textContent)>2)
      await page.keyboard.up('w')
      await page.keyboard.press('c')
      await shot('ride')
      await page.keyboard.press('Escape')
      await page.locator('#modal [data-action=home]').click()
     }else await page.locator('[data-action=back]').click()
     await ready('home')
     assert.deepEqual(errors,[])
    }
   }
  }catch(e){console.error(errors,await page.locator('#sheet').innerText());throw e}
  await page.close()
 }
}finally{await browser.close()}
