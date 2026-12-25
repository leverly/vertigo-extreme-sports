import {race,raceStep} from '../src/f1/race.js'
import {pace,ahead} from '../src/f1/circuits.js'

// Keyboard-only test driver. Observe a few times a second, never write
// car position or speed. Leave space along the outside of the pack.
export function driveGP(site,interval=12){
 const s=race(site),actions=[]
 let a=0,b=1,boost=false
 while(!s.end){
  if(s.n%interval===0){
   const {gap,turn}=ahead(site,s.d+s.v*.15)
   const target=pace(site,s.d+s.v*.11,.985)
   const pass=s.rivals.some(r=>r.d-s.d>-10&&r.d-s.d<46)
   const line=pass?-site.width+.93:gap<25?turn.dir*1.8:0
   const demand=(gap<0?turn.dir*(.45+.065*site.rank)*(s.v/turn.v)**2:0)
   const control=(line-s.offset-s.vx*.22-s.steer*.67)*.69+demand
   a=control>.3?1:control<-.3?-1:0
   b=s.v>target+.25?-1:s.v>target-1.1?0:1
   boost=target>90&&s.v>28&&s.v<99
   const old=actions.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==boost)actions.push([s.n,a,b,boost])
  }
  raceStep(s,a,b,boost)
 }
 return {s,actions}
}
