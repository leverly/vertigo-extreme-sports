// Metres along -Z, seconds, radians. Both the course mesh and contacts sample
// the same fall line. Gate centres are offsets in the carving corridor.
import {clamp,dt,lerp,smooth} from '../physics.js'

export const slopes=[
 {id:'powder',name:'粉雪松林',country:'日本',level:'入门',theme:'林间回转',length:1480,drop:316,
  width:10,gateRadius:3.4,quota:9,limit:103,goal:65,bends:[10,.017,3,.033],
  gates:[[55,0],[122,-5],[190,5],[358,4],[423,-5],[589,5],[650,-5],[711,4],[884,-4],[953,5],[1114,-5],[1176,4],[1236,-5],[1410,5]],
  lips:[[253,0],[481,0],[771,0],[1010,0],[1295,0]]},
 {id:'serac',name:'冰川飞台',country:'瑞士',level:'进阶',theme:'冰裂谷飞跃',length:1960,drop:556,
  width:8.8,gateRadius:2.8,quota:11,limit:113,goal:75,bends:[15,.016,4,.032],
  gates:[[65,4.7],[128,-4.7],[310,4.7],[373,-4.7],[551,-5],[614,5],[810,-4],[867,5],[1050,5],[1105,-4.8],[1294,-5],[1356,5],[1540,-4.7],[1602,5],[1780,4.5],[1842,-5],[1905,4]],
  lips:[[186,27],[432,41],[674,52],[925,0],[1166,46],[1417,57],[1661,52]]},
 {id:'aurora',name:'极光刃脊',country:'美国',level:'专家',theme:'夜间窄脊',length:2480,drop:824,
  width:7.3,gateRadius:2.35,quota:17,limit:122,goal:91,bends:[14,.022,4.1,.039],
  gates:[[48,-4],[105,4],[277,-4.2],[328,4.2],[381,-4],[554,4.3],[610,-4.2],[784,4.2],[842,-4.2],[897,4],[1073,4],[1124,-4],[1297,-4.2],[1349,4.1],[1404,-4],[1578,4.2],[1632,-4.2],[1809,-4.2],[1861,4.2],[1916,-4],[2090,4.2],[2141,-4],[2315,4],[2367,-4.3],[2424,4]],
  lips:[[161,42],[437,54],[667,0],[953,61],[1180,54],[1460,71],[1688,0],[1972,60],[2197,73]]}
].map((site,i)=>({...site,snow:true,rank:i+1,lips:site.lips.map(([d,gap])=>({d,gap}))}))

