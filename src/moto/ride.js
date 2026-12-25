// Fixed-step stage simulation. d measures station along -Z, offset is relative
// to the centreline. The mesh, pace notes and both wheel contacts use this road.
import {clamp,dt,lerp,smooth} from '../physics.js'
import {advanceBike,bikeMotion} from './dynamics.js'

export const trails=[
 {id:'timber',name:'松湖林道',country:'瑞士',level:'入门',theme:'湖畔松林',surface:'湿泥',
  length:1440,goal:68,limit:125,width:5.8,drop:16,bends:[13,.022,4,.039],
  jumps:[92,312,542,768,1004,1252],lips:[.24,.31,.28],rough:[212,650,1100],
  gates:[[188,1],[430,-1],[604,1],[910,-1],[1160,-1],[1360,1]],checks:[268,493,727,962,1213]},
 {id:'badlands',name:'赤沙飞坡',country:'美国',level:'进阶',theme:'落日丹霞',surface:'浮沙',
  length:1960,goal:86,limit:132,width:5.3,drop:34,bends:[17,.019,5,.042],
  jumps:[76,228,390,548,780,902,1100,1265,1410,1635,1810],lips:[.33,.39,.31,.36],rough:[300,692,1015,1510,1880],
  gates:[[174,-1],[338,1],[494,1],[667,-1],[848,1],[1046,-1],[1204,1],[1370,-1],[1570,1],[1755,-1],[1914,1]],checks:[287,627,977,1335,1706]},
 {id:'summit',name:'雪脊速降',country:'挪威',level:'专家',theme:'冰川山脊',surface:'碎石',
  length:2280,goal:96,limit:144,width:4.6,drop:213,bends:[15,.026,5.5,.044],
  jumps:[102,245,457,591,806,955,1180,1350,1516,1710,1886,2040,2198],
  lips:[.28,.32,.27,.34],rough:[184,387,666,885,1140,1450,1650,1950],
  gates:[[55,1],[192,-1],[334,1],[409,-1],[531,-1],[710,1],[748,-1],[895,1],[1043,-1],[1118,-1],[1270,1],[1455,1],[1610,-1],[1656,1],[1805,-1],[1973,1],[2127,-1]],
  checks:[288,558,850,1090,1406,1672,1935,2168]}
].map((site,i)=>({...site,moto:true,rank:i+1}))

export function center(site,d){
 const [a,b,c,e]=site.bends
 return smooth(0,66,d)*(a*Math.sin(b*d)+c*Math.sin(e*d+site.rank*2.3))
}
export const heading=(site,d)=>(center(site,d+1)-center(site,d-1))*.5
export const bend=(site,d)=>(center(site,d+2)+center(site,d-2)-2*center(site,d))*.25
export const bank=(site,d)=>clamp(-bend(site,d)*4.2,-.07,.07)
export const hill=(site,d)=>-d*site.drop/site.length+2.4*Math.sin(d*.019)+1.3*Math.sin(d*.043+site.rank)
export function elevation(site,d){
 const base=hill(site,d)
 for(let i=0;i<site.jumps.length;i++){
   const u=d-site.jumps[i]
   if(u < -16)break
   if(u<26)return base+8*site.lips[i%site.lips.length]*(u<0?(1+u/16)**2:smooth(26,0,u))
 }
 return base
}
export const road=(site,d,x=0)=>elevation(site,d)+bank(site,d)*x
export const slope=(site,d,x=0)=>(road(site,d+.65,x)-road(site,d-.65,x))/1.3
export const rough=(site,d)=>site.rough.some(start=>d>=start&&d<start+34)
export function ride(site){
 return {site,n:0,t:0,end:false,won:false,d:0,v:0,x:0,z:0,y:road(site,0),vx:0,offset:0,vy:0,
  drive:0,steer:0,gear:1,rpm:1600,speed:0,peak:0,pitch:Math.atan(slope(site,0)),yaw:0,roll:0,...bikeMotion,
  air:0,boost:false,trim:0,impact:0,next:0,gate:0,sector:0,faults:0,reset:0,recoverX:0,
  jumps:0,clean:0,bestAir:0,cleared:0,note:'',until:0}
}
function message(s,label,sec=1.2){s.note=label;s.until=s.t+sec}
function crash(s,label){
 s.recoverX=0;s.faults++;s.v=s.vx=0;s.reset=1.15;s.boost=false;s.air=0
 message(s,label+' · 重新上路',1.45)
}
function land(s,slopeY){
 const impact=Math.max(0,s.v*slopeY/Math.hypot(1,heading(s.site,s.d))-s.vy)
 const error=Math.abs(s.pitch-Math.atan(slopeY))
 s.bestAir=Math.max(s.bestAir,s.air)
 s.jumps++;s.air=0;s.impact=1;s.vy=0
 if(error>.59){crash(s,'落地失衡');return}
 if(error<.24&&impact<14.3){
  s.clean++
  if(s.boost)s.v=Math.min(34,s.v+2.4)
  message(s,s.boost?'完美飞坡 · 加速':'平稳落地')
 }else{
  s.v*=s.site.classic?.72:.57
  message(s,s.pitch<Math.atan(slopeY)?'车头过低 · 腾空时松油并轻点 S':'重落地 · 提前压低车头')
 }
 s.boost=false
}

