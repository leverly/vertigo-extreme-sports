import {race,raceStep,releaseMin} from '../src/jetski/race.js'

// Ordinary digital controls, held for human-scale intervals.
export function chase(site,style='alternate',period=12){
 const s=race(site),actions=[],events=[]
 let a=0,c=0
 while(!s.end){
  if(s.n%period===0){
   const gate=site.gates[s.gate],wave=site.waves[s.next]
   const aim=wave&&(!gate||wave.d<gate.d)?wave:gate
   const dx=aim?aim.x-s.x-s.vx*.29:0
   a=Math.abs(dx)<.78?0:Math.sign(dx)
   if(s.air&&style!=='late'&&Math.abs(s.spin)*180/Math.PI>releaseMin)c=0
   if(!s.air)c=wave&&wave.d-s.d<22&&style!=='pass'?(style==='alternate'&&s.next%2?-1:1):0
   const last=actions.at(-1)
   if(!last||last[1]!==a||last[3]!==c)actions.push([s.n,a,1,c])
  }
  const was=s.until,air=s.air
  raceStep(s,a,1,c)
  if(s.until!==was||(!air&&s.air))events.push([s.t,s.d,s.air?'起跳':s.note])
 }
 return {s,actions,events}
}
