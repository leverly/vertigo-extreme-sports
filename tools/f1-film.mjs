// Deterministic capture of the shipping renderer and sample mixer. The
// disposable Mac harness writes only to .build/f1-film and its own bundle.
import {build} from 'esbuild'
import {cp,mkdir,readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
const app='.build/GPFilm.app',dir=app+'/Contents/Resources/Game',out='.build/f1-film'
const cuts=[
 ['grid',0,3.45,4.2,0],
 ['mountains',1,14.5,3.4,2],
 ['ridge',1,15.4,2.6,0],
 ['tunnel',2,7.2,3.3,1],
 ['pass',2,12.1,4.1,0]
]
const fps=60
if(process.argv.includes('--encode')){
 const args=['-hide_banner','-loglevel','error','-y','-filter_complex_threads','4']
 for(const [name] of cuts)args.push('-threads','1','-framerate',String(fps),'-i',out+'/after/'+name+'/%04d.jpg')
 args.push('-f','s16le','-ar','48000','-ac','2','-i',out+'/mix.pcm')
 const graph=cuts.map((_,i)=>'['+i+':v]').join('')+'concat=n='+cuts.length+':v=1:a=0,scale=1440:810:out_color_matrix=bt709:out_range=tv,format=yuv420p[v]'
 args.push('-filter_complex',graph,'-map','[v]','-map',cuts.length+':a','-af','afade=t=out:st=17.27:d=0.33','-c:v','libx264','-crf','19','-preset','fast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','production/f1/F1实机预览.mp4')
 execFileSync('ffmpeg',args,{stdio:'inherit'})
 process.exit()
}
await mkdir(dir,{recursive:true});await mkdir(out,{recursive:true});await mkdir(app+'/Contents/MacOS',{recursive:true})
for(const path of ['media/vista.png','media/pine.png','media/meadow.png','f1/sunset.png'])await cp('public/'+path,dir+'/'+path)
await cp('dist/inter-latin-900-italic.woff2',dir+'/inter.woff2')
await writeFile(dir+'/index.html','<style>@font-face{font-family:Inter;font-style:italic;font-weight:900;src:url(inter.woff2)}</style><canvas></canvas><script>window.onerror=(m,u,l)=>window.failure=m+" "+l</script><script defer src="film.js"></script>')
await build({bundle:true,loader:{'.mp3':'dataurl'},format:'iife',target:'safari16',outfile:dir+'/film.js',stdin:{resolveDir:resolve('.'),contents:`
 import {World} from './src/world.js'
 import {driveGP} from './tools/f1-driver.mjs'
 import {race,raceStep} from './src/f1/race.js'
 import {circuits} from './src/f1/circuits.js'
 import {onboard} from './src/f1/audio.js'
 const cuts=${JSON.stringify(cuts)},fps=${fps}
 window.cases=cuts.map(([id,,,d])=>[id,Math.round(d*fps)])
 const samples=cuts.reduce((sum,c)=>sum+Math.round(c[3]*48000),0)
 const audio=new OfflineAudioContext(2,samples,48000)
 const level=audio.createGain();level.gain.value=.84;level.connect(audio.destination)
 let now=0,play,world,sample
 const ctx=new Proxy(audio,{get(target,key){
  if(key==='currentTime')return now
  const x=target[key];return typeof x==='function'?x.bind(target):x
 }})
 window.loadScene=async i=>{
  await document.fonts.load('italic 900 40px Inter')
  play??=await onboard(ctx,level)
  const [id,k,start,,cam]=cuts[i],site=circuits[k]
  world??=new World(document.querySelector('canvas'))
  await world.load(site,{quality:1})
  world.renderer.setPixelRatio(1);world.renderer.setSize(1440,810)
  world.camera.aspect=16/9
  const s=race(site),{actions}=driveGP(site,18)
  let next=0,input=[]
  sample=j=>{
   const until=Math.round((start+j/fps)*120)
   while(s.n<until){
    if(actions[next]?.[0]===s.n)input=actions[next++].slice(1)
    raceStep(s,...input)
   }
   play(s);now+=1/fps
   world.draw(s,cam,s.t,0,true,cam===2?-.2:0)
  }
  return ''
 }
 window.getFrames=(start,count,skip)=>{
  const frames=[]
  for(let j=0;j<count;j++){
   sample(start+j*skip)
   frames.push(world.renderer.domElement.toDataURL('image/jpeg',.94).split(',')[1])
  }
  return frames
 }
 window.mix=async()=>{
  const buffer=await audio.startRendering()
  const L=buffer.getChannelData(0),R=buffer.getChannelData(1)
  const interleaved=new Int16Array(L.length*2)
  for(let i=0;i<L.length;i++){
   interleaved[2*i]=Math.max(-1,Math.min(1,L[i]))*32767
   interleaved[2*i+1]=Math.max(-1,Math.min(1,R[i]))*32767
  }
  const pcm=new Uint8Array(interleaved.buffer);let text=''
  for(let i=0;i<pcm.length;i+=16384)text+=String.fromCharCode(...pcm.subarray(i,i+16384))
  return btoa(text)
 }
`}})
const host=(await readFile('mac/motion-test.swift','utf8')).replace('.build/motion',out).replace('print("DONE");exit(0)',`call("return await window.mix()",[:]){v in
 let path=root.deletingLastPathComponent().appendingPathComponent("mix.pcm")
 try! Data(base64Encoded:v as! String)!.write(to:path)
 print("DONE");exit(0)
 };return`)
await writeFile(out+'/film.swift',host)
await writeFile(app+'/Contents/Info.plist',(await readFile('mac/Info.plist','utf8')).replace('extremes.bungee','extremes.test.gpfilm'))
execFileSync('swiftc',['-module-cache-path','.build/cache','-D','GAME_TEST','-D','BACKGROUND_TEST','-target','arm64-apple-macos13.0','mac/main.swift',out+'/film.swift','-o',app+'/Contents/MacOS/Vertigo'])
execFileSync('codesign',['--force','--sign','-',app])
