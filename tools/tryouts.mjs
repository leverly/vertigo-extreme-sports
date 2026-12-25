// Build-time input recordings only. The app uses its own replay and physics,
// never the test drivers. Regenerate after a course or rule change.
import {writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {sites,jump,advance,dt} from '../src/physics.js'
import {routes,fly,flyStep} from '../src/flight.js'
import {zones,drop,descend} from '../src/skydive/drop.js'
import {streets,run,runStep} from '../src/parkour/run.js'
import {trails,ride,rideStep} from '../src/moto/ride.js'
import {slopes,board,snowboardStep} from '../src/snowboard/run.js'
import {circuits} from '../src/f1/circuits.js'
import {race,raceStep} from '../src/f1/race.js'
import {breaks,surf,surfStep} from '../src/surf/swell.js'
import {passages,launchKayak,paddleStep} from '../src/kayak/paddle.js'
import {seas,race as jet,raceStep as jetStep} from '../src/jetski/race.js'
import {wires,walk,walkStep} from '../src/highwire/walk.js'
import {run as glide} from './fly-course.mjs'
import {play} from './parkour-driver.mjs'
import {driveStage} from './moto-driver.mjs'
import {rideSnow} from './snowboard-driver.mjs'
import {driveGP} from './f1-driver.mjs'
import {rideWave} from './surf-driver.mjs'
import {crossPassage} from './kayak-driver.mjs'
import {chase} from './jetski-driver.mjs'
import {crossing} from './highwire-driver.mjs'
import {Review} from '../src/training.js'

function rolls(site){
 const actions=[[0,0,0,0]]
 for(let i=0;i<site.goal;i++){
  const at=252+i*225
  actions.push([at,0,0,i%2?-2:2],[at+1,0,0,0])
 }
 return {actions}
}

export const trials=[
 [0,sites,site=>jump(site,site.target),advance,()=>({actions:[[0,0,true],[132,0,false]]}),8],
 [1,routes,fly,flyStep,glide,14],
 [2,zones,drop,descend,rolls,10],
 [3,streets,run,runStep,play,14],
 [4,trails,ride,rideStep,driveStage,14],
 [5,slopes,board,snowboardStep,rideSnow,16],
 [6,circuits,race,raceStep,driveGP,18],
 [7,breaks,surf,surfStep,rideWave,19],
 [9,seas,jet,jetStep,chase,15],
 [10,passages,launchKayak,paddleStep,s=>crossPassage(s,24,12),19],
 [11,wires,walk,walkStep,crossing,16]
]

export function makeClips(debug=false){
 const clips={}
 for(const [id,list,init,step,driver,duration] of trials)for(const [index,site] of list.entries()){
  const {actions,record}=driver(site),stop=Math.round(duration/dt)
  const keys=(actions||record).filter(([n])=>n<stop)
  const state=init(site),review=new Review(id)
  let i=0,last=[]
  review.read(state)
  while(state.n<stop&&!state.end){
   if(keys[i]?.[0]===state.n)last=keys[i++].slice(1)
   step(state,...last)
   review.read(state)
  }
  if(state.end||!keys.length||i!==keys.length)throw Error('Incomplete demo at '+site.name)
  if(debug)console.log(site.name,state.d?.toFixed(1),review.events.slice(0,4).map(e=>(e.n*dt).toFixed(1)+e.label).join(' '))
  clips[id+'-'+index]={route:site.id,stop,actions:keys}
 }
 return clips
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const clips=makeClips(true)
 await writeFile(new URL('../src/tryouts.json',import.meta.url),JSON.stringify(clips).replaceAll('},"','},\n"')+'\n')
}
