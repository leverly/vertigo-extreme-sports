// Replay compatibility for the original 208, 296 and 382 m courses. Keep this simulation frozen.
// Metres along -Z and seconds. The drawing code reads these same obstacle extents.
import {dt,clamp,lerp,smooth} from '../physics.js'
const kinds={V:'vault',S:'slide',L:'pass',R:'pass',G:'gap',WL:'wall',WR:'wall'}
const sizes={vault:.64,slide:1.66,pass:2.5}
function course(id,name,rank,length,pace,goal,layout){
 const obstacles=layout.map(([d,code,len])=>{
   const kind=kinds[code],side=code.endsWith('L')?-1:code.endsWith('R')?1:0
   return {kind,d,side,end:d+(len??sizes[kind]),hole:kind==='gap'||kind==='wall'}
 })
 return {park:true,id,name,country:'陆地 · 临港市',rank,level:['','入门','进阶','专家'][rank],length,pace,goal,obstacles}
}
export const streets=[
 course('port','滨海天台',1,208,7.2,29,[
   [21,'V'],[44,'S'],[68,'G',3.2],[94,'R'],[115,'V'],[136,'G',3.7],[159,'S'],[180,'L'],[196,'V']]),
 course('yard','吊塔工区',2,296,7.85,38,[
   [19,'G',3.8],[40,'L'],[59,'V'],[77,'S'],[99,'WL',8.5],[126,'R'],[144,'G',4.3],
   [165,'S'],[183,'V'],[199,'L'],[222,'WR',9],[249,'V'],[265,'S'],[282,'G',4.4]]),
 course('spire','云端中环',3,382,8.45,45,[
   [18,'R'],[34,'V'],[49,'G',4.5],[68,'S'],[86,'WL',9.2],[112,'R'],[128,'L'],[145,'G',5],
   [163,'V'],[179,'WR',9.7],[205,'S'],[220,'L'],[235,'V'],[250,'G',5.1],[270,'R'],
   [286,'S'],[303,'WL',9.6],[326,'V'],[341,'S'],[358,'G',5.25]])
]
export const timeLimit=180
export function run(site){
 return {site,t:0,n:0,d:0,x:0,y:0,v:0,vy:0,vx:0,speed:0,peakV:0,steps:0,
   i:0,chain:0,longest:0,faults:0,perfect:0,land:-1,move:'run',since:0,takeX:0,takeD:0,
   slide:0,buffer:0,edge:0,reason:'',event:'',lastClear:0,clean:false,end:false,won:false}
}
export const current=s=>s.site.obstacles[s.i]
export const onSide=(s,o)=>s.x*o.side>=(o.kind==='wall'?1.68:1.09)
export function windowSize(s,o){
 if(o.kind==='pass')return 10
 if(o.kind==='slide')return 5.1
 if(o.kind==='vault')return 4.8
 // Leave a margin for the landing. A wall step extends the arc.
 const reach=o.kind==='wall'?1.65:.995
 return clamp(s.v*reach-(o.end-o.d)-.12,0,4.5)
}
function start(s,move){
 s.move=move;s.since=s.t;s.takeX=s.x;s.takeD=s.d
}
function fail(s,reason){
 start(s,'miss');s.reason=reason;s.faults++;s.chain=0;s.event='miss';s.buffer=0
 s.vx=s.v=s.speed=0
}
function clear(s,perfect){
 s.i++;s.chain++;s.longest=Math.max(s.longest,s.chain)
 s.lastClear=s.t;s.clean=perfect
 if(perfect)s.perfect++
 else s.v*=.94
 s.event='clear'
}
const gravity=11.2
export function runStep(s,steer=0,slide=false,jump=false,sprint=false){
 if(s.end)return
 s.t=++s.n*dt;s.event=''
 if(s.t>=timeLimit){s.end=true;return}
 const o=current(s),age=s.t-s.since
 if(s.move==='miss'){
   if(age>=.92){
     // Keep the clock and prior clears. Never reset into the previous solid.
     s.d=Math.max(o.d-13,(s.site.obstacles[s.i-1]?.end??-2)+1)
     s.v=s.site.pace*.79;s.x=s.vy=s.y=s.slide=s.edge=0;s.land=-1
     start(s,'run');s.event='resume'
   }
   return
 }
 if(jump)s.buffer=.14
 else s.buffer=Math.max(0,s.buffer-dt)
 const left=o?o.d-s.d:Infinity
 const grounded=s.move==='run'
 if(grounded&&s.buffer>0){
   s.buffer=0;s.edge=0;s.slide=0
   if(o?.kind==='vault'&&left<=5.4&&left>=.72){
     start(s,'vault')
   }else if(o?.kind==='wall'&&onSide(s,o)&&left<=windowSize(s,o)+.5){
     start(s,'wall')
   }else{
     start(s,'jump');s.y=0;s.vy=5.65
   }
   s.event=s.move
 }else if(grounded&&slide){
   start(s,'slide');s.event='slide'
 }else if(s.move==='slide'&&!slide&&age>.78&&!(o?.kind==='slide'&&left<1.45&&s.d<o.end+.3)){
   start(s,'run')
 }
 s.slide=clamp(s.slide+(s.move==='slide'?8:-6)*dt)
 const target=s.site.pace+.15*Math.min(s.chain,5)+(sprint?1.35:0)-(s.move==='slide'?1.15:0)
 s.v+=clamp(target-s.v,-3*dt,6.9*dt)
 s.speed=s.v*3.6;s.peakV=Math.max(s.peakV,s.speed)
 const before=s.d
 s.d+=dt*s.v
 s.steps+=dt*(1.62+.216*s.v)
 const u=s.t-s.since
 if(s.move!=='wall'){
   const steerV=clamp(steer,-1,1)*(s.move==='jump'?2.45:5.15)
   s.vx+=(steerV-s.vx)*dt*13
   s.x=clamp(s.x+dt*s.vx,-3.12,3.12)
 }
 if(s.move==='jump'){
   s.y+=s.vy*dt-gravity*dt*dt/2;s.vy-=gravity*dt
   if(s.y<=0){
     if(o?.hole&&s.d>=o.d&&s.d<o.end)return fail(s,'起跳过早，没能落上对岸')
     s.y=s.vy=0;s.land=s.t;start(s,'run');s.event='land'
   }
 }else if(s.move==='wall'){
   // Push off the wall at the far half and return to the deck on a ballistic arc.
   const f=smooth(0,.31,u),kick=Math.max(0,u-.91)
   s.x=lerp(s.takeX,o.side*3.41,f)-o.side*2.7*kick
   s.y=1.14*smooth(0,.44,u)+kick*(2.73-gravity*kick*.5)
   s.vx=kick?-o.side*2.7:0
   if(s.y<=0&&kick){
     if(s.d<o.end)return fail(s,'蹬墙太早，等到起跑标线')
     s.y=0;s.land=s.t;start(s,'run');s.event='land'
   }
 }else if(s.move==='vault'){
   const peak=o.d+.26
   const p=s.d<peak?(s.d-s.takeD)/(peak-s.takeD):1+(s.d-peak)/2.62
   s.y=.64*Math.sin(Math.PI*.5*clamp(p,0,2))
   if(p>=2){s.y=0;s.land=s.t;start(s,'run');s.event='land'}
 }
 if(o){
   if(o.hole){
     if(s.d>=o.d&&s.d<o.end){
       if(s.move==='run'||s.move==='slide'){
         s.edge+=dt
         if(s.edge>.105)return fail(s,o.kind==='wall'?'先贴近标记侧，再按空格':'错过边缘，在橙色标线起跳')
       }else if(o.kind==='wall'&&s.move!=='wall')return fail(s,'靠近标记侧再起跳，借墙跨越')
     }
     if(s.d>=o.end&&s.move==='run'){
       s.edge=0;clear(s,s.takeD>=o.d-2.35&&s.takeD<=o.d+.12)
     }
   }else if(s.d>=o.d-.18&&before<=o.end+.18){
     if(o.kind==='pass'&&!onSide(s,o))return fail(s,'沿箭头移到'+(o.side===1?'右':'左')+'侧通道')
     if(o.kind==='slide'&&s.slide<.58)return fail(s,'提前按住 S，从横梁下滑过')
     if(o.kind==='vault'&&s.move!=='vault'&&s.y<.91)return fail(s,'在橙色标线按空格翻越')
     if(s.d>o.end+.18&&s.move!=='vault'){
       clear(s,o.kind==='pass'?s.x*o.side>=1.72:o.kind==='slide'?s.takeD>=o.d-3.65:s.takeD>=o.d-3.6)
     }
   }else if(o.kind==='vault'&&s.d>o.end+.18&&s.move==='run'){
     clear(s,s.takeD>=o.d-3.6&&s.takeD<=o.d-1.7)
   }
 }
 if(s.d>=s.site.length){
   s.d=s.site.length;s.end=true;s.won=true;s.event='finish'
 }
}
export function runScore(s){
 const time=Math.round(s.t*100)/100,delta=time-s.site.goal
 const grade=!s.won?'—':delta<=0&&!s.faults?'S':delta<=2?'A':delta<=9?'B':delta<=22?'C':'D'
 return {time,grade,won:s.won,perfect:s.perfect,faults:s.faults,longest:s.longest,peak:s.peakV}
}
