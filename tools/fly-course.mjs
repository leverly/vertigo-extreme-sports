import {routes,fly,flyStep,flightScore,projected} from '../src/flight.js'
// Feedback controller for deterministic QA. Used only by the offline test runner.
export function controls(s){
 const site=s.site,g=site.gates[s.gate],dist=site.length+s.z
 const next=g?g.d+s.z:dist-205
 const h= Math.max(.48,next/-s.vz),path=s.opened
 const target=g?g.x:0
 const x=target-s.x
 const y=(g?g.y:87)-s.y+Math.max(0,next)/3
 const cross=path? -s.x/Math.max(1,s.y/5)-s.wind*.47: x/h-s.wind
 const a=cross-(s.vx-s.wind*(1-s.opening*.53))*.46
 const v=path?dist-projected(s): -y/h-s.command*3
 return [Math.abs(a)<.65?0:Math.sign(a),Math.abs(v)<(path?2:.6)?0:Math.sign(v),s.y<=87]
}
export function run(site,seed,controller=controls){
 const s=fly(site,seed),record=[]
 let input
 while(!s.end){
   if(s.n%18===0){
     input=controller(s);record.push([s.n,...input])
   }
   flyStep(s,...input)
 }
 return {s,score:flightScore(s),record}
}
if(process.argv[1]?.endsWith('/fly-course.mjs'))for(let route of routes){
 for(let seed of [0,1,7,17]){
   const {s,score}=run(route,seed)
   console.log(route.name,seed,s.reason,s.t.toFixed(1),s.hit,s.miss.toFixed(1),s.openRange.toFixed(1),score.points)
 }
}
