// Deterministic playable cameras. Use the same recorded controls for all comparisons.
import {times} from './field-times.mjs'
import {build} from 'esbuild'
import {cp,mkdir,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
const before=process.argv.includes('--before'),base=before?'./.build/parity/before/src':'./src'
const dir='.build/Quality.app/Contents/Resources/Game'
await mkdir(dir,{recursive:true})
await cp('./public',dir,{recursive:true,filter:p=>!p.endsWith('/captures')})
await writeFile(dir+'/index.html','<body style="margin:0"><canvas></canvas><i id="kayTarget"></i><script>window.onerror=(m,u,l,c,e)=>window.failure=m+" "+l+" "+e?.stack</script><script src="review.js" defer></script></body>')
await build({define:{'process.argv':'[]'},bundle:true,format:'iife',target:'safari16',outfile:dir+'/review.js',stdin:{resolveDir:resolve('.'),contents:`
import {World} from '${base}/world.js'
import {sites,advance,jump} from './src/physics.js'
import {routes,fly,flyStep} from './src/flight.js'
import {zones,drop,descend} from './src/skydive/drop.js'
import {streets,run,runStep} from './src/parkour/run.js'
import {slopes,board,snowboardStep} from './src/snowboard/run.js'
import {breaks,surf,surfStep} from './src/surf/swell.js'
import {passages,launchKayak,paddleStep} from './src/kayak/paddle.js'
import {wires,walk,walkStep} from './src/highwire/walk.js'
import {seas,race as jet,raceStep as jstep} from './src/jetski/race.js'
import {ride,rideStep,trails} from './src/moto/ride.js'
import {race,raceStep} from './src/f1/race.js'
import {circuits} from './src/f1/circuits.js'
import {run as flyCourse} from './tools/fly-course.mjs'
import {play} from './tools/parkour-driver.mjs'
import {rideSnow} from './tools/snowboard-driver.mjs'
import {rideWave} from './tools/surf-driver.mjs'
import {crossPassage} from './tools/kayak-driver.mjs'
import {crossing} from './tools/highwire-driver.mjs'
import {chase} from './tools/jetski-driver.mjs'
import {driveStage} from './tools/moto-driver.mjs'
import {driveGP} from './tools/f1-driver.mjs'
const times=${JSON.stringify(times)}
const games=[
 [0,sites,site=>jump(site,site.target),advance,()=>({actions:[[0,0,true],[132,0,false]]}),times[0]],
 [1,routes,fly,flyStep,flyCourse,times[1]],
 [2,zones,drop,descend,()=>({actions:[[0,0,0,0],[320,1,0,0],[408,0,0,2],[409,0,0,0]]}),times[2]],
 [3,streets,run,runStep,play,times[3]],
 [4,trails,ride,rideStep,driveStage,times[4]],
 [5,slopes,board,snowboardStep,rideSnow,times[5]],
 [6,circuits,race,raceStep,driveGP,times[6]],
 [7,breaks,surf,surfStep,rideWave,times[7]],
 [9,seas,jet,jstep,chase,times[9]],
 [10,passages,launchKayak,paddleStep,crossPassage,times[10]],
 [11,wires,walk,walkStep,site=>crossing(site,0),times[11]]
]
const cases=games.flatMap(([id,list,init,step,drive,time])=>list.map((site,j)=>({id:id+'-'+j,site,init,step,drive,time})))
window.cases=cases.map(({id})=>[id,1])
const errors=[]
console.error=(...msg)=>errors.push(msg.join(' '))
let world,sample
window.loadScene=async i=>{
 const {id,site,init,step,drive,time}=cases[i]
 world??=new World(document.querySelector('canvas'))
 await world.load(site,{quality:1})
 world.renderer.setPixelRatio(1)
 world.renderer.setSize(1440,900)
 world.camera.aspect=1.6
 const s=init(site,0),run=drive(site),keys=run.actions||run.record
 let input=[],idx=0
 sample=(j=0)=>{
  while(s.n<Math.round(120*time)+j*2&&!s.end){
   if(keys[idx]?.[0]===s.n)input=keys[idx++].slice(1)
   step(s,...input)
   world.trace?.buffer.write(s)
  }
  world.draw(s,0,s.t,0,true,0,1/120)
 }
 sample()
 return errors.join(' ').slice(0,1600)
}
window.getFrames=()=>{
 sample()
 const gl=world.renderer.getContext()
 if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())errors.push('WebGL error')
 if(errors.length)throw Error(errors.join(' ').slice(0,1800))
 return [gl.canvas.toDataURL('image/jpeg',.96).split(',')[1]]
}
window.measure=()=>{
 const gl=world.renderer.getContext(),px=new Uint8Array(4),ms=[]
 for(let j=0;j<80;j++){
   const start=performance.now()
   sample(j)
   gl.readPixels(720,450,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)
   if(j>=20)ms.push(performance.now()-start)
 }
 if(errors.length||gl.getError()!==gl.NO_ERROR)throw Error(errors.join(' ')||'GL error')
 ms.sort((a,b)=>a-b)
 return JSON.stringify({samples:ms.length,p50:ms[29],p95:ms[56],max:ms[59]})
}
`}})
