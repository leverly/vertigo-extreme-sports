// Test driver only. Uses the same approach distances and controls as the runner.
import {current,windowSize,loadSide,rollWindow,toLand,run,runStep} from '../src/parkour/run.js'
export function inputs(s,sprint=true,late=0){
 const o=current(s)
 if(!o||s.move==='miss')return [0,false,false,sprint]
 const left=o.d-s.d
 const take=o.kind==='vault'?3:Math.min(1.7,windowSize(s,o)*.7)
 const jump=s.move==='run'&&(o.hole||o.kind==='vault')&&left<=take-late&&left>-.32
 const slide=o.kind==='slide'&&left<3||!!o.drop&&s.move==='jump'&&toLand(s)<rollWindow(s)-.19
 let steer=o.side
 if(o.kind==='load')steer=loadSide(s,o)
 if(o.kind==='pad'){
   const off=o.target-s.x-s.vx*.065
   steer=Math.abs(off)>.14?Math.sign(off):0
 }
 return [steer,slide,jump,sprint]
}
export function play(site,controls=inputs,observe=()=>{}){
 const s=run(site),actions=[]
 while(!s.end){
   const input=controls(s)
   if(!actions.length||input.some((v,i)=>v!==actions.at(-1)[i+1]))actions.push([s.n,...input])
   runStep(s,...input);observe(s)
 }
 return {s,actions}
}
