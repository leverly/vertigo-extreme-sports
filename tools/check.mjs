import {chromium} from 'playwright'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--allow-file-access-from-files']})
try {
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 const failures=[]
 page.on('console',msg=>{if(msg.type()==='error') failures.push(msg.text())})
 page.on('pageerror',e=>failures.push(String(e)))
 await page.goto('file://'+resolve('dist/index.html'))
 const wait=t=>page.waitForTimeout(t)
 const pic=async name=>{await wait(300);await page.screenshot({path:'production/evidence/'+name+'.jpg',quality:90})}
 const click=action=>page.click('[data-action="'+action+'"]')
 await page.keyboard.press('1')
 await pic('home')
 await click('start')
 await page.waitForSelector('#launch',{timeout:15000})
 await pic('ready')
 await page.keyboard.down('Space')
 await wait(900)
 await page.keyboard.up('Space')
 await wait(1300)
 await pic('air')
 await page.waitForSelector('[data-action=replay]',{timeout:90000})
 await pic('results')
 await page.click('#profile')
 await pic('movie')
 assert.equal(await page.getAttribute('body','data-mode'),'replay')
 await click('endReplay')
 await click('home')
 await page.reload()
 await click('history')
 assert.equal(await page.locator('[data-action=historyReplay]').count(),1)
 assert.deepEqual(failures,[])
} finally {await browser.close()}
