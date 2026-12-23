// Presentation-only state, advanced on the physics clock so seeking a replay
// needs no previous draw, pose cache or wall-clock timer.
import {clamp,dt,lerp,smooth} from '../physics.js'

export const tyreRadius=.3535, wheelbase=1.444
export const bikeMotion={
 spin:0,frontSpin:0,rearRate:0,frontRate:0,
 forkTravel:0,shockTravel:0,forkRate:0,shockRate:0,
 effort:0,weight:0,stand:0,standRate:0,shift:0,brace:0,bodyTrim:0,susp:0
}
export const motionKeys=Object.keys(bikeMotion)

// Damped spring with travel stops, evaluated at 120 Hz. Independent ends
// see the same rut one wheelbase apart.
function spring(s,key,rate,target,hz,damping,min,max){
 const k=2*Math.PI*hz
 s[rate]+=dt*(k*k*(target-s[key])-2*damping*k*s[rate])
 s[key]=clamp(s[key]+dt*s[rate],min,max)
 if(s[key]===min||s[key]===max)s[rate]=0
}
function rut(d){
 return .54*Math.sin(d*.69+.29*Math.sin(d*1.7))+.34*Math.sin(d*1.36)+.27*Math.sin(d*2.78+.84)
}
export function advanceBike(s,distance,oldV,wasFlying,soft,grade){
 const {d,v,air,impact,drive,roll,steer}=s
 if(s.reset||(!distance&&!air)){
  s.frontRate=s.rearRate=0
 }else if(wasFlying&&air){
  // The undriven front coasts. The rear can spin up or slow under braking.
  s.frontRate*=1-.043*dt
  s.rearRate=clamp(s.rearRate+dt*(drive>0?13:drive<0?-22:-3),0,115)
 }else{
  s.frontRate=distance/(dt*tyreRadius)
  const slip=soft&&drive>0?.065*smooth(0,6,v):0
  s.rearRate=s.frontRate*(1+slip)
 }
 s.spin+=s.rearRate*dt
 s.frontSpin+=s.frontRate*dt

 const moving=smooth(0,6,v),ramp=s.site.jumps[s.next]-d
 const approach=air||!Number.isFinite(ramp)?0:smooth(22,5,ramp)*moving
 const accel=clamp((v-oldV)/dt/9,-1,1)
 s.effort=lerp(s.effort,s.reset?0:drive,dt*11)
 s.weight=lerp(s.weight,s.reset?0:accel,dt*8)
 const braking=Math.max(0,-s.weight),preload=s.boost&&!air?.068:0
 const bumps=moving*(soft?.065:.032)
 const dive=.055*braking-.032*Math.max(0,s.weight)
 const hit=smooth(0,1,impact)
 const fork=air?-.047:preload+dive+bumps*rut(d+.72)+hit*.162
 const rear=air?-.032:preload-dive*.69+bumps*rut(d-.72)+hit*.139
 spring(s,'forkTravel','forkRate',fork,5.3,.56,-.055,.159)
 spring(s,'shockTravel','shockRate',rear,4.7,.59,-.045,.147)
 s.susp=(s.forkTravel+s.shockTravel)*.5

 // Stand on the pegs over rough ground and ramps, sit into corners.
 // Arms absorb the fork impulse first, then the rider's hips recover.
 const pace=smooth(1,23,v)
 const stand=air?.94:clamp(.49*pace+.54*soft*moving+.48*approach+.25*braking+
   .26*smooth(.04,.23,Math.abs(grade))-.43*Math.abs(roll)+.18*rut(d-1.4)*moving)
 spring(s,'stand','standRate',stand,2.45,.78,0,1)
 s.shift=lerp(s.shift,clamp(.8*steer+1.12*roll,-1,1)*moving,dt*6.7)
 s.brace=lerp(s.brace,clamp(hit*1.7+preload*10+(s.reset?.5:0)),dt*19)
 // The tyres have already touched down when the torso finishes pitching.
 s.bodyTrim=lerp(s.bodyTrim,air?s.trim:0,dt*12)
}

// Local-space target landmarks. Keep the wrists reachable even in the
// most extended braking pose and allow the knees to flex independently.
export function riderPose(s,clock,motion=true){
 const t=s.t||clock,move=smooth(.5,8,s.v),idle=1-move
 const {stand,weight,brace,shift,roll,effort}=s
 const breathe=Math.sin(2.53*t)*idle
 const natural=motion?1:.33
 const braking=Math.max(0,-weight)
 const aerial=smooth(0,.28,s.air)
 const rise=smooth(.02,.32,s.air)*(1-smooth(.32,.85,s.air))
 const slope=clamp(s.pitch,-.35,.35)
 const trim=s.bodyTrim
 const heave=natural*move*(.014*rut(s.d-.85)+.009*Math.sin(.43*s.d))*(1-aerial)
 const crouch=clamp(.25*braking+.87*brace+.21*rise,0,1)
 const forward=.66+.19*stand+.175*weight+.11*effort+.15*crouch-.31*trim-.23*slope
 const lean=clamp(forward,.39,1.19)+natural*(.035*breathe+.044*Math.sin(t*4.1)*move)
 const pelvisY=clamp(1.012+.158*stand-.10*crouch+heave+.014*breathe*natural,1.003,1.188)
 const pelvisZ=.086+.088*braking-.102*weight-.055*shift*shift+.056*rise+.108*trim+.058*slope
 return {
  x:.084*shift-.061*roll+.016*idle*natural*Math.sin(t*1.7),y:pelvisY,z:pelvisZ,
  lean,twist:-.22*shift+.047*natural*Math.sin(t*2.3)*idle,
  counter:.76*roll-.11*shift,
  look:-.34*shift-.14*s.steer+natural*.22*Math.sin(t*1.21)*idle,
  nod:lean-.115-.61*slope-.15*brace+.026*breathe*natural,
  elbow:.18+.36*stand+.62*crouch+.19*braking,
  knees:.17+.26*brace+.19*rise,
  wrist:.36*effort-.15*brace
 }
}
