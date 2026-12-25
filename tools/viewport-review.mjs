// Render ordinary recorded inputs in the actual game UI. The additional
// callable exists only in this in-memory QA bundle, never in game.js.
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
const arg=(key,d)=>process.argv.find(v=>v.startsWith('--'+key+'='))?.split('=')[1]??d
const base=arg('source','.'),out='.build/viewport/'+arg('name','current')
const sites=arg('sites','0').split(',').map(Number),dims=arg('size','390x844,844x390').split(',')
const ids=arg('games','0,1,2,3,4,5,6,7,9,10,11').split(',').map(Number)
const read=name=>readFile(base+'/'+name,'utf8')
await mkdir(out,{recursive:true})
const recordings=JSON.parse(await readFile("src/tryouts.json","utf8"))
const injected=`
const inspectionTapes=${JSON.stringify(recordings)}
prefs.mute=true
prefs.quality=1
window.inspectStage=async (id,index)=>{
 home();sport(id);select(index)
 const tape=inspectionTapes[id+'-'+index]
 if(tape.route!==site.id)throw Error('Unexpected route '+site.id)
 const shot={...tape,seed:0,rules:2,version:2,site:index,power:site.target,kit:0}
 await load(shot)
 if(mode!=='replay')throw Error('Scene failed to load')
 watching=false
 replayTime=[1.94,3.3,3.4,4.66,5.77,6.45,5.45,6.67,0,5.92,8.34,6.63][id]
 const frame=frames[Math.floor(replayTime/dt)]
 if(!frame||frame.end)throw Error(site.name+" ended before capture")
 s=snapshot(frame)
 setMode('fly');record=shot.actions.filter(x=>x[0]<s.n)
 for(let i=Math.max(0,s.n-200);i<=s.n;i++)world.trace?.buffer.write(frames[i])
 lag=0;clock=s.t;cam=0
 render()
}
window.measureView=(view=0)=>{
 cam=view;world.resize(prefs.quality);render()
 const elts=[...document.querySelectorAll('button, [role="button"]')].filter(o=>o.getClientRects().length)
 const offscreen=[],covered=[],small=[],controls=[]
 for(const el of elts){
  const {x,y,width:w,height:h}=el.getBoundingClientRect()
  const name=el.id||el.dataset.action||el.textContent.trim()
  if(el.closest('.controls')){
   controls.push({id:el.id,x:x+w/2,y:y+h/2,w,h})
   if(w<43.9||h<43.9)small.push(name)
  }
  if(x<-.5||y<-.5||x+w>innerWidth+.5||y+h>innerHeight+.5)offscreen.push(name)
  else if(!el.contains(document.elementFromPoint(x+w/2,y+h/2)))covered.push(name)
 }
 const gl=world.renderer.getContext()
 if(gl.getError()||gl.isContextLost())throw Error('WebGL error')
 return {offscreen,covered,small,controls,fov:world.camera.getEffectiveFOV(),t:s.t}
}`
const script=(await build({stdin:{contents:(await read('src/app.js')).replaceAll('requestAnimationFrame(loop)','void 0')+'\n'+injected,resolveDir:resolve(base,'src')},loader:{'.mp3':'dataurl'},target:'safari16',bundle:true,write:false})).outputFiles[0].text
const html=(await read('public/index.html')).replace('<script src="game.js" defer></script>','<link rel="stylesheet" href="web.css"><link rel="icon" href="data:,">')
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const page=await browser.newPage({hasTouch:process.argv.includes('--touch')})
 const errors=[],results=[]
 const touch=process.argv.includes('--touch')&&!process.argv.includes('--baseline')
 const session=touch?await page.context().newCDPSession(page):null
 async function dualInput(buttons){
   const trial=[buttons[0],buttons.at(-1)]
   if(buttons.length<2)throw Error('Missing touch controls')
   for(let count=1;count<=2;count++){
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:trial.slice(0,count).map(({x,y},id)=>({x,y,id}))})
   }
   const both=await page.evaluate(list=>list.every(o=>document.getElementById(o.id).classList.contains('held')),trial)
   await session.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]})
   const clean=await page.evaluate(()=>document.querySelectorAll('.controls .held').length===0)
   return both&&clean
 }
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,260))})
 await page.route('**/*',route=>{
  const p=new URL(route.request().url()).pathname
  if(p==='/')return route.fulfill({contentType:'text/html',body:html})
  if(p==='/web.css')return route.fulfill({path:base+'/web/screen.css'})
  if(p.endsWith('.woff2'))return route.fulfill({path:'dist'+p})
  return route.fulfill({path:base+'/public'+p})
 })
 await page.goto('http://localhost/')

 await page.addScriptTag({content:script})
 await page.evaluate(()=>document.fonts.ready)
 for(const id of ids)for(const index of sites){
  await page.evaluate(([id,i])=>window.inspectStage(id,i),[id,index])
  for(const size of dims){
   const [width,height]=size.split('x').map(Number)
   await page.setViewportSize({width,height})
   for(const cam of arg('cams','0').split(',').map(Number)){
    const stats=await page.evaluate(c=>window.measureView(c),cam)
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
    const name=[id,index,size,cam].join('-')
    await page.screenshot({path:out+'/'+name+'.jpg',type:'jpeg',quality:92})
    if(session&&cam===0&&size===dims[0])stats.dualInput=await dualInput(stats.controls)
    results.push({name,...stats})
    console.log(name,stats.offscreen.join(','),stats.covered.join(','))
    if(errors.length)throw Error(errors.join('\n'))
   }
  }
 }
 await writeFile(out+'/results.json',JSON.stringify(results,null,2))
 if(!process.argv.includes('--baseline')&&results.some(r=>r.dualInput===false||r.offscreen.length||r.covered.length||r.small.length&&process.argv.includes('--touch')))throw Error('Check visible control bounds in '+out+'/results.json')
}finally{await browser.close()}