const tau=Math.PI*2,G=9.81
export const popWindow=15
function bend(site,d){
 const [a,b,c,f]=site.bends
 return smooth(0,90,d)*(a*Math.sin(b*d)+c*Math.sin(f*d+1.7))
}
// The gap and landing runout share a straight tangent. Ease back into the
// carved turns on either side so no lateral force is needed to follow a
// bending centreline in mid-air.
export function line(site,d){
 for(const lip of site.lips){
  const u=d-lip.d
  if(u < -48)break
  if(u<144){
   const a=bend(site,lip.d),b=bend(site,lip.d+96)
   return lerp(bend(site,d),lerp(a,b,u/96),smooth(-48,0,u)*smooth(144,96,u))
  }
 }
 return bend(site,d)
}
export const heading=(site,d)=>(line(site,d+1)-line(site,d-1))*.5
export const base=(site,d)=>-site.drop*d/site.length+2.3*Math.sin(12*Math.PI*d/site.length)
export const grade=(site,d)=>(base(site,d+1)-base(site,d-1))*.5
export function snowY(site,d){
 for(const lip of site.lips){
  const u=d-lip.d
  if(u < -20)break
  if(u<=0)return base(site,d)+3*(1+u/20)**2
  if(u<10&&!lip.gap)return base(site,d)+3*smooth(10,0,u)
 }
 return base(site,d)
}
export const inGap=(site,d)=>site.lips.some(l=>d>l.d&&d<l.d+l.gap)
export const angleError=angle=>angle-tau*Math.round(angle/tau)
export const alignable=s=>Math.abs(angleError(s.spin))<.74&&Math.abs(s.omega)<2.25
// Flight relative to a locally planar landing slope, used only by the HUD.
// Actual touchdown uses the sampled surface, including the far cliff edge.
export function flightTime(height,vy){
 return (vy+Math.sqrt(Math.max(0,vy*vy+2*G*height)))/G
}
export function clearanceSpeed(site,{d,gap},pop){
 // Solve y(t) = landing height, with t = gap / v. Include the small rolling
 // variation of the slope between the ends of this particular crevasse.
 const h=snowY(site,d)-base(site,d+gap)+gap*grade(site,d)
 let lo=0,hi=45
 for(let i=0;i<10;i++){
  const v=(lo+hi)*.5
  if(v*flightTime(h,launch(v,pop))<gap)lo=v
  else hi=v
 }
 return Math.ceil(hi*3.6)
}
const launch=(v,pop)=>.218*v+(pop?3.3:0)
export function board(site){
 return {site,n:0,t:0,d:0,x:0,y:0,z:0,offset:0,v:0,speed:0,peak:0,vx:0,vy:0,edge:0,tuck:0,brake:0,
  gate:0,passed:0,next:0,pop:false,air:0,airLeft:0,spin:0,omega:0,grab:0,impact:0,
  combo:0,bestCombo:0,points:0,tricks:0,clean:0,biggest:0,bestAir:0,faults:0,reset:0,restart:0,retryLip:false,
  note:'',until:0,end:false,won:false,reason:''}
}
function notify(s,label,duration=1.15){s.note=label;s.until=s.t+duration}
function award(s,label,basePoints){
 s.combo++;s.bestCombo=Math.max(s.bestCombo,s.combo)
 const pts=Math.round(basePoints*(1+.1*Math.min(10,s.combo-1)))
 s.points+=pts
 notify(s,label+'　+'+pts)
}
function crash(s,reason,restart=s.d){
 s.reset=1.15;s.faults++;s.combo=0;s.pop=false;s.restart=restart;s.retryLip=restart<s.d
 s.v=s.speed=s.vx=s.vy=s.omega=s.air=s.airLeft=0
 s.impact=1
 notify(s,reason+'　·　连击中断',1.4)
}
function touchDown(s){
 s.bestAir=Math.max(s.bestAir,s.air)
 s.air=s.airLeft=0;s.vy=0;s.impact=1
 if(!alignable(s)){crash(s,'横板摔倒');return}
 const turns=Math.abs(Math.round(s.spin/tau))
 s.biggest=Math.max(s.biggest,turns*360)
 if(turns)s.tricks++
 s.clean++
 if(!turns&&!s.pop&&!s.site.classic)notify(s,'安全通过　·　压板起跳可加分')
 else award(s,turns?turns*360+'° 转体落地':s.pop?'压板飞跃':'平稳落地',100+(s.pop?80:0)+turns*260)
 if(!s.site.classic){
  const error=Math.round(Math.abs(angleError(s.spin))*180/Math.PI)
  s.note+=(turns?' · 偏差 '+error+'°':'')+' · 出坡 '+Math.round(s.v*3.6)+' km/h'
 }
 s.spin=s.omega=0;s.pop=false
}
function finish(s){
 const {site}=s
 s.end=true
 s.won=s.d>=site.length&&s.passed>=site.quota
 s.reason=s.won?'挑战成功':s.d<site.length?'挑战超时':'穿旗不足'
 if(s.won)s.points+=Math.round(Math.max(0,site.limit-s.t)*20)
}

