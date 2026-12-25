import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {passages,kayakScore} from '../src/kayak/paddle.js'
import {crossPassage} from './kayak-driver.mjs'

const browser=await chromium.launch({args:['--allow-file-access-from-files','--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}})
 const errors=[]
 page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 page.on('console',e=>{if(e.type()==='error'){console.error(e.text());errors.push(e.text())}})
 const logs=passages.map((site,i)=>{
  const {s,actions}=crossPassage(site,26)
  return {...kayakScore(s),actions,date:Date.now(),site:i}
 })
 await page.addInitScript(logs=>{
  localStorage.setItem('vertigo-v1',JSON.stringify({best:[897,0,0],kayak:{count:3,logs,best:logs.map(r=>r.time),site:0}}))
  let queue=[],now=0
  window.requestAnimationFrame=fn=>queue.push(fn)
  window.frame=()=>{now+=100;const active=queue;queue=[];for(const fn of active)fn(now)}
 },logs)
 const url=pathToFileURL(resolve(process.argv[2]||'dist/index.html')).href
 if(process.argv[2]==='极境网页版.html')await page.context().setOffline(true)
 await page.goto(url+'#kayak')
 const pic=async name=>{await page.screenshot({path:(process.argv[3]||'.build/kayak')+'/'+name+'.jpg',quality:92});console.log(name)}
 const key=k=>page.keyboard.press(k)
 const click=(a,i=0)=>page.locator('[data-action="'+a+'"]').nth(i).evaluate(e=>e.click())
 const ready=async mode=>{
  await page.waitForFunction(m=>document.getElementById('loading').hidden&&(document.body.dataset.mode===m||document.querySelector('#heading')?.textContent==='场景载入失败'),mode,{polling:100,timeout:30000})
  assert.equal(await page.locator('body').getAttribute('data-mode'),mode)
 }
 const step=(n=1)=>page.evaluate(n=>{for(let i=0;i<n;i++)window.frame()},n)
 const get=id=>page.locator('#'+id).textContent()
 const seek=t=>page.evaluate(t=>{const el=document.querySelector('#scrub');el.value=t??el.max;el.dispatchEvent(new Event('input'));window.frame()},t)
 assert.equal(await get('sportTitle'),'海洋皮划艇')
 for(const [width,height] of [[960,600],[390,844],[1280,800]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(600);await pic('layout-'+width)
  const blocked=await page.locator('#home button').evaluateAll(nodes=>nodes.filter(el=>{
   const r=el.getBoundingClientRect()
   return !el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
  }).map(el=>el.title||el.textContent))
  assert.deepEqual(blocked,[])
 }
 await click('guide');assert.equal(await get('heading'),'划行指南');await click('close')
 for(const [i,site] of passages.entries()){
  await click('site',i);await page.waitForTimeout(600);await pic('home-'+site.id)
  await key('Enter');await ready('ready');await step(2);await pic('ready-'+site.id)
  await key('Space');await page.keyboard.down('w');await step(4)
  await page.keyboard.down('a');await step(2);await page.keyboard.up('a')
  assert.ok(+await get('kaySpeed')>4)
  await pic('play-'+site.id)
  await key('Escape');const now=await get('kayTime');await step();assert.equal(await get('kayTime'),now)
  await page.keyboard.up('w');await key('Escape');await key('r');await ready('ready')
  assert.equal(await get('kayTime'),'0.00')
  await page.keyboard.down('ArrowUp');await step(2);assert.ok(+await get('kaySpeed')>0)
  await page.keyboard.up('ArrowUp');await key('Escape');await click('home')
  await click('history');await click('historyReplay',i);await ready('replay')
  await seek([3.6,4.4,9.4][i]);await pic('orbit-'+site.id)
  await key('c');await seek([11.5,6.1,12.1][i]);await pic('follow-'+site.id)
  await key('c');await seek([9.8,10.8,18][i]);await pic('pov-'+site.id)
  await seek(null);assert.equal(await get('kayDist'),String(site.length))
  assert.equal(await get('kayTime'),logs[i].time.toFixed(2))
  assert.equal(await page.evaluate(()=>document.querySelector('#world').getContext('webgl2').getError()),0)
  await click('endReplay');await click('close')
 }
 for(const k of ['1','2','3','4','5','6','7','8','h','j','k']){
  await key(k);console.log(k,await get('sportTitle'))
 }
 assert.equal(await get('sportTitle'),'海洋皮划艇')
 assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')).best[0]),897)
 assert.deepEqual(errors,[])
 console.log('DONE')
}finally{await browser.close()}
