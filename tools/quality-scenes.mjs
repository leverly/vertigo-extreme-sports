import {trails,ride,rideStep} from '../src/moto/ride.js'
import {routes,fly,flyStep} from '../src/flight.js'
import {sites,jump,advance} from '../src/physics.js'
import {zones,drop,descend} from '../src/skydive/drop.js'
import {streets,run,runStep} from '../src/parkour/run.js'
import {slopes,board,snowboardStep} from '../src/snowboard/run.js'
import {circuits} from '../src/f1/circuits.js'
import {race,raceStep} from '../src/f1/race.js'
import {seas,race as jet,raceStep as jetStep} from '../src/jetski/race.js'
import {passages,launchKayak,paddleStep} from '../src/kayak/paddle.js'
import {breaks,surf,surfStep} from '../src/surf/swell.js'
import {wires,walk,walkStep} from '../src/highwire/walk.js'
import {controls} from './fly-course.mjs'
import {play} from './parkour-driver.mjs'
import {driveStage} from './moto-driver.mjs'
import {driveGP} from './f1-driver.mjs'
import {crossPassage} from './kayak-driver.mjs'
import {chase} from './jetski-driver.mjs'
import {crossing} from './highwire-driver.mjs'
import {rideWave} from './surf-driver.mjs'
import {rideSnow} from './snowboard-driver.mjs'

const groups=[
 ['media','高空蹦极',sites,site=>jump(site,.77),advance,null,[1.95,1.8,2.15]],
 ['media','翼装飞行',routes,fly,flyStep,null,[5.8,6.1,7.8]],
 ['media','直升机跳伞',zones,drop,descend,null,[4,4,4]],
 ['highwire','高空走钢丝',wires,walk,walkStep,crossing,[8.3,10,12.8]],
 ['parkour','城市跑酷',streets,run,runStep,play,[5,6.2,7.6]],
 ['moto','越野摩托车',trails,ride,rideStep,driveStage,[6.5,7,8.2]],
 ['snowboard','单板滑雪',slopes,board,snowboardStep,rideSnow,[7.5,6.4,7]],
 ['f1','F1 赛车',circuits,race,raceStep,driveGP,[5.8,15.4,13.6]],
 ['surf','巨浪冲浪',breaks,surf,surfStep,rideWave,[6.3,8.9,6.8]],
 ['kayak','海洋皮划艇',passages,launchKayak,paddleStep,crossPassage,[10,8.1,11.4]],
 ['jetski','花式摩托艇',seas,jet,jetStep,chase,[6.3,7.4,9.2]]
]
export const scenes=groups.flatMap(([folder,sport,list,create,step,drive,times],k)=>list.map((site,index)=>{
 const id=folder+'-'+site.id
 const key=k===0&&!index?'hero':folder==='parkour'?['rooftop','yard','spire'][index]:site.id
 const path=folder+'/'+key+'.png',at=times[index],cam=0
 function start(){
  const actions=drive?.(site).actions??[],s=create(site)
  let i=0,input=[]
  function sample(t){
   const until=Math.round(t*120)
   while(s.n<until&&!s.end){
    if(k===0)input=[Math.sin(s.t*1.3)*.36,s.t>.58&&s.t<1.68]
    else if(k===1){if(s.n%18===0)input=controls(s)}
    else if(k===2)input=[s.t>2.7&&s.t<3.35?1:0,s.t>4.7?1:0,s.n===412?2:s.y<=265&&!s.opened?1:0]
    else if(actions[i]?.[0]===s.n)input=actions[i++].slice(1)
    step(s,...input)
   }
   if(s.end||s.n!==until)throw Error(id+' failed at '+s.t+' expected '+t)
   return s
  }
  return sample
 }
 return {id,path,sport,site,at,cam,start}
}))
