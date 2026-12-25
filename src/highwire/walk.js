import {clamp,lerp,smooth,dt} from '../physics.js'

export const wires=[
 {id:'towers',country:'美国',name:'曼哈顿双塔',rank:1,level:'入门',height:286,length:36,wind:4.2,goal:40,limit:78,
  gusts:[[10,1],[25,-1]],theme:'楼间横风'},
 {id:'cascade',country:'赞比亚',name:'雷鸣瀑布',rank:2,level:'进阶',height:108,length:54,wind:7.6,goal:59,limit:106,
  gusts:[[8,-1],[21,1],[32,1],[46,-1]],theme:'水雾阵风'},
 {id:'rift',country:'美国',name:'赤壁深渊',rank:3,level:'专家',height:318,length:72,wind:10.8,goal:79,limit:128,
  gusts:[[7,1],[16,-1],[26,1],[32,-1],[46,-1],[54,1],[65,-1]],theme:'交替强风'}
].map(site=>({...site,wire:true}))

export const stride=.36
// Show the balance aid as the predicted centre reaches the red zone.
// This does not affect the alarm timer or the physical loss condition.
export const wireWarning=s=>Math.abs(s.roll)>.92||s.alarm>.1||Math.abs(s.roll+.45*s.rate)>.87
export function walk(site,seed=0){
 return {site,seed,n:0,t:0,d:0,x:0,y:0,z:0,steps:0,speed:0,height:site.height,roll:0,rate:0,pole:0,
  wind:0,brace:0,fast:0,gust:0,next:0,steady:0,accuracy:0,peak:0,alarm:0,won:false,end:false,reason:''}
}

// Standing wave has nodes at both anchors. Shoes and cable use the same curve.
export function cableAt(s,d){
 const u=clamp(d/s.site.length),wave=Math.sin(Math.PI*u)
 const pulse=Math.cos(2*Math.PI*s.steps)*Math.min(1,s.speed)
 return {
  x:wave*(s.wind*.003+.018*s.roll+.009*Math.sin(5*s.t+u*6)*s.speed),
  y:-4*u*(1-u)*s.site.length*.011-wave*(.015*pulse+.032*s.brace)
 }
}

function breeze(s){
 const {site,t,d,seed}=s
 const p=seed*2.4,k=.46+site.rank*.16
 const base=.39*Math.sin(t*k+p+.5)+.19*Math.sin(1.91*t-p)+.1*Math.cos(3.4*t+p)
 const span=site.rank===1?3.1:2.45
 const zone=site.gusts[s.next]
 s.gust=zone?zone[1]*smooth(span,.53,Math.abs(zone[0]-d)):0
 if(zone&&d>=zone[0]+span)s.next++
 const strength=smooth(0,site.rank===1?3.9:1.6,t)
 return site.wind*strength*lerp(base,Math.sign(s.gust),Math.abs(s.gust))
}

// One input sample per physics tick. A held direction tilts the pole gradually.
// The pole can still carry the body past centre after the key is released.
export function walkStep(s,steer=0,pace=0){
 if(s.end)return
 const {site}=s,rank=site.rank
 s.t=++s.n*dt
 // Different Math.sin implementations may differ by a last bit. An unstable
 // balance model amplifies this over a minute of replay on another engine.
 s.wind=Math.round(breeze(s)*1e7)/1e7
 s.driftX=(s.driftX??0)+s.wind*dt
 s.brace=lerp(s.brace,+(pace<0),dt*6)
 s.fast=lerp(s.fast,+(pace>0),dt*5)
 s.pole=lerp(s.pole,steer,dt*8.6)
 const beat=Math.round(Math.sin(Math.PI*s.steps)*1e7)/1e7
 const assist=rank===1?1-smooth(2,7,s.t):0
 const gravity=(.92+rank*.24+1.17*s.fast-assist*1.55)*s.roll
 const windTorque=s.wind*(.235+.077*s.fast)*(1-.5*assist)
 const torque=gravity+windTorque+(s.speed*.48+s.fast*.32)*beat+4.9*s.pole
 const damping=2.16+.12*(3-rank)+2.5*s.brace
 s.rate+=(torque-(3.9*s.roll+.67*windTorque)*s.brace-damping*s.rate)*dt
 s.roll+=s.rate*dt
 const tilt=Math.abs(s.roll)
 s.peak=Math.max(s.peak,tilt)
 s.alarm=clamp(s.alarm+dt*(tilt>.92?1.85:-2.2))
 // Finish the swinging foot's arc when stopping. Do not freeze it in mid-air.
 const travel=.72+.36*s.fast
 const target=pace<0&&Number.isInteger(s.steps)?0:travel
 s.speed=lerp(s.speed,target,dt*8)
 let next=s.steps+s.speed*dt/stride
 if(pace<0&&Math.floor(next)>Math.floor(s.steps)){next=Math.floor(next);s.speed=0}
 if(!target){next=s.steps;s.speed=0}
 s.steps=Math.min(site.length/stride,next)
 const distance=Math.min(site.length,s.steps*stride)
 s.accuracy+=(distance-s.d)*(1-smooth(.065,.89,tilt))
 if(tilt<=.27)s.steady+=distance-s.d
 s.d=distance;s.z=-distance
 const point=cableAt(s,distance)
 s.x=point.x;s.y=point.y;s.height=site.height+s.y
 if(tilt>=1.24||s.alarm>=1)s.reason='失去平衡'
 else if(distance>=site.length){s.won=true;s.reason='抵达对岸'}
 else if(s.t>=site.limit)s.reason='挑战超时'
 s.end=!!s.reason
}

export function wireScore(s){
 const {site,d,t,won,reason}=s
 const crossing=Math.round(200*d/site.length),balance=Math.round(550*s.accuracy/site.length)
 const pace=won?Math.round(250*smooth(site.limit,site.goal,t)):0
 const points=crossing+balance+pace
 const grade=!won?'—':points>=960&&t<=site.goal?'S':points>=875?'A':points>=750?'B':'C'
 return {points,grade,won,reason,crossing,balance,pace,time:t}
}
