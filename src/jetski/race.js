import {dt,clamp,smooth,lerp} from '../physics.js'

// The slalom gates and breaking waves occupy fixed parts of a reef.
// Coordinates are metres east (x) and metres down-course (d = -z).
const specs=[
 ['motu','翡翠潟湖','法属波利尼西亚','入门','环礁浅滩',1480,8,26.75,[0,6,-5,-8,6,10,-3,-9,3,7,0],[0,2,4,6,8]],
 ['capri','落日岩门','意大利','进阶','海蚀拱门',1930,6.4,28.15,[0,-10,8,14,-7,-14,6,13,-9,4,16,-3,-15,6,0],[0,1,3,5,7,8,10,12]],
 ['basalt','黑沙风暴','冰岛','专家','玄武岩海岸',2360,5.4,29.25,[0,14,-6,-16,4,17,-4,-17,6,-12,10,17,-6,-18,2,14,-9,8,0],[0,1,2,4,5,6,8,9,11,12,14,15,16]]
]
function makeSeas(specs){return specs.map(([id,name,country,level,theme,length,width,pace,lines,breaks],index)=>{
 const gates=lines.map((x,i)=>({x,d:Math.round(88+(length-161)*i/(lines.length-1))}))
 const waves=breaks.map((i,j)=>({
  x:gates[i].x,d:gates[i].d+27,h:1.46+.26*index+.26*(1+Math.sin(j*3.68)),span:width+1
 }))
 return {jetski:true,id,name,country,level,theme,length,width,pace,gates,waves,rank:index+1,
  limit:[108,129,148][index],swell:[.11,.17,.26][index]}
})}
export const oldLagoon=makeSeas(specs.slice(0,1))[0]
// Two linked S turns, then a wide approach to the final ramp.
specs[0]=['motu','翡翠潟湖','法属波利尼西亚','入门','环礁浅滩',1480,7.2,26.75,[0,6,-10,-13,3,12,-3,-12,4,12,0],[0,2,4,6,8]]
export const seas=makeSeas(specs)
export const tau=Math.PI*2
export const releaseMin=282,releaseMax=374
export const inZone=s=>Math.abs(s.spin)*360/tau>=releaseMin&&Math.abs(s.spin)*360/tau<=releaseMax
export const lift=(w,x,d)=>w.h*smooth(w.span+3,w.span-1,Math.abs(x-w.x))*smooth(-15,2,d-w.d)*smooth(8,1,d-w.d)
export function seaHeight(site,x,d,t){
 const a=.58*Math.sin(.22*d+1.54*t+.17*x)+.34*Math.sin(.45*d+2.6*t-.13*x)+.42*Math.cos(.27*x+.095*d-1.2*t)
 const w=site.waves.find(w=>w.d>d-8&&w.d<d+15)
 return a*site.swell+(w?lift(w,x,d):0)
}
export function lineAt(site,d){
 const a=site.gates
 let i=1
 while(i<a.length-1&&a[i].d<d)i++
 return lerp(a[i-1].x,a[i].x,smooth(a[i-1].d+28,a[i].d-6,d))
}
export function race(site){
 return {site,n:0,t:0,d:0,x:0,y:seaHeight(site,0,0,0),v:0,vx:0,vy:0,drive:0,grip:0,steer:0,yaw:0,
  pitch:0,roll:0,speed:0,peak:0,air:0,spin:0,omega:0,locked:false,flip:false,impact:0,boost:0,
  next:0,gate:0,hits:0,flips:0,bails:0,maxHeight:0,combo:0,streak:0,reset:0,
  rivalD:9,rivalX:-3,rivalV:0,rivalTime:0,note:'',until:0,end:false,won:false}
}
function notify(s,note){s.note=note;s.until=s.t+1.32}
function blue(s){
 const {site,t}=s
 // A fixed pace plan independent of the player's speed. Run wide on the
 // exit, and move aside when abreast so two hulls never have to overlap.
 s.rivalV=(site.pace+1.58*Math.sin(t*.54)+.94*Math.sin(t*1.31))*smooth(-.75,3,t)
 s.rivalD+=dt*s.rivalV
 let target=lineAt(site,s.rivalD)-2.15-1.1*Math.cos(t*1.32)
 if(Math.abs(s.rivalD-s.d)<8&&Math.abs(target-s.x)<2.4)
  target=s.x+(s.rivalX>s.x?2.4:-2.4)
 s.rivalX+=clamp((target-s.rivalX)*.056,-.086,.086)
 if(!s.rivalTime&&s.rivalD>=site.length)s.rivalTime=t
}
function touchdown(s){
 const angle=Math.abs(s.spin)
 s.impact=1;s.air=s.vy=0
 if((angle>.59&&Math.abs(tau-angle)>.49)||Math.abs(s.omega)>2.5){
  s.bails++;s.boost=s.combo=0;s.v*=.32;s.vx*=.27;s.reset=.82
  s.lastBail=!s.locked?'未松键':s.release<releaseMin?'松键太早':'松键太晚'
  notify(s,s.lastBail+'　·　'+Math.round(s.release??angle*360/tau)+'°')
 }else if(angle>Math.PI){
  s.flips++;s.combo++;s.streak=Math.max(s.streak,s.combo)
  s.boost=2.7;s.v=Math.max(28,s.v)
  notify(s,(s.spin<0?'前空翻':'后空翻')+' 360°　·　加速　·　连翻 × '+s.combo)
 }else s.combo=0
 s.spin=s.omega=s.pitch=0;s.locked=s.flip=false
}
function rotate(s,trick){
 s.air+=dt;s.vy-=9.81*dt;s.y+=s.vy*dt
 if(!s.locked&&trick&&Math.abs(s.spin)<.001&&s.air<.43){
  s.omega=trick*5.95
  s.flip=true;s.release=null
 }
 if(s.flip&&!s.locked&&(!trick||Math.sign(s.omega)!==trick)){
  s.locked=true;s.release=Math.abs(s.spin)*360/tau
  if(inZone(s))s.omega=0
 }
 if(s.locked&&s.omega===0){
  s.spin=lerp(s.spin,Math.sign(s.spin)*tau,.145)
 }else{
  if(s.locked)s.omega*=.90
  s.spin+=s.omega*dt
 }
 s.pitch=s.spin+.24*clamp(s.vy/6,-1,1)
 const h=seaHeight(s.site,s.x,s.d,s.t)
 s.maxHeight=Math.max(s.maxHeight,s.y-h)
 if(s.y<=h&&s.vy<0){s.y=h;touchdown(s)}
}
export function raceStep(s,turn=0,gas=0,trick=0){
 if(s.end)return
 s.n++;s.t=s.n*dt
 const {site}=s
 blue(s)
 s.reset=Math.max(0,s.reset-dt);s.boost=Math.max(0,s.boost-dt);s.impact*=.96
 if(s.reset)turn=gas=0
 s.drive=gas;s.grip=lerp(s.grip,gas,.095);s.steer=lerp(s.steer,turn,.066)
 if(!s.air){
  const off=Math.abs(s.x-lineAt(site,s.d))>site.width+7
  const top=(off?16:s.boost?33.2:26.35)-Math.abs(s.steer)*1.6
  s.v=lerp(s.v,gas<0?3:gas===0?12:top,dt*(gas<0?2.1:gas===0?.56:.86))
 }else s.v*=1-.019*dt
 const drift=.48*(site.rank-1)*Math.sin(s.t*.97)
 s.vx=lerp(s.vx,s.steer*(6.4+.25*s.v)+drift,s.air?.006:.038)
 s.x=clamp(s.x+dt*s.vx,-28,28)
 s.d=Math.min(site.length,s.d+dt*s.v);s.speed=3.6*Math.hypot(s.v,s.vx);s.peak=Math.max(s.peak,s.speed)
 s.yaw=lerp(s.yaw,Math.atan2(s.vx,s.v+3),.071)
 s.roll=lerp(s.roll,-s.steer*(s.air?.15:.42)-.012*s.vx,.052)
 const gate=site.gates[s.gate]
 if(gate&&s.d>=gate.d){
  s.gate++
  if(Math.abs(s.x-gate.x)<=site.width){
   s.hits++;s.boost=Math.max(s.boost,.77);notify(s,'穿门加速　'+s.hits+' / '+site.gates.length)
  }else{
   s.v*=.69;s.combo=s.boost=0;notify(s,'漏门减速　·　从两只橙标之间通过')
  }
 }
 if(s.air)rotate(s,trick)
 else{
  s.y=seaHeight(site,s.x,s.d,s.t)
  s.pitch=.037+Math.atan((seaHeight(site,s.x,s.d+1,s.t)-seaHeight(site,s.x,s.d-1,s.t))*.5)
  const w=site.waves[s.next]
  if(w&&s.d>=w.d){
   s.next++
   if(lift(w,s.x,w.d)>w.h*.56&&s.v>=16){
    s.vy=3.45+.135*s.v+.36*(w.h-1)
    rotate(s,trick)
   }else{s.combo=0;notify(s,s.v<16?'速度不足　·　按住 W 冲浪':'绕过浪峰　·　贴水追击')}
  }
 }
 s.won=s.d>=site.length
 s.end=s.won||s.t>=site.limit
}
export function raceScore(s){
 const {site,won}=s
 const first=won&&(!s.rivalTime||s.rivalTime>=s.t)
 const chase=first?300:won?Math.round(235*clamp(1-(s.t-s.rivalTime)/18)):0
 const gates=Math.round(300*s.hits/site.gates.length)
 const style=Math.round(400*s.flips/site.waves.length)
 const points=chase+gates+style
 return {rules:2,reason:!won?'挑战超时':first?'率先冲线':'第二名',points,chase,gates,style,first,won,time:s.t,grade:!won?'—':points>=900?'S':points>=730?'A':points>=500&&s.hits>=site.gates.length*.7?'B':'C'}
}
