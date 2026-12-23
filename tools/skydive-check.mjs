import {chromium} from 'playwright'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',msg=>{if(msg.type()==='error'){console.error(msg.text());errors.push(msg.text())}})
 // Supply one display frame per request. Timing and physics stay inside game.js.
 await page.addInitScript(()=>{
   let pending=[],now=0
   window.requestAnimationFrame=fn=>pending.push(fn)
   window.frame=()=>{
     now+=100
     const active=pending;pending=[]
     for(const fn of active)fn(now)
   }
 })
 await page.goto('file://'+resolve('dist/index.html'))
 const pic=async name=>page.screenshot({path:'production/skydive/web-'+name+'.jpg',quality:90})
 const key=k=>page.keyboard.press(k)
 const click=a=>page.locator('[data-action="'+a+'"]').first().evaluate(el=>el.click())
 const ready=()=>page.waitForFunction(()=>document.body.dataset.mode==='ready',null,{polling:100,timeout:18000})
 const steps=async n=>{while(n>0){const f=Math.min(6,n);await page.evaluate(q=>{for(let i=0;i<q;i++)window.frame()},f);n-=f}}
 const get=id=>page.locator('#'+id).textContent()
 await key('3');await page.waitForTimeout(700)
 await pic('home')
 await key('Enter');await ready();await steps(2);await pic('ready')
 await key('Space');await steps(7);await pic('exit')
 await steps(29);await pic('freefall');await key('q');await steps(6);await pic('roll')
 await steps(13);await key('e');await steps(24)
 console.log('rolls',await get('checkpoint'),await get('time'))
 assert.match(await get('checkpoint'),/2 \/ 2/)
 await key('Escape');const paused=await get('time');await steps(2);assert.equal(await get('time'),paused);await key('Escape')
 await key('c');await steps(3);await pic('pov')
 await key('c');await steps(6);await pic('orbit')
 await key('c');await steps(82)
 console.log('approaching',await get('altitude'));await pic('approach')
 for(let i=0;i<35&&Number(await get('altitude'))>269;i++)await steps(1)
 console.log('deploy',await get('altitude'),await get('advice'));await pic('green')
 await key('Space');await steps(12);await pic('inflating')
 await steps(26);await pic('canopy')
 console.log('under canopy',await get('correction'))
 const held=new Set()
 for(let n=0;n<163;n++){
   const cue=await get('correction')
   const alt=Number(await get('altitude'))
   if(alt<=4.8)break
   for(const k of ['A','D','W','S']){
     const down=cue.includes(k+' ')&&alt>12
     if(down&&!held.has(k)){held.add(k);await page.keyboard.down(k.toLowerCase())}
     else if(!down&&held.has(k)){held.delete(k);await page.keyboard.up(k.toLowerCase())}
   }
   await steps(alt<12?1:2)
 }
 await pic('flare');await key('Space');await steps(18)
 console.log('results',await get('sheet'))
 assert.ok(+await page.locator('.total strong').textContent()>850)
 await page.waitForTimeout(300);await pic('results')
 await click('replay');await steps(20);await pic('replay')
 await click('endReplay');await click('retry');await ready()
 await steps(1);assert.equal(await get('altitude'),'1100.0')
 await click('back')
 await page.reload()
 await click('history');await click('historyReplay');await page.waitForFunction(()=>document.body.dataset.mode==='replay',null,{polling:100})
 await page.evaluate(()=>{const el=document.querySelector('#scrub');el.value=el.max;el.dispatchEvent(new Event('input'));window.frame()})
 assert.equal(await get('altitude'),'0.0')
 await click('endReplay');await click('close')
 for(let i=1;i<=2;i++){
   await key('ArrowRight');await key('Enter');await ready();await steps(2)
   await key('Space');await steps(42);await pic('jump'+i)
   await key('Escape');await click('home')
 }
 for(let k of ['2','1','4']){
   await key(k);await key('Enter');await ready();await steps(2)
   console.log(k,await get('phase'))
   if(k==='2')assert.equal(await get('deployLabel'),'开伞')
   await click('back')
 }
 assert.deepEqual(errors,[])
 console.log('DONE')
}finally{await browser.close()}
