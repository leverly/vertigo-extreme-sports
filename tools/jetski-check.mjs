import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {mkdir} from 'node:fs/promises'
import {seas,raceScore} from '../src/jetski/race.js'
import {chase} from './jetski-driver.mjs'

const dir='production/jetski'
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 page.on('console',m=>{if(m.type()==='error'||m.text().includes('音效载入失败')){errors.push(m.text().slice(0,240));console.error(errors.at(-1))}})
 const logs=seas.map((site,i)=>{
  const {actions,s}=chase(site)
  return {...raceScore(s),site:i,date:Date.now(),actions}
 })
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({best:[445,0,0],jetski:{count:3,site:0,best:[0,0,0],logs}}))
  let jobs=[],time=0
  window.requestAnimationFrame=fn=>jobs.push(fn)
  window.step=(n=1)=>{for(let i=0;i<n;i++){
   const queue=jobs;jobs=[];time+=100
   for(const f of queue)f(time)
  }}
  window.decoded=[]
  const decode=AudioContext.prototype.decodeAudioData
  AudioContext.prototype.decodeAudioData=async function(...a){
   const snd=await decode.apply(this,a);window.decoded.push(snd.duration);return snd
  }
 },logs)
 await page.context().setOffline(true)
 await page.goto(pathToFileURL(resolve('极境网页版.html')).href+'#jetski')
 const get=id=>page.locator('#'+id).textContent({timeout:4000})
 const click=(k,i=0)=>page.locator('[data-action="'+k+'"]').nth(i).evaluate(e=>e.click(),null,{timeout:5000})
 const key=k=>page.keyboard.press(k)
 const shot=async id=>{console.log(id);await page.screenshot({path:dir+'/'+id+'.jpg',quality:90})}
 const wait=m=>page.waitForFunction(m=>document.body.dataset.mode===m&&document.querySelector('#loading').hidden,m,{polling:100,timeout:18000})
 const step=n=>page.evaluate(n=>step(n),n)
 const seek=t=>page.evaluate(t=>{const r=document.getElementById('scrub');r.value=t??r.max;r.dispatchEvent(new Event('input'));step()},t)
 assert.equal(await get('sportTitle'),'花式摩托艇')
 await page.waitForTimeout(650)
 for(const [width,height] of [[390,844],[844,390],[960,600],[1280,800],[1440,900]]){
  await page.setViewportSize({width,height})
  await page.screenshot({path:'.build/jetski/menu-'+width+'.jpg'})
  const blocked=await page.locator('#home button').evaluateAll(els=>els.filter(el=>{
   const b=el.getBoundingClientRect();return b.width&&!el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2))
  }).map(el=>el.title||el.textContent))
  console.log(width,blocked)
  if(blocked.length)errors.push([width,blocked])
 }
 await page.setViewportSize({width:1280,height:800})
 await key('5');assert.equal(await get('sportTitle'),'越野摩托车')
 await key('j');await click('guide');assert.equal(await get('heading'),'摩托艇指南');await click('close')
 for(let i=0;i<seas.length;i++){
  const site=seas[i]
  await click('site',i);await page.waitForTimeout(590)
  assert.equal(await get('height'),String(site.length))
  await shot('home-'+site.id)
  await click('history');await click('historyReplay',i);await wait('replay')
  await seek(5.86);await shot('air-'+site.id)
  await key('c');await seek(3.44);await shot('pursuit-'+site.id)
  await key('c');await seek(4.41);await shot('pov-'+site.id)
  await seek(null)
  assert.equal(await get('jetMeters'),site.length+' / '+site.length+' m')
  assert.equal(await get('jetTricks'),site.waves.length+' / '+site.waves.length)
  assert.equal(await page.evaluate(()=>document.querySelector('#world').getContext('webgl2').getError()),0)
  await click('endReplay');await click('close')
 }
 await click('site');await key('Enter');await wait('ready');await step(1);await shot('start')
 await key('Space');await step(1);await key('Escape');assert.equal(await get('heading'),'已暂停')
 await key('Escape');await key('r');await wait('ready')
 await page.keyboard.down('w');await step(48);await page.keyboard.down('Space');await step(11);await shot('takeoff')
 await step(5);await shot('release');await page.keyboard.up('Space')
 await step(10);await shot('splash');assert.equal(await get('jetTricks'),'1 / 5')
 await page.keyboard.up('w')
 await key('Escape');await click('home');await key('8');assert.equal(await get('sportTitle'),'巨浪冲浪')
 assert.equal(await page.locator('#jetHUD').isVisible(),false)
 const decoded=await page.evaluate(()=>window.decoded)
 assert.ok(decoded.some(t=>t>=9&&t<9.3)&&decoded.some(t=>t>=1.58&&t<1.8))
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')).best[0]),445)
 assert.deepEqual(errors,[])
 console.log('PASS offline')
}finally{await browser.close()}
