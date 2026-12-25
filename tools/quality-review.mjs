// node tools/quality-review.mjs [--baseline] [--bench] [--film] [--views] [--only=powder,sky]
import {chromium} from 'playwright'
import {build} from 'esbuild'
import sharp from 'sharp'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
const has=k=>process.argv.includes('--'+k)
const only=process.argv.find(s=>s.startsWith('--only='))?.slice(7).split(',')
const base=has('baseline'),root=base?'.build/kinetics/base':'.',dir='.build/kinetics/'+(base?'before':'after')
await mkdir(dir,{recursive:true})
const {outputFiles}=await build({stdin:{contents:await readFile('tools/quality-route.js','utf8'),resolveDir:resolve(root,'tools')},define:{'process.argv':'[]'},bundle:true,format:'iife',target:'safari16',write:false})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const p=await browser.newPage({viewport:has('film')?{width:960,height:600}:{width:1600,height:1000}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.route('**/*',route=>{
  const path=new URL(route.request().url()).pathname
  if(path==='/')return route.fulfill({contentType:'text/html',body:'<!DOCTYPE html><link rel="icon" href="data:,"><body style="margin:0"><canvas></canvas><div id="kayTarget"></div></body>'})
  if(!/^\/[\w-]+\/[\w-]+\.png$/.test(path))return route.abort()
  return route.fulfill({path:root+'/public'+path})
 })
 await p.goto('http://localhost/')
 await p.addScriptTag({content:outputFiles[0].text})
 if(errors.length)throw new Error(errors.join('\n'))
 const routes=await p.evaluate(()=>window.routes),results=[]
 const renderer=await p.evaluate(()=>{
  const gl=document.querySelector('canvas').getContext('webgl2')
  return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
 })
 console.log(renderer)
 for(const row of routes){
  if(only&&!only.includes(row.id)||has('film')&&row.i)continue
  const load=await p.evaluate(([row,q])=>window.start(row,q),[row,has('low')?0:1])
  if(has('film')){
   const folder=dir+'/clip/'+row.id,inputs=[]
   await mkdir(folder,{recursive:true})
   for(let j=0;j<120;j+=10){
    const data=await p.evaluate(j=>window.take(j,10),j)
    inputs.push(...data.inputs)
    await Promise.all(data.frames.map((f,k)=>writeFile(folder+'/'+String(j+k).padStart(3,'0')+'.jpg',Buffer.from(f,'base64'))))
   }
   if(errors.length)throw new Error(errors.join('\n'))
   await writeFile(folder+'/input.json',JSON.stringify(inputs))
   console.log(row.id,inputs.length,'frames')
   continue
  }
  const {stats,frames}=await p.evaluate(([b,v])=>window.capture(b,v),[has('bench')&&!row.i,has('views')?[0,1,2]:[0]])
  if(errors.length)throw new Error(errors.join('\n'))
  for(let i=0;i<frames.length;i++)await sharp(Buffer.from(frames[i],'base64')).webp({quality:89}).toFile(dir+'/'+row.id+(i?'-'+i:'')+'.webp')
  console.log(row.id,load,stats.calls,stats.triangles,stats.ms95??'')
  results.push({...row,load,...stats})
 }
 const name=has('film')?'clip/browser':only?'sample':'report'
 await writeFile(dir+'/'+name+'.json',JSON.stringify({renderer,browser:browser.version(),results},null,2))
}finally{await browser.close()}
