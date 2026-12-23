import {ride,rideStep,bend} from '../src/moto/ride.js'

// Discrete keyboard presses, sampled at 10 Hz. No direct changes to the bike.
export function driveStage(site,top=26,observe=()=>{}){
 const s=ride(site),actions=[]
 let a=0,b=0,c=false
 while(!s.end){
  observe(s)
  if(s.n%12===0){
   const gate=site.gates[s.gate],gap=site.jumps[s.next]-s.d
   const target=gate&&gate[0]-s.d<39?gate[1]*2.26:0
   const e=target-s.offset-.29*s.vx+.077*bend(site,s.d+4)*s.v*s.v
   a=Math.abs(e)<.5?0:Math.sign(e)
   b=s.air?(s.trim<.12?-1:0):s.v<top?1:s.v>top+1?-1:0
   c=gap<8&&gap>0&&!s.boost
   const prev=actions.at(-1)
   if(!prev||prev[1]!==a||prev[2]!==b||prev[3]!==c)actions.push([s.n,a,b,c])
  }
  rideStep(s,a,b,c)
 }
 return {s,actions}
}
