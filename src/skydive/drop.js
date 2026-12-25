// Arcade precision jump. Metres, seconds, +X right, -Z ahead, height above the flat field.
// The same 120 Hz integrator drives play, input replays and neutral-stick landing cues.
import {clamp,dt,lerp,smooth} from '../physics.js'
const {hypot,sin,cos,abs,round,PI}=Math
function zone(id,name,country,rank,height,wind,x,d,radius,band){
 return {sky:true,id,name,country,rank,height,wind,x,d,radius,band,
   level:['','入门','进阶','专家'][rank],goal:rank+1}
}
export const zones=[
 zone('lagoon','碧海环礁','斐济',1,1100,1.8,57,334,65,58),
 zone('glacier','冰川湖谷','新西兰',2,1480,-4.2,-66,379,47,46),
 zone('dunes','赤金沙海','纳米比亚',3,1870,6.8,138,451,34,35)
]
export const optimum=265,limit=390,reserve=160,flareHeight=8,rollTime=1.45
export const inBand=(s)=>abs(s.y-optimum)<=s.site.band
export function drop(site,seed=0){
 return {site,seed,n:0,t:0,x:0,y:site.height,z:0,height:site.height,
   vx:0,vy:0,vz:0,wind:site.wind,load:1,speed:0,peakV:0,
   roll:0,yaw:0,pitch:0,spin:0,trick:0,dir:0,lastDir:0,rolls:0,chain:0,
   opened:0,openAt:0,opening:0,auto:false,unstable:false,initialSink:0,
   brake:0,flare:0,impact:0,dist:hypot(site.x,site.d),landed:false,end:false,reason:''}
}
// Input event: 1 deploy or flare, -2 / 2 single left / right roll. Intentionally edge-triggered.
export function descend(s,side=0,drive=0,event=0){
 if(s.end)return
 const {site,vx,vy,vz}=s,t=s.t=++s.n*dt
 const phase=s.seed*1.754
 s.wind=site.wind*(.81+.24*sin(.64*t+phase)+.19*sin(1.29*t-phase)+.13*cos(s.y*.021))
 s.driftX=(s.driftX??0)+s.wind*dt
 if(!s.opened){
   if((event===1&&s.y<=limit)||s.y<=reserve){
     s.opened=t;s.openAt=s.y;s.initialSink=-s.vy;s.auto=event!==1
     s.unstable=!!s.trick
     s.trick=0
     s.spin-=round(s.spin/(2*PI))*2*PI
   }else if(abs(event)===2&&!s.trick&&t>.65){
     s.trick=t;s.dir=event/2
   }
   if(s.trick){
     const progress=(t-s.trick)/rollTime
     s.spin=-s.dir*2*PI*smooth(0,1,progress)
     if(progress>=1){
       if(s.lastDir!==s.dir)s.chain++
       s.rolls++;s.lastDir=s.dir;s.spin=0;s.trick=0
     }
   }
 }else if(event===1&&!s.brake&&s.y<=flareHeight&&s.opening===1)s.brake=t
 const f=s.opening=s.opened?smooth(0,2.65,t-s.opened):0
 if(s.opened)s.spin*=1-dt*6
 const b=t-s.brake
 s.flare=s.brake?smooth(0,.51,b)*(1-smooth(1.18,2.03,b)):0
 const control=smooth(.21,2,t)*(s.trick?.28:1)*(1-.75*s.flare)
 s.roll+=(side*control-s.roll)*dt*lerp(3.7,2.68,f)
 s.pitch+=(drive*control-s.pitch)*dt*3.16
 s.yaw=s.roll*(.32+.61*f)
 // Quadratic body drag in freefall. Expanding canopy dissipates the approach
 // speed over a finite interval. Banking trades range for lateral travel.
 if(!s.opened){
   const terminal=56+6*s.pitch+3*abs(s.roll)+(s.trick?7:0)
   s.vy-=dt*9.81*(1-(vy/terminal)**2)
 }else{
   const sink=6.8+.44*s.pitch+.61*s.roll*s.roll-4.08*s.flare
   s.vy=f===1?-sink:-lerp(s.initialSink,sink,f)
 }
 const forward=(11+7.9*s.pitch)*(1-.66*s.flare)
 const lateral=lerp(s.roll*11.7,sin(s.yaw)*12.6,f)+s.wind*(.7+.12*f)
 const ahead=lerp(3.65+9*s.pitch,forward*cos(s.yaw),f)
 s.vx+=dt*(lateral-vx)*lerp(1.13,2.32,f)
 s.vz+=dt*(-ahead-vz)*lerp(1.28,2.32,f)
 s.load=hypot(s.vx-vx,s.vy-vy+9.81*dt,s.vz-vz)/(9.81*dt)
 s.speed=hypot(s.vx,s.vy,s.vz)*3.6;s.peakV=Math.max(s.speed,s.peakV)
 // Clip the final step exactly to the field before measuring radial error.
 const h=Math.min(dt,s.y/-s.vy)
 s.x+=h*s.vx;s.z+=h*s.vz;s.y=s.height=Math.max(0,s.y+dt*s.vy)
 s.dist=hypot(site.x-s.x,site.d+s.z)
 if(s.y<=0||s.dist>570){
   s.end=true;s.landed=s.y===0&&s.dist<=site.radius
   s.impact=-s.vy
   s.reason=s.y>0?'飞出跳区':!s.landed?'偏离靶区':s.dist<5?'命中靶心':'定点着陆'
 }
}
export function forecast(s,side=0,drive=0){
 const projected={...s}
 while(!projected.end){
   const trigger=!projected.opened?projected.y<=optimum:!projected.brake&&projected.y<=4.4
   descend(projected,side,drive,trigger?1:0)
 }
 return {dx:s.site.x-projected.x,dz:s.site.d+projected.z,miss:projected.dist}
}
export function dropScore(s){
 const moves=round(200*clamp(s.chain/s.site.goal))
 const timing=s.auto||!s.opened?0:round(200*clamp(1-Math.max(0,abs(s.openAt-optimum)-s.site.band)/80)*(s.unstable?.45:1))
 const landing=s.landed?round(450*clamp(1-.9*Math.max(0,s.dist-2)/s.site.radius)):0
 const brake=s.landed?round(150*clamp((6.31-s.impact)/3.32)):0
 const points=moves+timing+landing+brake
 return {moves,timing,landing,brake,points,grade:!s.landed?'—':points>=900?'S':points>=750?'A':points>=570?'B':points>=400?'C':'D'}
}
