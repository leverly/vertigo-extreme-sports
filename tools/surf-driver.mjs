import {surf,surfStep,surfScore,target} from '../src/surf/swell.js'

// Discrete key changes only. Drive from the same next marker used by the HUD.
export function rideWave(site,seed=0,period=14){
 const s=surf(site,seed),actions=[]
 while(!s.end){
  const g=target(s)
  const err=(g?.lane??.45)-s.lane-s.turn*.32-s.steer*.065
  const axis=s.t<1.5||Math.abs(err)<.045?0:Math.sign(err)
  const duck=!!g?.low&&g.gap<s.v*.62
  if(actions.at(-1)?.[1]!==axis||actions.at(-1)?.[2]!==duck)actions.push([s.n,axis,duck])
  for(let i=0;i<period;i++)surfStep(s,axis,duck)
 }
 return {s,actions,...surfScore(s)}
}
