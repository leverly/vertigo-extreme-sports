// For visual regression only. Bundle an in-memory player from either source
// tree and the SAME input file. QA hooks never enter the production bundle.
import {build} from 'esbuild'
import {chromium} from 'playwright'
import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import clips from '../src/tryouts.json' with {type:'json'}
const dir='.build/matchplay',before=process.argv.includes('--before'),film=process.argv.includes('--film')
const root=before?dir+'/original':'.',out=dir+(before?'/past':'/current')
const samples=[[0,0,1],[1,0,5.6],[2,2,2.25],[11,1,7.6],[3,0,2.35],[4,1,4.2],[5,2,7.1],[6,2,4],[7,0,12.6],[9,0,4.5],[10,2,11.6]]
const fps=30,frames=4*fps
await mkdir(out,{recursive:true})
if(film)await mkdir(out+'/film',{recursive:true})
const read=path=>readFile(root+'/'+path,'utf8')
const app=(await read('src/app.js')).replace('while(!state.end){','while(!state.end&&state.n<movie.stop){')+`
prefs.mute=true;prefs.quality=1;prefs.cam=0;prefs.motion=true
window.stage=async(id,index,input)=>{
 home();sport(id);select(index)
 const item=typeof tryout==='function'?tryout(id,index,site,0):{...input,version:site.version,site:index,power:site.target,rules:2,kit:0,seed:0}
 await load(item)
 if(mode!=='replay')throw Error('Load failed '+site.name)
 watching=false;cam=0;setMode('fly')
 return [site.name,frames.length]
}
window.shot=n=>{
 s=snapshot(frames[n]);record=movie.actions.filter(a=>a[0]<n)
 clock=s.t;lag=orbit=0;frameDuration=1/30
 if(world.trace)for(let j=Math.max(0,n-192);j<n;j++)world.trace.buffer.write(frames[j])
 render()
 const gl=world.renderer.getContext()
 if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('WebGL '+site.name)
 return [s.n,s.d,s.x,s.y,s.speed,s.gate,s.hits,s.faults,s.roll]
}
`
const {outputFiles}=await build({stdin:{contents:app,resolveDir:resolve(root,'src')},loader:{'.mp3':'dataurl'},bundle:true,write:false,target:'safari16',format:'iife'})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
const errors=[],table=[]
try{
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1})
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,350))})
 await page.route('**/*',async route=>{
  const name=new URL(route.request().url()).pathname.slice(1)
  if(!name)return route.fulfill({contentType:'text/html',body:(await read('public/index.html')).replace('<head>','<head><link rel="icon" href="data:,">').replace('</head>','<link rel="stylesheet" href="web.css"></head>')})
  if(name==='game.js')return route.fulfill({contentType:'application/javascript',body:outputFiles[0].text})
  if(name==='web.css')return route.fulfill({contentType:'text/css',body:await readFile('web/screen.css','utf8')})
  if(!/^[\w/-]+\.(png|webp|css|woff2)$/.test(name))return route.abort()
  return route.fulfill({path:name.endsWith('woff2')?'dist/'+name:root+'/public/'+name})
 })
 await page.addInitScript(()=>{window.requestAnimationFrame=()=>0})
 await page.goto('http://localhost/')
 await page.evaluate(()=>document.fonts.ready)
 for(const [key,data] of Object.entries(clips)){
  const [id,i]=key.split('-').map(Number)
  const cut=samples.findIndex(([k,j])=>k===id&&i===j)
  const t=samples.find(([k])=>k===id)[2]+2
  const [name,count]=await page.evaluate(v=>window.stage(...v),[id,i,data])
  const target=Math.min(Math.round(t*120),count-2)
  const n=film&&cut!==-1?target-240:target
  await page.evaluate(n=>{for(let j=Math.max(0,n-96);j<n;j+=4)window.shot(j)},n)
  if(film&&cut!==-1){
   for(let j=0;j<frames;j++){
    const state=await page.evaluate(n=>window.shot(n),n+4*j)
    const img=await page.screenshot({type:'jpeg',quality:95})
    await writeFile(out+'/film/'+String(cut*frames+j).padStart(4,'0')+'.jpg',img)
    if(j===frames/2){await writeFile(out+'/'+key+'.jpg',img);table.push({key,name,state})}
   }
  }else{
   const state=await page.evaluate(n=>window.shot(n),target)
   await page.screenshot({path:out+'/'+key+'.jpg',quality:95})
   table.push({key,name,state})
  }
  console.log(key,name,table.at(-1).state[0])
  if(errors.length)throw Error(errors.join('\n'))
 }
 await writeFile(out+'/shots.json',JSON.stringify(table,null,2))
}finally{await browser.close()}
if(film){
 await mkdir('production/tryout',{recursive:true})
 execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','30','-i',out+'/film/%04d.jpg','-vf','scale=1280:800:out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-threads','4','-crf','20','-movflags','+faststart','-an','production/tryout/极境-11项实机动作.mp4'],{stdio:'inherit'})
}
