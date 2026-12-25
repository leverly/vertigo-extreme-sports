import {launchKayak,paddleStep,channel,braceZone} from '../src/kayak/paddle.js'
// A keyboard-only line follower. Neither the renderer nor the game uses it.
export function crossPassage(site,period=20,buttonPeriod=1){
 const s=launchKayak(site),actions=[]
 let a=0,b=0,burst=true
 while(!s.end){
  if(s.n%period===0){
   const error=channel(site,s.d+5)-s.x-s.dx*.63
   a=Math.abs(error)>.66?Math.sign(error):0
   if(s.energy<7)burst=false
   if(s.energy>52||site.length-s.d<24)burst=true
   b=+burst
  }
  const space=s.n%buttonPeriod===0&&braceZone(s)&&!s.braced
  const last=actions.at(-1)
  if(!last||last[1]!==a||last[2]!==b||last[3]!==space)actions.push([s.n,a,b,space])
  paddleStep(s,a,b,space)
 }
 return {s,actions}
}