export function snowboardStep(s,steer=0,drive=0,tap=false,spin=0){
 if(s.end)return
 const {site,d}=s
 s.n++;s.t=s.n*dt
 s.impact*=Math.exp(-7*dt)
 if(s.reset){
  s.reset=Math.max(0,s.reset-dt)
  if(!s.reset){
   s.d=s.restart;s.offset=s.spin=s.edge=s.grab=0
   s.x=line(site,s.d);s.y=snowY(site,s.d);s.z=-s.d
   s.v=s.retryLip?30:15;s.speed=s.v*3.6
  }
  if(s.t>=site.limit)finish(s)
  return
 }
 const lip=site.lips[s.next]
 s.tuck=lerp(s.tuck,+(drive>0),dt*7)
 s.brake=lerp(s.brake,+(!s.air&&drive<0),dt*10)
 s.edge=lerp(s.edge,steer,dt*(s.air?3:8))
 if(!s.air){
  if(tap&&lip&&lip.d-d<=popWindow)s.pop=true
  // Gravity, aerodynamic drag, edge friction and a skidded brake.
  const slope=-grade(site,d)
  const accel=G*slope/Math.hypot(1,slope)+1.55+s.tuck*1.65
  const drag=(.0067-.0021*s.tuck)*s.v*s.v+1.65*s.edge**2+10.5*s.brake
  s.v=clamp(s.v+dt*(accel-drag),5,36)
  const bend=heading(site,d+.5)-heading(site,d-.5)
  const lateral=steer*(6+Math.min(7,s.v*.27)+1.7*s.brake)
  s.vx+=(6.3*(lateral-s.vx)-.61*bend*s.v*s.v)*dt
 }else{
  // Retain momentum over the gap with limited mid-air correction.
  s.vx+=dt*(4.4*steer-2.2*s.vx)
 }
 s.offset+=s.vx*dt
 s.d=Math.min(site.length,d+s.v*dt)
 s.z=-s.d;s.x=line(site,s.d)+s.offset
 s.speed=s.v*3.6;s.peak=Math.max(s.peak,s.speed)
 if(!s.air&&lip&&s.d>=lip.d){
  s.next++
  s.vy=s.v*grade(site,lip.d)+launch(s.v,s.pop)
  s.y=snowY(site,lip.d)
  s.air=dt
  notify(s,s.pop?'强力起跳':'离台',.42)
 }
 if(s.air){
  const jump=site.lips[s.next-1]
  const step=d<jump.d?(s.d-jump.d)/s.v:dt
  s.y+=step*(s.vy-G*step*.5);s.vy-=G*step
  s.air=Math.max(1e-8,(s.d-jump.d)/s.v)
  s.airLeft=flightTime(s.y-base(site,s.d),s.vy-s.v*grade(site,s.d))
  s.omega=lerp(s.omega,spin*6.15,dt*(spin?10:13))
  s.spin+=s.omega*dt
  // Brief inertial coast, then draw the board into the nearest full turn.
  if(!spin&&Math.abs(s.omega)<2.7&&Math.abs(angleError(s.spin))<1.28)s.spin-=angleError(s.spin)*dt*8
  s.grab=lerp(s.grab,+!!spin,dt*7)
  if(s.y<=base(site,s.d)){
   if(s.d<jump.d+jump.gap){
    // Retry the run-up. No gate in this interval can be scored twice.
    s.next--;crash(s,'未越过冰裂谷',jump.d-52)
   }else{
    s.y=base(site,s.d);touchDown(s)
   }
  }
 }else{
  s.y=snowY(site,s.d);s.grab*=1-dt*10
 }
 if(!s.reset&&Math.abs(s.offset)>site.width){
  const jump=site.lips[s.next-1]
  if(s.air){s.next--;crash(s,'飞出雪道',jump.d-52)}
  else crash(s,'冲出雪道')
 }
 const gate=site.gates[s.gate]
 if(gate&&s.d>=gate[0]){
  s.gate++
  if(!s.reset&&Math.abs(s.offset-gate[1])<=site.gateRadius){
   s.passed++
   award(s,'穿旗 '+s.passed+' / '+site.gates.length,120)
  }else{
   s.combo=0
   if(!s.outOfReach&&s.passed+site.gates.length-s.gate<site.quota){
    s.outOfReach=true
    notify(s,'剩余旗门不足　·　可继续练习或按 R 重来',3)
   }else notify(s,'漏旗　·　连击中断')
  }
 }
 if(s.d>=site.length||s.t>=site.limit)finish(s)
}
export function snowScore(s){
 const {site,t,passed,won,points}=s
 const grade=!won?'F':!s.faults&&passed===site.gates.length&&s.tricks>=Math.ceil(site.lips.length*.7)&&t<=site.goal?'S':
  passed>=site.gates.length*.85&&s.tricks>=2&&s.faults<=1?'A':passed>=site.gates.length*.77?'B':'C'
 return {rules:2,won,points,time:t,grade,reason:s.reason}
}
