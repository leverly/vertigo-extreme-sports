import {board,snowboardStep} from '../src/snowboard/run.js'

export function rideSnow(site,turns=1,interval=6){
 const s=board(site),actions=[],events=[]
 let steer=0,spin=0,pop=false
 while(!s.end){
  const gate=site.gates[s.gate],lip=site.lips[s.next]
  if(s.n%interval===0){
   pop=!!lip&&lip.d-s.d<10&&!s.air&&!s.pop
   const target=gate&&(!lip||gate[0]<lip.d)&&!s.air?gate[1]:0
   const error=target-s.offset-s.vx*.16
   steer=Math.abs(error)<.45?0:Math.sign(error)
   spin=s.air&&Math.abs(s.spin)<turns*2*Math.PI-.46&&s.airLeft>.16?(s.next%2?1:-1):0
  }
  const prev=actions.at(-1)
  if(!prev||prev[1]!==steer||prev[3]!==pop||prev[4]!==spin)actions.push([s.n,steer,1,pop,spin])
  const before=s.until
  snowboardStep(s,steer,1,pop,spin)
  if(s.until!==before)events.push([+s.t.toFixed(2),Math.round(s.d),s.note])
 }
 return {s,actions,events}
}
