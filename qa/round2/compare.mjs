import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {earns,Review} from '../../src/training.js'
import {sites,advance,jump,score} from '../../src/physics.js'
import {run as flyCourse} from '../../tools/fly-course.mjs'
import {routes} from '../../src/flight.js'
import {zones,drop,descend,forecast,optimum} from '../../src/skydive/drop.js'
import {play} from '../../tools/parkour-driver.mjs'
import {streets,run,runStep} from '../../src/parkour/run.js'
import {rideSnow} from '../../tools/snowboard-driver.mjs'
import {slopes} from '../../src/snowboard/run.js'
import {rideWave} from '../../tools/surf-driver.mjs'
import {breaks} from '../../src/surf/swell.js'
import {passages,launchKayak,paddleStep} from '../../src/kayak/paddle.js'
import {crossPassage} from '../../tools/kayak-driver.mjs'
import {crossing} from '../../tools/highwire-driver.mjs'
import {wires} from '../../src/highwire/walk.js'
import {seas,race as jet,raceScore as js,raceStep as jstep} from '../../src/jetski/race.js'
import {chase} from '../../tools/jetski-driver.mjs'
import {driveStage} from '../../tools/moto-driver.mjs'
import {driveGP} from '../../tools/f1-driver.mjs'
import {ride,rideStep,rideScore,trails} from '../../src/moto/ride.js'
import {race,raceStep,elapsed} from '../../src/f1/race.js'
import {circuits} from '../../src/f1/circuits.js'
function jumper(site){
 const s=jump(site,site.target)
 while(!s.end)advance(s,0,s.t<1.1)
 return {s}
}
function skydive(site){
 const s=drop(site)
 let a=0,b=0
 while(!s.end){
  let e=s.t>3&&s.chain<site.goal&&!s.trick?(s.lastDir===1?-2:2):0
  if(!s.opened&&s.y<optimum||!s.brake&&s.y<4.4)e=1
  if(s.opening===1&&s.n%72===0){
   const {dx,dz}=forecast(s)
   a=s.y>15&&Math.abs(dx)>3?Math.sign(dx):0
   b=s.y>15&&Math.abs(dz)>3?Math.sign(dz):0
  }
  descend(s,a,b,e)
 }
 return {s}
}
import {fly,flyStep,flightScore} from '../../src/flight.js'
import {dropScore} from '../../src/skydive/drop.js'
import {runScore} from '../../src/parkour/run.js'
import {board,snowboardStep,snowScore} from '../../src/snowboard/run.js'
import {raceScore} from '../../src/f1/race.js'
import {surf,surfStep,surfScore} from '../../src/surf/swell.js'
import {kayakScore} from '../../src/kayak/paddle.js'
import {walk,walkStep,wireScore} from '../../src/highwire/walk.js'
const rows=[]
for(const [id,list,start,update,grade,drive] of [
 [0,sites,site=>jump(site,site.target),advance,score,jumper],
 [1,routes,fly,flyStep,flightScore,flyCourse],
 [2,zones,drop,descend,dropScore,skydive],
 [3,streets,run,runStep,runScore,play],
 [4,trails,ride,rideStep,rideScore,driveStage],
 [5,slopes,board,snowboardStep,snowScore,rideSnow],
 [6,circuits,race,raceStep,raceScore,driveGP],
 [7,breaks,surf,surfStep,surfScore,rideWave],
 [9,seas,jet,jstep,js,chase],
 [10,passages,launchKayak,paddleStep,kayakScore,crossPassage],
 [11,wires,walk,walkStep,wireScore,s=>({s:{...crossing(s,0),site:s}})]
]){
 for(const site of list){
  const s=start(site),r=new Review(id)
  r.read(s)
  while(!s.end){
   update(s,0,+[4,5,6,9,10].includes(id),false,0)
   r.read(s)
  }
  const best=drive(site).s
  if(id===11)best.t=best.time
  const result=grade(s),pro=id===11?best:grade(best)
  const outcome=(x,y)=>[x.won??x.landed??y.points>=400,y.grade,y.points??null,+(y.time??x.t).toFixed(2),earns(id,x,y)]
  rows.push({id,site:site.name,idle:outcome(s,result),pro:outcome(best,pro),errors:s.faults,focus:r.events[r.focus()]?.label})
 }
}
if(process.argv.includes('--check')){
 const before=JSON.parse(readFileSync(new URL('./baseline.json',import.meta.url),'utf8'))
 // Review labels and default moments are expected to change.
 const metrics=list=>list.map(({id,site,idle,pro})=>({id,site,idle,pro}))
 assert.equal(rows.length,33)
 assert.deepEqual(metrics(rows),metrics(before))
 assert.ok(rows.every(row=>row.pro[4]&&!row.idle[4]))
 console.log('33 个场地、66 局与基线一致。基础操作 0 枚章，技术操作 33 枚章。')
}else console.log(JSON.stringify(rows,null,2))
