// Metres along the passage (d = -world.z), cross-track metres (x), seconds.
// One stroke advances the phase by one, a left + right pair by two.
import {dt,clamp,lerp,smooth} from '../physics.js'

const routes=[
 {id:'swell',name:'长风岬',country:'爱尔兰',level:'入门',theme:'外海逐浪',length:640,wind:14,wave:3.6,
  width:6.4,goal:111,limit:141,current:1.2,
  line:[[52,1],[126,-11],[197,5],[280,15],[350,-3],[443,-14],[523,6],[591,10],[640,0]],
  fronts:[80,163,231,307,385,414,482,554,612]},
 {id:'reef',name:'玄岩水道',country:'夏威夷',level:'进阶',theme:'暗礁激流',length:780,wind:9,wave:2.1,
  width:4.8,goal:98,limit:139,current:2.3,
  line:[[38,1],[85,14],[132,-3],[186,-17],[236,-3],[287,16],[329,6],[381,-13],[426,0],[475,16],
   [526,1],[577,-16],[622,-4],[670,13],[725,-7],[780,0]],
  fronts:[60,157,216,306,353,403,501,550,601,697,750]},
 {id:'ice',name:'蓝冰峡湾',country:'格陵兰',level:'专家',theme:'冰山远征',length:1800,wind:12,wave:2.4,
  width:4.4,goal:341,limit:420,current:.85,
  line:[[55,2],[128,-12],[195,7],[252,19],[301,4],[373,-18],[446,2],[515,-14],[591,5],[648,19],
   [718,-4],[770,-15],[835,8],[905,17],[971,-4],[1036,-19],[1110,0],[1184,19],[1270,-7],
   [1340,-19],[1402,4],[1465,-12],[1528,9],[1588,18],[1651,-3],[1719,-18],[1800,0]],
  fronts:[86,227,336,411,485,549,618,681,747,805,872,937,1004,1070,1140,1220,1301,1374,1431,1499,1557,1618,1687,1758]}
]
export function channel(site,d){
 let x=0,start=0
 for(const [end,to] of site.line){
  if(d<=end)return lerp(x,to,smooth(start,end,d))
  start=end;x=to
 }
 return x
}
function layout(route,i){
 const site={...route,rank:i+1,kayak:true,rocks:[]}
 const add=(d,x,r,h)=>site.rocks.push({d,x,r,h})
 let start=0
 site.line.forEach(([d,x],k)=>{
  if(i){
   const r=i===2?4.5+2*Math.sin(k*2):2.8+Math.sin(k*3.9)
   // The larger obstacle guards the inside of a turn, on the previous bearing.
   const side=Math.sign(channel(site,start)-x)||1
   add(d,x+side*(r+site.width+1.4),r,r*(i===2?2.6:1.13))
   const mid=start+(d-start)*.5
   add(mid,channel(site,mid)-side*(site.width+4.2),2.2,i===2?3.4:1.15)
   if(i===2)add(d+9,x-side*(site.width+10),5.2,7.9)
  }else if(k%2===1)add(d,x-Math.sign(x)*14,4,3)
  start=d
 })
 site.rocks.sort((a,b)=>a.d-b.d)
 return site
}
export const passages=routes.map(layout)
export function nextFront(s){
 return s.site.fronts[s.front]??Infinity
}
export const windowFor=site=>[9,7.5,6.5][site.rank-1]
export function braceZone(s){return nextFront(s)-s.d<=windowFor(s.site)}
// Long swell, diagonal chop and crossing sea. Identical phase on GPU and CPU.
export function water(site,x,d,t,front=Infinity){
 const a=site.wave/3.6
 const h=.82*Math.sin(.105*x+.209*d+1.32*t)+.38*Math.sin(-.28*x+.32*d-1.87*t)
   +.207*Math.sin(.52*x+.48*d+2.2*t)+.085*Math.sin(-.93*x+1.18*d+3.71*t)
 const offset=d-front+.36*Math.sin(x*.68+t*1.55)+.21*Math.sin(x*1.89-t*2.1)
 return a*h+1.06*Math.exp(-.126*offset**2)
}
export function nearestFront(site,d){
 const k=site.fronts.findIndex(v=>v>=d)
 if(k<0)return site.fronts.at(-1)
 if(!k)return site.fronts[0]
 return d-site.fronts[k-1]<site.fronts[k]-d?site.fronts[k-1]:site.fronts[k]
}
export function launchKayak(site){
 return {site,t:0,n:0,d:0,x:0,dx:0,yaw:0,v:0,speed:0,peak:0,steer:0,wind:0,flow:0,
   energy:100,spent:false,drive:0,stroke:0,brace:0,braced:false,surge:0,front:0,saved:0,
   roll:0,heel:0,gate:0,passed:0,hits:0,miss:0,reset:0,rescueX:0,impact:0,note:'',until:0,end:false,won:false}
}
function note(s,msg,time=1.25){s.note=msg;s.until=s.t+time}
function recover(s,msg){
 s.reset=2.6;s.rescueX=s.x;s.v=s.dx=s.surge=s.speed=0;s.impact=1
 s.heel=Math.sign(s.x-channel(s.site,s.d))*.7
 note(s,msg+'　·　回到航道',2.5)
}
function drive(s,a,b,brace){
 const {site,d,x,t}=s
 if(brace&&!s.braced&&(s.brace<=0||braceZone(s))){
  s.brace=.55
  if(braceZone(s)){
   s.braced=true
   note(s,'压桨稳艇',.65)
  }else note(s,'压桨过早　·　等白浪靠近',.86)
 }
 // The first reef splits the water. The sheltered lane trades current for stamina.
 const inFork=site.rank===1&&!site.classic&&d>=108&&d<150
 const lee=inFork?smooth(3,1,Math.abs(x+7.5)):0
 const fast=inFork?smooth(3,1,Math.abs(x+14.5)):0
 if(inFork&&!s.forkAt){s.forkAt=t;s.forkEnergy=s.energy}
 s.lee=lee;s.fastWater=fast
 if(s.spent&&s.energy>=26)s.spent=false
 const sprint=b>0&&!s.spent&&s.brace<=0,brake=b<0
 s.energy=clamp(s.energy+dt*((sprint?-7.5:brake?10:5.6)+lee*4.5-fast*1.1),0,100)
 if(s.energy===0)s.spent=true
 s.drive=brake?-1:sprint?1:0
 const cross=site.rank===2?1.35:1
 s.wind=site.wind*(1-.73*lee)*(.78*Math.sin(.49*t+.022*d)+.31*Math.cos(.17*t)+.15)
 s.driftX=(s.driftX??0)+s.wind*dt
 s.flow=site.current-.36*lee+.95*fast+(site.rank===2?1.55*smooth(9,1,Math.abs(x-channel(site,d))):0)
 s.steer=lerp(s.steer,a,dt*5)
 const freq=brake?.62:sprint?2.05:1.34
 if(!s.brace)s.stroke+=dt*freq
 const power=Math.sin(s.stroke*Math.PI)**2
 const thrust=(sprint?5.55:3.75)*(.47+1.06*power)
 const slope=site.wave*(.043*Math.cos(.209*d+.105*x+1.32*t)+.024*Math.cos(-.28*x+.32*d-1.87*t))
 const target=brake?.12:s.brace>0?2.65:s.spent?2.7:thrust
 s.v=clamp(s.v+dt*((target-s.v)*(brake?2.9:1.75)-slope*4.3-Math.abs(s.steer)*.29),0,7.2)
 s.yaw=lerp(s.yaw,s.steer*(brake?.97:.72)+.024*Math.sin(s.stroke*Math.PI),dt*4.5)
 const lateral=(s.v+2.6)*Math.sin(s.yaw)+s.wind*.079+cross*.55*Math.sin(d*.091-1.07*t)
 s.dx=lerp(s.dx,lateral,dt*(brake?7:4.8))
 s.x+=dt*s.dx
 const forward=s.v*Math.cos(s.yaw)+s.flow*(brake?.45:1)+2.23*Math.min(1,s.surge)
 s.d=Math.min(site.length,d+dt*forward)
 if(inFork&&s.d>=150&&!s.split){
  s.split={time:t-s.forkAt+dt,energy:s.energy-s.forkEnergy}
  s.splitAt=t
 }
 s.speed=3.6*Math.hypot(forward,s.dx)
 s.peak=Math.max(s.peak,s.speed)
 if(s.d>=nextFront(s)){
  if(s.braced){
   s.surge=2.4;s.saved++;s.energy=Math.min(100,s.energy+7)
   note(s,'稳稳过浪　·　顺浪加速')
  }else{
   const side=Math.sign(s.wind)||1
   s.v*=.36;s.heel=side*.76;s.dx+=side*5.8;s.impact=.8
   note(s,'横浪打偏　·　修正方向')
  }
  s.front++;s.braced=false
 }
 for(const rock of site.rocks){
  const gap=rock.d-s.d
  if(gap>10)break
  if(gap< -10)continue
  // Sweep the narrow hull from the cockpit to the bow.
  const u=clamp((rock.x-s.x)*Math.sin(s.yaw)+gap*Math.cos(s.yaw),-1.55,1.95)
  if(Math.hypot(rock.x-s.x-u*Math.sin(s.yaw),gap-u*Math.cos(s.yaw))<rock.r+.33){
   s.hits++;recover(s,site.rank===3?'撞上浮冰':'触礁');return
  }
 }
 if(Math.abs(s.x-channel(site,s.d))>21){s.hits++;recover(s,'偏离航线');return}
 const [end,at]=site.line[s.gate]
 if(s.d>=end){
  s.gate++
  if(Math.abs(s.x-at)<=site.width){
   s.passed++
   note(s,'通过浮标　'+s.passed+' / '+site.line.length,.95)
  }else{
   s.miss++;recover(s,'漏过浮标')
  }
 }
}
export function paddleStep(s,a=0,b=0,brace=false){
 if(s.end)return
 s.n++;s.t=s.n*dt
 for(const key of ['impact','brace','surge'])s[key]=Math.max(0,s[key]-dt)
 s.heel*=Math.exp(-dt*2.3)
 if(s.reset>0){
  s.reset=Math.max(0,s.reset-dt)
  s.x=lerp(s.rescueX,channel(s.site,s.d),smooth(2.4,.35,s.reset))
  s.yaw*=1-4*dt;s.steer*=1-4*dt;s.drive=0
 }else drive(s,a,b,brace)
 s.roll=lerp(s.roll,s.heel+.17*s.steer+.059*Math.sin(s.stroke*Math.PI),dt*9)
 s.won=s.gate===s.site.line.length&&!s.reset
 s.end=s.won||s.t>=s.site.limit
}
export function kayakScore(s){
 const clean=s.hits+s.miss===0,perfect=s.saved>=Math.ceil(s.site.fronts.length*.8)
 const grade=!s.won?'D':clean&&perfect&&s.t<=s.site.goal?'S':clean&&s.t<=s.site.goal*1.13?'A':s.t<=s.site.goal*1.26?'B':'C'
 return {rules:2,time:s.t,grade,won:s.won,passed:s.passed,saved:s.saved}
}
