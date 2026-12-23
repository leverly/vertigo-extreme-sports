// Render native, deterministic 60 Hz samples. Only the disposable host can
// save captures. The game bundle and its preferences aren't modified.
import {build} from 'esbuild'
import {cp,mkdir,readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
const {anim}=JSON.parse(await readFile('design/assets.json','utf8'))
const base=process.argv.includes('--before')?'./.build/motion/original/src':'./src'
const dir='.build/MotionTest.app/Contents/Resources/Game'
await mkdir(dir,{recursive:true})
await cp('./public',dir,{recursive:true})
await writeFile(dir+'/index.html','<body style="margin:0"><canvas></canvas><script>window.onerror=(m,u,l,c,e)=>window.failure=m+" "+l+" "+e?.stack</script><script src="review.js" defer></script></body>')
await build({define:{'process.argv':'[]'},bundle:true,format:'iife',target:'safari16',outfile:dir+'/review.js',stdin:{resolveDir:resolve('.'),contents:`
import {World} from '${base}/world.js'
import {trails,ride,rideStep} from '${base}/moto/ride.js'
import {routes,fly,flyStep} from '${base}/flight.js'
import {sites,jump,advance} from '${base}/physics.js'
import {zones,drop,descend} from '${base}/skydive/drop.js'
import {streets,run,runStep} from '${base}/parkour/run.js'
import {controls} from './tools/fly-course.mjs'
import {inputs} from './tools/parkour-driver.mjs'
import {driveStage} from './tools/moto-driver.mjs'
const errors=[]
console.error=(...msg)=>errors.push(msg.join(' '))
let world
const cases=${JSON.stringify(anim.cases)}
const actors=['moto','run','wings','free','bungee']
window.cases=cases.map(({id,duration})=>[id,Math.round(duration*${anim.captureHz})])
const stage=trails[0],actions=driveStage(stage).actions
let sample,cam,flags,state
window.loadScene=async i=>{
 const {id:name,actor,start:begin,camera:view,motion}=cases[i]
 const k=actors.indexOf(actor)
 world??=new World(document.querySelector('canvas'))
 const site=[stage,streets[0],routes[0],zones[0],sites[0]][k]
 await world.load(site,{quality:1})
 world.renderer.setPixelRatio(1)
 world.renderer.setSize(${anim.viewport.join(",")})
 world.camera.aspect=${anim.viewport[0]/anim.viewport[1]}
 state=[ride,run,fly,drop,jump][k](site,k===4?.77:0)
 const s=state
 let input=[],idx=0
 cam=view;flags=motion
 sample=j=>{
  const until=Math.round(120*begin)+j*2
  while(s.n<until&&!s.end){
   if(k===0){
    if(actions[idx]?.[0]===s.n)input=actions[idx++].slice(1)
    rideStep(s,...(name==='miss'?[s.t>5?1:0,1,false]:input))
   }
   if(k===1)runStep(s,...inputs(s))
   if(k===2){if(s.n%18===0)input=controls(s);flyStep(s,...input)}
   if(k===3)descend(s,s.t>2.7&&s.t<3.35?.76:0,s.t>4.7?.63:0,s.n===412?2:s.y<=265&&!s.opened?1:0)
   if(k===4)advance(s,Math.sin(s.t*1.3)*.36,s.t>.58&&s.t<1.68)
  }
  world.draw(s,cam,s.t,0,flags,0,1/120)
 }
 sample(0)
 return errors.join(' ').slice(0,1600)
}
window.getFrames=(start,count,skip)=>{
 const frames=[],r=world.renderer
 for(let j=0;j<count;j++){
  sample(start+j*skip)
  frames.push(r.domElement.toDataURL('image/jpeg',.91).split(',')[1])
 }
 const gl=r.getContext()
 if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())errors.push('WebGL error')
 if(errors.length)throw Error(errors.join(' ').slice(0,1800))
 return frames
}
window.measure=async duration=>{
 const times=[],r=world.renderer
 let last=0,begin=0
 const raf=()=>new Promise((resolve,reject)=>{
  const timeout=setTimeout(()=>reject(Error('No display callback in 3 seconds')),3000)
  requestAnimationFrame(t=>{clearTimeout(timeout);resolve(t)})
 })
 for(let i=0;i<45;i++){sample(i);await raf()}
 begin=last=await raf()
 while(last-begin<duration){
  sample(Math.floor((last-begin)*.06))
  const now=await raf()
  if(now>last)times.push(now-last)
  last=now
 }
 times.sort((a,b)=>a-b)
 return JSON.stringify({samples:times.length,viewport:r.getSize({set:(w,h)=>[w,h]}),dpr:r.getPixelRatio(),p50:times[Math.floor(times.length*.5)],p95:times[Math.floor(times.length*.95)],p99:times[Math.floor(times.length*.99)],max:times.at(-1),over33:times.filter(x=>x>33.5).length})
}
`}})
