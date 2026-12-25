// Exercise the offline release through its public controls. The only clock
// substitution is requestAnimationFrame. No game state or CSS is injected.
import {chromium} from 'playwright'
import sharp from 'sharp'
import {pathToFileURL} from 'node:url'
import {mkdir,writeFile,readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

const [file='极境网页版.html',out='.build/continuity/after',filter='']=process.argv.slice(2)
const baseline=out.endsWith('/before')
const probes=[[0,18],[1,26],[2,22],[11,18],[3,14],[4,41],[5,34],[6,55],[7,23],[10,47],[9,35]]
const report={sha256:createHash('sha256').update(await readFile(file)).digest('hex'),width:1440,height:900,rows:[]}
const errors=[]
await mkdir(out,{recursive:true})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const p=await browser.newPage({viewport:{width:report.width,height:report.height},offline:true})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,500))})
 await p.addInitScript(()=>{
  let t=0,batch=[]
  window.requestAnimationFrame=f=>batch.push(f)
  window.runTicks=(n,ms)=>{while(n-->0){const a=batch;batch=[];t+=ms;for(const fn of a)fn(t)}}
 })
 await p.goto(pathToFileURL(file).href)
 await p.evaluate(()=>document.fonts.ready)
 const tick=(n,ms=100)=>p.evaluate(([n,ms])=>window.runTicks(n,ms),[n,ms])
 const act=(action,extra='')=>p.locator('[data-action="'+action+'"]'+extra).first().evaluate(b=>b.click(),null,{timeout:2300})
 const wait=mode=>p.waitForFunction(m=>document.body.dataset.mode===m&&document.getElementById('loading').hidden,mode,{timeout:15000,polling:60})
 const shot=async name=>{
  const b=await p.screenshot()
  const stats=await sharp(b).stats()
  assert.ok(stats.entropy>3,name+' blank')
  await sharp(b).webp({quality:87}).toFile(out+'/'+name+'.webp')
 }
 const size=()=>p.evaluate(()=>{const c=document.getElementById('world');return [c.width,c.height]})
 const press=k=>p.keyboard.press(k)
 const cam=()=>p.locator('#cam').textContent()
 const choose=async(id,i)=>{
  await act('sport','[data-id="'+id+'"]')
  await act('site','[data-id="'+i+'"]')
 }
 const leave=async()=>{await press('Escape');await act('home');await wait('home')}
 await wait('home')
 // A future baseline may already have the resolution controls.
 await act('settings')
 const fixed='[data-key=adaptive][data-id="0"]'
 if(!baseline||await p.locator(fixed).count())await act('option',fixed)
 await press('Escape')
 for(const [id,n] of probes)for(let i=0;i<3;i++){
  const key=id+'-'+i
  if(filter&&!filter.split(',').includes(key))continue
  await choose(id,i)
  const name=await p.locator('#place').textContent(),sport=await p.locator('.sports [aria-pressed=true]').textContent()
  if(!baseline)await p.evaluate(async ([key,id])=>{
   const pick=document.querySelector(id===3?'#cityCovers img.shown':'#backdrop img.shown')
   const link=window.vertigoImages[pick.dataset.src]
   const btn=document.querySelector('#sites .site[aria-pressed=true]')
   await pick.decode()
   if(!link||link!==pick.src||pick.naturalWidth!==1672||pick.naturalHeight!==941||!btn.style.getPropertyValue('--pic').includes(link))
    throw Error('Incorrect cover or thumbnail for '+key)
  },[key,id])
  if(!baseline)await p.waitForFunction(id=>{
   const pick=document.querySelector(id===3?'#cityCovers img.shown':'#backdrop img.shown')
   const visible=Array.from(document.querySelectorAll('#backdrop img,#cityCovers img')).filter(el=>{
    const st=getComputedStyle(el)
    return el.offsetWidth>0&&st.visibility!=='hidden'&&+st.opacity>0
   })
   return visible.length===1&&visible[0]===pick&&+getComputedStyle(pick).opacity===1
  },id,{polling:75,timeout:6000})
  await p.waitForTimeout(baseline?650:150)
  await shot(key+'-home')
  await act('start');await wait('ready')
  await tick(3)
  if(!id){await p.keyboard.down('Space');await tick([9,10,9][i]);await p.keyboard.up('Space')}
  else if([3,4,5,6,9,10].includes(id))await p.keyboard.down('w')
  if([1,2,3,7,11].includes(id))await press('Space')
  await wait('fly')
  await tick(n)
  if([3,4,5,6,9,10].includes(id))await p.keyboard.up('w')
  await tick(2,1000/60)
  assert.equal(await p.locator('#modal').isHidden(),true,key)
  const buffer=await size()
  assert.deepEqual(buffer,[report.width,report.height],key+' expected a fixed buffer')
  await shot(key)
  const views=[await cam()]
  for(let c=0;c<2;c++){await press('c');await tick(2,1000/60);views.push(await cam())}
  assert.equal(new Set(views).size,3)
  await press('c');await tick(2,1000/60)
  await leave()
  assert.deepEqual(errors,[])
  report.rows.push({key,name,sport,views,n,buffer})
  console.log(key,name,sport)
  await writeFile(out+"/partial.json",JSON.stringify(report))
 }
 if(!baseline&&!filter){
  await act('settings')
  await act('option','[data-key=adaptive][data-id="1"]')
  await press('Escape')
  await choose(11,0)
  await act('tryout');await wait('replay')
  await tick(58,34)
  const down=await size()
  assert.ok(down[0]<report.width&&down[0]*down[1]>=919000)
  for(let i=0;i<11;i++)await tick(20,1000/60)
  const up=await size()
  assert.deepEqual(up,[report.width,report.height])
  report.adaptive={down,up}
  await press('Escape');await wait('home')
 }
 assert.deepEqual(errors,[])
 await writeFile(out+'/report.json',JSON.stringify(report,null,2))
}finally{await browser.close()}
