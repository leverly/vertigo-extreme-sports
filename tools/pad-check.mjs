// Simulate a browser-standard controller without touching physical devices.
// Private context, offline export, UI only. No exposure to the game state.
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
const output='.build/matchplay/pad'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
const page=await browser.newPage({offline:true,viewport:{width:1280,height:800}})
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
try{
 await page.addInitScript(()=>{
  let t=0,callbacks=[]
  window.requestAnimationFrame=f=>callbacks.push(f)
  window.simulate=n=>{for(let i=0;i<n;i++){const a=callbacks;callbacks=[];t+=1000/60;a.forEach(f=>f(t))}}
  window.pulses=[]
  window.controller={index:0,mapping:'standard',axes:[0,0],buttons:Array.from({length:17},()=>({pressed:false})),vibrationActuator:{
   playEffect:(type,config)=>{window.pulses.push({type,...config})},reset:()=>{}
  }}
  Object.defineProperty(navigator,'getGamepads',{value:()=>[window.controller]})
 })
 const tick=n=>page.evaluate(n=>window.simulate(n),n)
 const click=(action,more='')=>page.locator('[data-action='+action+']'+more+':visible').first().click({force:true,timeout:24000})
 const button=(i,on)=>page.evaluate(([i,on])=>{controller.buttons[i].pressed=on;simulate(1)},[i,on])
 const mode=()=>page.locator('body').getAttribute('data-mode')
 const wait=type=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.querySelector('#loading').hidden,type,{polling:100,timeout:24000})
 await page.goto(pathToFileURL(process.argv[2]||'极境网页版.html').href+'#kayak')
 await click('settings')
 await click('option','[data-key=pad][data-id="2"]')
 await page.screenshot({path:output+'/settings.jpg'})
 await click('close')
 await click('start');await wait('ready');await tick(2)
 await button(7,true);await tick(54)
 assert.equal(await mode(),'fly')
 await page.evaluate(()=>{controller.axes[0]=.55;simulate(1)})
 const amount=await page.locator('#fine').evaluate(n=>parseFloat(n.style.getPropertyValue('--stick')))
 assert.ok(amount>10&&amount<40,'partial turn '+amount)
 const pulses=await page.evaluate(()=>pulses.slice())
 assert.ok(pulses.length&&pulses[0].type==='dual-rumble')
 await button(3,true);await tick(2)
 assert.equal(await page.locator('#cam').innerText(),'第一人称')
 await page.evaluate(()=>{window.controller=null;simulate(1)})
 assert.equal(await page.locator('#sheet').getAttribute('data-panel'),'pause')
 await click('home');await wait('home')
 await page.keyboard.press('t');await wait('replay')
 await tick(18)
 assert.equal(await page.evaluate(()=>pulses.length),pulses.length)
 assert.deepEqual(errors,[])
 console.log('Simulated standard controller. Partial turn '+amount*2+'%, pulses '+pulses.length+', camera, disconnect pause and silent demo OK')
}finally{await browser.close()}
