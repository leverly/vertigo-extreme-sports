import {windTab} from '../wind-tab.js'
import * as T from 'three'
import {athlete,parachutePack} from '../athlete.js'
import {parachute,holdToggles} from '../pilot.js'
import {harness} from '../air-motion.js'
import {lerp,smooth} from '../physics.js'
import {helicopter} from './helicopter.js'
import {landscape} from './landscape.js'

const {PI,cos,sin}=Math
export function jumper(scene){
 const {root,head,arms,legs,body,ring,link}=athlete(scene)
 ring.visible=link.visible=false
 const tabs=legs.map(({boot,side})=>windTab(boot,[side*.057,.05,.03],.22,.034,side*2))
 const rig=parachute(scene,root,body,arms),back=parachutePack(body)
 return (s,clock,first,motion=true)=>{
   const {t,opening:f,roll,pitch,spin,flare}=s
   const fall=smooth(.06,1.54,t),belly=fall*(1-f),bank=-roll*(.38-.19*f)
   const {swing,lateral,kick,pull,landing,search,brake}=harness(s,motion)
   const skid=1-smooth(0,.25,t),breathe=sin(clock*2.24)*motion
   const tuck=(1-cos(spin))*.5
   const arch=belly*(.16*pitch+.065*motion*sin(2.63*t))
   const initiate=s.trick?smooth(0,.23,t-s.trick)*smooth(.81,.26,t-s.trick)*s.dir:0
   const bankArm=belly*(.34*roll+.68*initiate)
   const step=smooth(0,.22,t)*(1-smooth(.22,1.04,t))
   const crouch=(1-fall)*(.22+.19*sin(PI*fall))
   const lean=belly*(-PI/2+.092-pitch*.28)+.125*f-.02*flare+swing
   const settle=f*smooth(2.4,0,s.y)
   const lift=skid*(.019*motion*sin(clock*2.69)-.85*(1-cos(crouch)))
   root.position.set(s.x,s.y+.957-.69*belly+lift-.061*settle,s.z-.049*(1-fall))
   root.rotation.set(lean,-s.yaw,bank+lateral+skid*.009*motion*sin(clock*1.87),'YZX')
   root.rotateY(spin)
   body.rotation.set(-crouch+.165*belly+.018*breathe*(1-fall)-.085*f-.16*settle-.121*pull-arch,
     -.135*skid+.085*belly*sin(t*2.1)-.18*initiate,.037*skid-.115*roll-.19*lateral)
   head.rotation.set(-.154+.754*belly-.24*tuck-.113*settle+.045*breathe+.64*arch-.085*landing,
     (.235+.21*sin(clock*1.37)*motion)*skid-.31*roll+.092*belly*sin(1.83*t)+search-.23*initiate,-.087*roll)
   head.position.z=.021*belly-.009
   back.scale.z=1-.48*f
   for(const {hip,knee,boot,side} of legs){
     hip.rotation.z=side*(.071+.254*belly-.148*tuck+.024*skid)+.117*bankArm-.41*lateral
     hip.rotation.x=crouch+belly*(-.09+pitch*.13+side*(.081*sin(t*3.34)+.064))+.33*tuck+
        f*(.55+.089*side-.11*flare)-.073*settle+kick+.31*step*side+.19*bankArm*side+landing*(.17*side-.075)
     knee.rotation.x=-2*crouch-belly*(.84+side*.139*cos(t*3.6)-pitch*.22)-.36*tuck-f*(.81-.26*flare)-.185*settle-.7*kick-.31*step*(1-side*.53)-.16*bankArm*side
     boot.rotation.set(crouch-.36*belly+.085*f+.246*settle+.18*kick,-side*(.114+.102*belly),-.166*bankArm)
   }
   for(const limb of arms){
     const {arm,elbow,side}=limb
     const reach=smooth(0,.82,t)
     const span=.193+1.12*reach+.26*fall+belly*(.086*sin(3.31*t+side)+side*.18*roll)
     arm.rotation.set(-.087+.15*side*(1-reach)-.182*belly+.69*arch-.27*bankArm*side+.14*tuck,0,side*(span-.79*tuck-.55*bankArm*side),'ZXY')
     elbow.rotation.set(.42+.12*side*(1-reach)-.586*belly+.48*tuck+.29*bankArm*side,0,
       side*(-.101+.148*reach+.91*belly+.074*sin(2.67*t+side)*belly-.45*tuck),'ZXY')
     holdToggles(limb,f,roll,brake)
   }
   rig(f,s.yaw,bank*.85,brake,first)
   if(!first)for(const tab of tabs)tab(s,motion)
   root.visible=!first
   return head
 }
}

export function skydiveCamera(s,head,camera,cam,clock,motion,orbit){
 const {x,y,z,t,roll,opening:f}=s,amp=+motion
 const exit=smooth(0,motion?2.55:3.42,t),rush=smooth(1.1,5.5,t)*(1-f)
 const az=orbit-s.yaw*.34
 if(cam===1){
   camera.position.copy(head.getWorldPosition(new T.Vector3()))
   camera.rotation.set(-.58-.67*exit+.68*f,orbit-s.yaw,-roll*.21*amp,'YXZ')
   camera.rotateZ(amp*s.spin)
   camera.fov=83+6*rush*amp
 }else{
   const orbiting=cam===2
   const perspective=smooth(.32,1.12,s.dist/Math.max(y,1))
   // Look across the risers before the wing expands. The canopy and the
   // helmet stay separated on screen while the body swings underneath.
   const lift=smooth(0,.42,Math.sqrt(f)),fill=smooth(.05,.91,f)
   const sweep=orbiting?-2.38+.73*sin(.33*t)-.66*s.yaw-.76*fill:
     (-.92+.45*perspective+.077*amp*sin(t*.51))*(1-fill)*(1-.82*lift)
   const angle=az+lerp(orbiting?-2.36:-2.66,sweep,exit)
   const far=orbiting?9.8:4.72
   const dist=lerp(lerp(far,orbiting?4.46:2.83,exit),orbiting?11.85:10.87,.45*lift+.55*fill)
   const pitch=lerp(.214,orbiting?lerp(.56+.17*sin(.44*t),.26,lift):lerp(1.29-.21*perspective,.37+.23*fill,lift),exit)
   const target=y+lerp(1.05,.31,exit)+.96*lift+1.37*fill
   camera.position.set(x+sin(angle)*cos(pitch)*dist,target+sin(pitch)*dist+.028*amp*sin(clock*2.36),z+cos(angle)*cos(pitch)*dist)
   camera.lookAt(x,target+(orbiting?0:.23*exit+.39*fill),z)
   camera.rotateZ(amp*(-roll*.104+.002*sin(clock*28)*(1-exit)))
   camera.fov=orbiting?49:54+amp*10*rush
 }
 camera.updateProjectionMatrix()
}
export async function skydiveScene(scene,site){
 const updateField=await landscape(scene,site)
 const craft=helicopter(scene),pose=jumper(scene)
 return (s,camera,cam,time,motion,orbit)=>{
   const clock=s.t||time
   craft(s,clock,+motion)
   const head=pose(s,clock,cam===1,motion)
   skydiveCamera(s,head,camera,cam,clock,motion,orbit)
   updateField(s,camera,clock)
 }
}
