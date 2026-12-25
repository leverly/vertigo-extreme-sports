import {dt,clamp,lerp} from '../physics.js'
import {ahead,pace,racingLine,decel,position} from './circuits.js'
export const gridTime=2.5
export const elapsed=s=>Math.max(0,s.t-gridTime)
const gears=[28,39,50,61,71,80,89,102]
export function race(site){
 return {site,n:0,t:0,d:0,offset:-2.4,v:0,speed:0,steer:0,vx:0,roll:0,spin:0,
  drive:0,gear:1,rpm:4200,cut:0,load:0,slip:0,draft:0,ers:100,boost:false,boostLens:0,lock:false,
  faults:0,impact:0,side:0,peak:0,rank:6,first:0,peakG:0,until:0,note:'',won:false,end:false,
  rivals:Array.from({length:5},(_,i)=>({d:(5-i)*8.5,v:0,offset:i%2?-2.4:2.4,brake:false}))}
}
function note(s,msg,seconds=1.2){s.note=msg;s.until=s.t+seconds}
function impact(s,side,rail){
 if(s.impact>.05)return
 s.faults++
 s.impact=1;s.side=side
 s.v*=rail?.54:.76;s.vx=-side*(rail?8:5)
 const excess=s.entrySpeed-s.targetSpeed
 const hint=rail&&s.t-s.entryAt<4?'T'+s.corner+' 入弯 '+s.entrySpeed+' km/h · '+(excess>0?'超出 '+excess+' km/h':'提前转向，收紧线路'):''
 note(s,hint||(rail?'擦撞护栏　·　回到赛道':'赛车接触　·　损失车速'),1.8)
}
// All drivers use the same track and timing. Lane choice reacts to nearby
// cars, while braking distance and exit pace vary by driver.
function traffic(s){
 const {site}=s
 let draft=0,rank=1
 for(let i=0;i<5;i++){
  const r=s.rivals[i],gap=r.d-s.d
  const paceFactor=.85+.049*(site.rank-1)-i*.035
  const target=pace(site,r.d,paceFactor)
  let max=Math.min(80+site.rank*4-i*2.05,target)
  const base=i%2?-1:1
  let lane=base*2.3+1.32*Math.sin(r.d*.012+i)+racingLine(site,r.d)*.34
  if(Math.abs(gap)<16){
   if(gap<0&&Math.abs(r.offset-s.offset)<2.25){
    lane=s.offset>0?-3.3:3.3
    if(gap>-7)max=Math.min(max,s.v)
   }else if(Math.abs(gap)<5&&Math.abs(lane-s.offset)<2.3)
    lane=s.offset+Math.sign(r.offset-s.offset||base)*2.35
  }
  for(let j=0;j<i;j++){
   const front=s.rivals[j],delta=front.d-r.d
   if(delta>0&&delta<8&&Math.abs(front.offset-r.offset)<2.3){
    max=Math.min(max,front.v)
    lane=front.offset>0?-3:3
   }
  }
  r.offset+=clamp(lane-r.offset,-2.5*dt,2.5*dt)
  r.brake=r.v>max+1
  // Softer starts on the wet circuit. Once clear of the grid, use race pace.
  const pull=site.classic||r.d>385?15.4-.092*r.v-i*.26:(site.rank===3?15.5:17.5)-.084*r.v-i*.12
  r.v+=clamp(max-r.v,-decel(site)*dt,pull*dt)
  r.d+=r.v*dt
  if(r.d>s.d)rank++
  const dx=r.offset-s.offset
  if(gap>4.9&&gap<37&&Math.abs(dx)<1.7)draft=Math.max(draft,clamp((37-gap)/18))
  if(Math.abs(gap)<4.65&&Math.abs(dx)<1.94){
   const side=Math.sign(dx)||1
   if(gap>0&&gap>4.3&&Math.abs(dx)<1.7){
    impact(s,side,false);s.v=Math.min(s.v,r.v)
   }else if(gap>0||s.vx*side>1)impact(s,side,false)
   s.offset=r.offset-side*2
  }
 }
 s.draft=site.classic?draft:draft*clamp((s.v-6)/28)
 if(rank<s.rank)s.passAt=s.t
 if(rank>s.rank||s.impact>.02)s.passAt=0
 if(s.passAt&&s.t-s.passAt>.85&&ahead(site,s.d).gap>0){
  note(s,rank===1?'领跑　·　守住位置':'守住位置　·　P'+rank);s.passAt=0
 }
 s.rank=rank
}
export function raceStep(s,turn,drive,ers){
 if(s.end)return
 s.t=++s.n*dt
 s.drive=drive
 const {site}=s
 if(s.t<=gridTime){
  s.rpm=drive>0?10100+420*Math.sin(36*s.t):4300
  return
 }
 s.impact=Math.max(0,s.impact-dt*1.55)
 s.cut=Math.max(0,s.cut-dt)
 s.steer=lerp(s.steer,turn,dt*(site.rank===3?8.5:12))
 const {gap,turn:c}=ahead(site,s.d)
 if(gap>0&&s.approach!==c.num){s.approach=c.num;s.brakeGap=0}
 if(gap>0&&gap<320&&drive<0&&!s.brakeGap)s.brakeGap=Math.ceil(gap)
 if(!site.classic&&gap<=0&&s.corner!==c.num){
  s.corner=c.num;s.exited=false
  s.entrySpeed=Math.round(s.speed)
  s.targetSpeed=Math.round(c.v*3.6)
  s.entryAt=s.t
 }
 if(s.corner&&!s.exited&&gap>0){
  s.exited=true;s.exitAt=s.t;s.exitSpeed=Math.round(s.speed)
 }
 const bend=gap<=0?c.dir:0,ratio=bend?s.v/c.v:0
 const edge=Math.abs(s.offset)
 const off=edge>site.width+.45,curb=edge>site.width-.94
 const grip=off?.58:curb?.88:1
 const load=ratio*ratio/grip
 s.slip=clamp((load-1)*1.75)
 // Steering assistance follows the tangent at low speed. Above the tyre's
 // lateral limit, even full lock cannot cancel all the outward acceleration.
 const traction=grip*(1-s.slip*.45)
 const need=(.45+.065*site.rank)*load+Math.max(0,load-1)*1.05
 const velocity=(s.steer*traction-bend*need)*Math.min(10,s.v*.36)
 s.vx=lerp(s.vx,clamp(velocity,-22,22),dt*(site.rank===3?4.8:7.6))
 s.offset+=s.vx*dt
 if(edge>site.width+1.78){
  const side=Math.sign(s.offset)
  impact(s,side,true)
  s.offset=side*(site.width+.38);s.vx=-side*7
 }
 if(!ers||s.ers>12)s.lock=false
 s.boost=!!(ers&&!s.lock&&drive>0&&s.ers>0&&s.v>12&&!off)
 // One optical response shared by the field of view and peripheral streaks.
 // ERS torque, status, charge and scoring still respond on the exact input tick.
 s.boostLens=lerp(s.boostLens,+s.boost,1-Math.exp(-dt/(s.boost?.085:.14)))
 s.ers=clamp(s.ers+dt*(s.boost?-17:drive<0&&s.v>7?13:drive===0?2:.38),0,100)
 if(!s.ers)s.lock=true
 const drag=.00105*s.v*s.v
 const accel=drive<0?-decel(site)*(1.02-.21*s.slip):
  (drive>0?(s.cut>0?1:15.6-.054*s.v)+(s.boost?7:0)+s.draft*3.3:-1.6)-drag
 const slope=position(site,s.d).grade
 s.v=clamp(s.v+dt*(accel-(off?Math.min(16,s.v*.4):curb?2:0)-s.slip*12-slope*9.8),0,s.boost?101:Math.max(94+s.draft*2,s.v-dt*5))
 s.load=bend*ratio*ratio*site.grip/9.81
 s.peakG=Math.max(s.peakG,Math.min(5,Math.abs(s.load)*traction))
 s.roll=lerp(s.roll,clamp(s.load/4,-1,1),dt*9)
 const distance=s.v*dt
 s.spin+=distance/.36
 s.d+=distance*clamp(1+(bend?s.offset*bend/c.radius:0)-Math.abs(s.vx)*.002,.8,1.12)
 traffic(s)
 if(s.v>=gears[s.gear-1]&&s.gear<8){s.gear++;s.cut=.065}
 if(s.gear>1&&s.v<gears[s.gear-2]-2.4){s.gear--;s.cut=.035}
 s.rpm=clamp(1900+11100*s.v/gears[s.gear-1]+(drive>0?500:0),drive>0?7200:3800,13500)
 s.speed=s.v*3.6;s.peak=Math.max(s.peak,s.speed)
 if(!s.first&&s.d>=site.lap){
  s.first=elapsed(s)
  note(s,'最后一圈　·　首圈 '+s.first.toFixed(2)+' s',2)
 }
 s.won=s.d>=site.length
 if(s.won||elapsed(s)>=site.limit){s.d=Math.min(s.d,site.length);s.end=true}
}
export function raceScore(s){
 const time=elapsed(s)
 const grade=!s.won?'F':s.rank===1?(time<=s.site.goal&&!s.faults?'S':'A'):s.rank<=3?'B':s.rank<=5?'C':'D'
 return {rules:2,time,grade,won:s.won,rank:s.rank,peak:s.peak,faults:s.faults,first:s.first}
}