export function rideStep(s,steer=0,drive=0,pop=false){
 if(s.end)return
 const {site,d,offset,x:oldX,v:oldV,air:wasFlying}=s
 s.n++;s.t=s.n*dt;s.drive=drive
 s.impact=Math.max(0,s.impact-dt*3.1)
 if(s.reset>0){
  s.reset=Math.max(0,s.reset-dt)
  s.offset=lerp(s.offset,s.recoverX,.044);s.roll*=.96;s.steer=0
  s.pitch=lerp(s.pitch,Math.atan(slope(site,d,s.offset)),.14)
 }else{
  const soft=rough(site,d),grip=soft?.64:1,curve=bend(site,d),edge=Math.abs(offset)/site.width
  const incline=slope(site,d,offset)
  const lip=site.jumps[s.next],gap=lip-d
  if(pop&&!s.air&&gap<=11&&gap>0)s.boost=true
  s.steer=lerp(s.steer,steer,dt*8)
  if(!s.air){
   const drag=1.25+s.v*s.v*.007+(soft?2.5:0)+smooth(.73,1,edge)*8
   const accel=drive>0?8.6*grip:drive<0?-13*grip:0
   s.v=clamp(s.v+(accel-drag-9.81*incline*(s.v>0||drive>0))*dt,0,34)
  }
  const turn=curve*s.v*s.v
  // Trail-following assistance leaves the outside drift and racing line to the rider.
  const input=s.steer*Math.min(21,3.4*s.v)
  const lateral=s.air?input*.26-s.vx*1.1-turn*.19:
    (input-2.75*s.vx-(site.classic?.88:.52)*offset)*grip-turn*((site.classic?.45:.59)+.07*site.rank)
  s.vx=clamp(s.vx+lateral*dt,-8,8)
  s.offset+=s.vx*dt
  const run=s.v/Math.hypot(1,heading(site,d))
  s.d=Math.min(site.length,d+run*dt)
  const grade=slope(site,s.d,s.offset)
  const ground=road(site,s.d,s.offset)
  if(d<lip&&s.d>=lip){
   s.next++
   if(s.v>9){
    s.vy=run*slope(site,lip-.7,s.offset)+(s.boost?1.25:0)
    s.trim=0;s.air=dt;s.y=road(site,lip,s.offset)
   }else s.boost=false
  }
  if(s.air){
   s.vy-=9.81*dt;s.y+=s.vy*dt;s.air+=dt
   s.trim=clamp(s.trim-drive*dt*.26,-.49,.72)
   s.pitch=lerp(s.pitch,.47*Math.atan2(s.vy,run)+s.trim,dt*7)
   if(s.y<=ground&&s.air>.045)land(s,grade)
  }
  if(!s.air)s.pitch=lerp(s.pitch,Math.atan2(grade,Math.hypot(1,heading(site,s.d))),dt*20)
  const lean=clamp(.034*turn+.32*s.steer,-.64,.64)*smooth(0,6,s.v)
  s.roll=lerp(s.roll,lean,dt*6)
  if(Math.abs(s.offset)>site.width&&!s.reset)crash(s,'驶出赛道')
  const gate=site.gates[s.gate]
  if(gate&&s.d>=gate[0]){
   s.gate++
   if(s.offset*gate[1]<.68){
    if(!s.reset)crash(s,'碰到路障')
    // Reset on the clear side of this barrier, never inside it.
    s.recoverX=gate[1]*1.8
   }else s.cleared++
  }
  if(s.d>=site.checks[s.sector]){s.sector++;if(!s.reset)message(s,'计时点 '+s.sector+'  ·  '+s.t.toFixed(2)+' s')}
 }
 if(!s.air)s.y=road(site,s.d,s.offset)
 s.x=center(site,s.d)+s.offset;s.z=-s.d
 s.yaw=Math.atan(heading(site,s.d)+s.vx/Math.max(9,s.v))
 const dy=road(site,s.d,s.offset)-road(site,d,offset)
 const distance=s.d>d?Math.hypot(s.x-oldX,s.d-d,dy):0
 advanceBike(s,distance,oldV,wasFlying,rough(site,d),slope(site,s.d,s.offset))
 s.speed=s.v*3.6;s.peak=Math.max(s.peak,s.speed)
 s.gear=clamp(1+Math.floor((s.v-3)/5.15),1,5)
 s.rpm=lerp(s.rpm,1600+6200*s.v/(5.15*s.gear+4)+(drive>0?1150:0),dt*10)
 s.won=s.d>=site.length
 s.end=s.won||s.t>=site.limit
}
export function rideScore(s){
 const {site,won,t}=s
 const control=Math.min(s.clean/site.jumps.length,s.cleared/site.gates.length)
 return {rules:2,time:t,won,grade:!won?'—':t<=site.goal&&!s.faults&&s.clean>=.7*site.jumps.length?'S':t<=site.goal*1.12&&s.faults<3&&control>=.5?'A':t<=site.goal*1.3&&control>=.33?'B':'C'}
}
