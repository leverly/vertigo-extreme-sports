// Fictional slalom: metres (X east, -Z along course, Y above the airfield), seconds.
import {dt,clamp,lerp,smooth} from './physics.js'
const {sin,cos,abs,atan,hypot}=Math
const trim=atan(1/3),gravity=9.81
function route(id,name,country,height,wind,rank,radius,layout){
 const length=height*3-55-(rank-1)*28
 const gates=layout.map(([d,x,offset])=>({d,x,y:height-d/3+offset,r:radius}))
 return {wing:true,id,name,country,height,wind,rank,length,gates,level:['','入门','进阶','专家'][rank]}
}
export const oldValley=route('sky','雪峰山谷','瑞士',510,2.2,1,34,[[165,7,0],[388,37,-4],[606,-16,-13],[822,-39,-4],[1050,12,-12],[1200,0,-7]])
export const routes=[
 route('sky','雪峰山谷','瑞士',510,2.2,1,34,[[165,7,0],[388,58,-4],[606,-16,-13],[822,-39,-4],[1050,-4,-12],[1200,0,-7]]),
 route('fjord','晨雾峡湾','挪威',665,-4.7,2,28,[[195,-20,4],[435,-70,-20],[680,12,-6],[903,42,-24],[1150,-23,-13],[1395,-77,-35],[1630,8,-27]]),
 route('mesa','燃岩天门','美国',840,7.1,3,24,[[190,30,-5],[435,-21,-16],[700,-72,-40],[958,38,-22],[1220,113,-52],[1470,18,-62],[1710,-40,-48],[1960,59,-47],[2145,0,-20]])
]

// Both rings at the fork count for one checkpoint. The low line converts
// height into speed through the normal glide model, without a scripted boost.
const fork=routes[0].gates[1]
fork.low={d:fork.d,x:-28,y:fork.y-27,r:22}

