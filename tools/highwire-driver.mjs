// Sample a simple human-rate controller instead of manipulating the walker.
import {walk,walkStep,wireScore} from '../src/highwire/walk.js'
export function crossing(site,index,seed=0){
 const s=walk(site,seed),actions=[]
 let a=0,b=0
 while(!s.end){
  if(s.n%24===0){
   const drift=s.roll+.39*s.rate+.075*s.pole+.018*s.wind
   a=Math.abs(drift)>.18?-Math.sign(drift):0
   b=s.d<2||Math.abs(s.gust)>.38?0:1
   const old=actions.at(-1)
   if(!old||old[1]!==a||old[2]!==b)actions.push([s.n,a,b])
  }
  walkStep(s,a,b)
 }
 return {site:index,seed,date:Date.now(),actions,...wireScore(s)}
}