// A shared terrain height field drives both mesh generation and collision.
export function axis(route,d){
 const {gates,length}=route
 let a=0,x=0
 for(const gate of gates){
  if(d<gate.d)return lerp(x,gate.x,smooth(a,gate.d,d))
  a=gate.d;x=gate.x
 }
 return lerp(x,0,smooth(a,length,d))
}
export function river(route,d){
 const bay=route.rank===2,finish=smooth(route.length-475,route.length-234,d)
 return [axis(route,d)*.64+(sin(.011*d+2)*46+cos(.024*d)*11)*(1-finish)-finish*214,
   bay?49+11*sin(.016*d):13+4*cos(.025*d)]
}
export function terrainHeight(route,x,d){
 const {length,rank:r}=route,dx=x-axis(route,d),side=dx>0?1:-1
 const final=smooth(length-520,length-145,d)
 const far=smooth(length+270,length+610,d)
 const [water,w]=river(route,d)
 const ridge=Math.max(0,abs(dx)-58-55*final-21*(3-r)+side*24*sin(d*.013+side))
 const variation=.58+.22*sin(.013*d+side*1.84)+.17*cos(.025*d+.007*x)+.11*sin(.048*d+.042*x)
 const spire=r===3?smooth(.46,.69,variation):variation
 const layer=.5+.22*sin(.0063*d+side*1.97+.001*x)+.17*cos(d*.017-x*.002)+.1*sin(.024*d+.018*x)
 const horizon=.94-.43*smooth(120,length-120,d)+.27*far
 const crag=.039*sin(d*.094+x*.071)+.035*cos(d*.109-.039*x)
 const strength=(.31+.59*layer+.31*spire+crag)*horizon*(r===2?.88:1)
 const rise=r===3?smooth(1,202,ridge):smooth(1,302+63*sin(.01*d),ridge)
 const wall=rise*(route.height+128)*strength+smooth(226,680,ridge)*(131+97*layer)
 const detail=sin(x*.16+d*.095)*4+cos(.19*d-.05*x)*3.1+sin(.42*x+.27*d)*1.9
 const coast=smooth(w-3,w+17,abs(x-water))
 const base=(22+19*sin(.016*d+.034*x)+detail)*(1-final+far)
 const hill=(wall+detail*smooth(0,32,ridge))*Math.max(1-final,far,smooth(108,200,abs(dx)))
 const airfield=1-smooth(93,150,Math.hypot(x,(d-length)*.46))
 return lerp(-6+coast*(6+base)+hill,0,airfield)
}
export function fly(route,seed=0){
 const wind=route.wind*(.72+.36*sin(seed*.91)+.23*sin(-seed*.91))
 return {site:route,seed,t:0,n:0,x:0,y:route.height,z:0,height:route.height,agl:route.height-terrainHeight(route,0,0),
  v:48,roll:0,yaw:0,gamma:trim,vx:wind,vy:-48*sin(trim),vz:-48*cos(trim),speed:172.8,peakV:172.8,
  load:1,gate:0,hit:0,mask:0,precision:0,opened:0,auto:false,opening:0,openAt:0,openRange:0,
  landed:false,end:false,reason:'',miss:0,dist:route.length,wind,command:0}
}
export function projected(s){
 // Approximate remaining range after opening, useful even if currently in a steep dive.
 const inflating=clamp(1-s.opening)
 return Math.max(0,s.y*2.25+.81*s.command*s.opening+inflating*(Math.max(0,-s.vz)+2.25*s.vy)*1.06)
}
export function openZone(s){
 return !s.opened && s.y<=143 && s.t>1
}
export function flyStep(s,turn=0,dive=0,deploy=false){
 if(s.end)return
 const {site}=s
 const prev=-s.z,px=s.x,py=s.y
 const t=s.t=++s.n*dt
 const pitch=clamp(dive,-1,1)
 s.command+=(pitch-s.command)*dt*4.6
 const phase=s.seed*.91
 s.wind=site.wind*(.72+.36*sin(t*.71+phase)+.23*sin(t*1.33-phase))
 s.driftX=(s.driftX??0)+s.wind*dt
 if(!s.opened&&(deploy&&openZone(s)||s.y<=43)){
   s.opened=t;s.openAt=s.y;s.openRange=site.length-prev;s.auto=!deploy
 }
 const f=s.opening=s.opened?smooth(0,1.93,t-s.opened):0
 // Coordinated bank with assisted return to the course heading.
 s.roll+=dt*((.89-.47*f)*clamp(turn,-1,1)-s.roll)*4.6
 s.yaw+=dt*(s.roll*(.62+.93*f)-s.yaw)*2.5
 const desired=trim+.218*s.command+.048*s.roll*s.roll+.21*smooth(34,24,s.v)
 const lift=gravity*cos(s.gamma)+(s.gamma-desired)*1.92*s.v
 s.gamma=clamp(s.gamma+dt*(gravity*cos(s.gamma)-lift)/s.v,.059,.72)
 const drag=(.001346+.00045*Math.max(0,-s.command)+.00018*s.roll*s.roll)*s.v*s.v
 s.v+=dt*(gravity*sin(s.gamma)-drag)
 const forward=lerp(cos(s.gamma)*s.v,11.25+4.7*s.command,f)
 const sink=lerp(sin(s.gamma)*s.v,5+.68*s.command,f)
 const oldVY=s.vy,oldVX=s.vx,oldVZ=s.vz
 s.vz=-cos(s.yaw)*forward;s.vx=sin(s.yaw)*forward+s.wind*(1-f*.53)
 s.vy=-sink
 s.load=hypot(s.vx-oldVX,s.vy-oldVY+gravity*dt,s.vz-oldVZ)/(gravity*dt)
 s.x+=dt*s.vx;s.y+=dt*s.vy;s.z+=dt*s.vz;s.height=s.y
 s.speed=hypot(s.vx,s.vy,s.vz)*3.6
 s.peakV=Math.max(s.peakV,s.speed)
 const gate=site.gates[s.gate]
 if(gate && -s.z>=gate.d){
   const frac=(gate.d-prev)/(-s.z-prev)
   const cx=lerp(px,s.x,frac),cy=lerp(py,s.y,frac)
   const low=gate.low&&hypot(cx-gate.low.x,cy-gate.low.y)<=gate.low.r
   const ring=low?gate.low:gate,r=hypot(cx-ring.x,cy-ring.y)
   if(gate.low)s.lowLine=!!low&&!s.opened
   if(r<=ring.r&&!s.opened){
     s.hit++;s.mask|=1<<s.gate
     s.precision+=1-.38*Math.pow(r/ring.r,2)
   }
   s.splitTime=t-(s.prevGateTime||0);s.prevGateTime=t
   s.lostHeight=(s.prevGateY??site.height)-s.y;s.prevGateY=s.y
   s.gate++
 }
 const ground=terrainHeight(site,s.x,-s.z)
 s.agl=s.y-Math.max(-2,ground)
 s.dist=hypot(site.length+s.z,s.x)
 if(archContact(s)){s.end=true;s.reason="触及岩拱";s.miss=s.dist;return}
 if(s.agl<=0||t>=130||-s.z>site.length+380){
  s.end=true
  s.landed=f>.96&&s.dist<=90&&s.agl<=0
  if(s.landed){s.y=0;s.height=0;s.agl=0}
  s.reason=s.landed?'定点着陆':s.agl>0?'飞出航线':f<.96?'触及地形':'偏离着陆区'
  s.miss=s.dist
 }
}
export function flightScore(s){
 const rings=Math.round(600*s.precision/s.site.gates.length)
 const timing=s.opened&&!s.auto?Math.round(150*clamp(1-Math.max(0,abs(s.openAt-87)-13)/55)):0
 const landing=s.landed?Math.round(250*clamp(1-s.miss/90)):0
 const points=rings+timing+landing
 return {rules:2,rings,timing,landing,points,grade:!s.landed?'—':points>=900?'S':points>=750?'A':points>=570?'B':points>=400?'C':'D'}
}

// The two sandstone bridges are obstacles as well as visual landmarks.
export function arches(site){return site.rank===3?[site.gates[3],site.gates[6]]:[]}
export function archContact(s){
 return arches(s.site).some(g=>{
   const dx=Math.abs(s.x-g.x),dy=s.y-g.y
   if(Math.abs(-s.z-g.d)>11||dx>109)return false
   const arc=Math.sqrt(Math.max(0,1-(dx/109)**2))
   return dy<arc*93&& (dx>=68||dy>57*Math.sqrt(1-(dx/68)**2))
 })
}
