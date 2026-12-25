// Fixed step, metres. The renderer, input cues and collisions share this course geometry.
import {dt,clamp,lerp,smooth} from '../physics.js'
import * as classic from './classic.js'
import routes from '../../game/data/parkour.json' with {type:'json'}
export {streets as oldStreets,current,onSide} from './classic.js'
const {current,onSide}=classic
const kinds={V:'vault',S:'slide',L:'pass',R:'pass',G:'gap',WL:'wall',WR:'wall',M:'load',PL:'pad',PR:'pad'}
const sizes={vault:.64,slide:1.66,pass:2.5,load:2.4}
const gravity=11.2,takeoff=5.65
export const vaultLast=.72
export const airTime=drop=>(takeoff+Math.sqrt(takeoff*takeoff+2*gravity*drop))/gravity
// Each tuple starts with *clear deck* after the previous obstacle, then
// obstacle code, optional span, vertical drop and safe landing half-width.
function course({sections,...data},index){
 const rank=index+1,obstacles=[],checks=[]
 let end=0,floor=0
 for(const [name,...group] of sections){
   const checkpoint=checks.length?end+6:0
   checks.push({name,d:checkpoint,floor,i:obstacles.length})
   for(const [space,code,span,drop=0,radius] of group){
     const d=end+space,kind=kinds[code],side=code.endsWith('L')?-1:code.endsWith('R')?1:0
     const hole=['wall','gap','pad'].includes(kind)
     end=d+(span??sizes[kind])
     obstacles.push({kind,d,end,side,hole,floor,drop,landing:floor-drop,
       section:checks.length-1,radius,target:side*1.73,arc:kind==='wall'?1.664:airTime(drop)})
     floor-=drop
   }
 }
 const drops=obstacles.filter(o=>o.drop).map(o=>o.drop)
 return {...data,park:true,version:2,country:'陆地 · 临港市',rank,level:['','挑战','高难','专家'][rank],
   obstacles,checks,length:Math.ceil(end+17),totalDrop:-floor,maxDrop:Math.max(...drops),drops:drops.length}
}
export const streets=routes.map(course)
export function run(site){
 const initial=classic.run(site)
 return !site.version?initial:{...initial,floor:0,section:0,bank:0,rollBank:0,rolls:0,hard:0,
   rollAt:-1,armed:false,heldS:false,checkpointAt:-1,resumeAt:-1,impactAt:-1}
}
// Suspended container centre and predicted free lane at the middle of the crossing.
export const loadX=(o,t)=>1.92*Math.sin(t*1.46+o.d*.65)
export function loadSide(s,o){
 const eta=((o.end+o.d)*.5-s.d)/Math.max(s.v,s.site.pace)
 return loadX(o,s.t+eta)>0?-1:1
}
export const rollWindow=s=>[0,.57,.47,.39][s.site.rank]
export const toLand=s=>current(s).arc-(s.t-s.since)
// On the longest flat spans a full-speed takeoff extends the running jump.
const lift=(s,o)=>o?.kind==='gap'&&!o.drop&&o.end-o.d>=9 ? .58*clamp((s.v-9.2)/1.2) : 0
export const jumpMargin=(s,o)=>s.v*(o.arc+2*lift(s,o)/gravity)-(o.end-o.d)
export function windowSize(s,o){
 if(!s.site.version)return classic.windowSize(s,o)
 if(o.kind==='pass'||o.kind==='load')return 12
 if(o.kind==='slide')return 4.7
 if(o.kind==='vault')return 4.45
 return clamp(jumpMargin(s,o)-.08,0,4.45-.62*s.site.rank)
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
function touchdown(s,o){
 if(s.d<o.end)return fail(s,'距离不足，按住 W，靠近边缘再跳')
 if(o.kind==='pad'&&Math.abs(s.x-o.target)>o.radius)return fail(s,'落点偏离，先对准青色窄台，空中微调')
 if(o.drop>=6&&!s.armed)return fail(s,'落地过重，等翻滚提示变青再按 S')
 const precise=s.takeD>=o.d-2.25&&s.takeD<=o.d+.08&&
   (o.kind!=='pad'||Math.abs(s.x-o.target)<o.radius*.68)
 s.floor=o.landing;s.edge=s.y=s.vy=0;s.land=s.t
 start(s,'run');clear(s,precise&&(!o.drop||s.armed))
 if(!o.drop)return
 if(s.armed){
   s.rolls++;s.rollAt=s.t;s.event='roll'
 }else{
   s.v*=.49;s.chain=0;s.hard++;s.impactAt=s.t;s.event='impact'
 }
 s.armed=false
}
export function runStep(s,steer=0,slide=false,jump=false,sprint=false){
 if(!s.site.version)return classic.runStep(s,steer,slide,jump,sprint)
 if(s.end)return
 s.t=++s.n*dt;s.event=''
 if(s.t>=s.site.limit){s.end=true;return}
 const o=current(s),age=s.t-s.since,pressS=slide&&!s.heldS
 if(!slide&&s.heldS)s.releaseAt=s.t
 s.heldS=slide
 if(s.move==='miss'){
   if(age>=1.12){
     const cp=s.site.checks[s.section]
     s.i=cp.i;s.d=cp.d;s.floor=cp.floor;s.perfect=s.bank;s.rolls=s.rollBank
     s.v=s.site.pace*.79;s.x=s.vy=s.y=s.slide=s.edge=0;s.land=s.rollAt=-1
     s.slideGate=-1;s.armed=false;s.lastClear=0;s.resumeAt=s.t
     start(s,'run');s.event='resume'
   }
   return
 }
 // Bank the preceding clears at the line, even if the runner jumps over it.
 const next=s.site.checks[s.section+1]
 if(next&&s.i===next.i&&s.d>=next.d){
   s.section++;s.bank=s.perfect;s.rollBank=s.rolls;s.checkpointAt=s.t
 }
 const left=o?o.d-s.d:Infinity,grounded=s.move==='run'&&s.t-s.rollAt>.52
 s.buffer=jump?.12:Math.max(0,s.buffer-dt)
 if(grounded&&s.buffer>0){
   s.buffer=0;s.edge=0;s.slide=0
   if(o?.kind==='vault'&&left<=4.65&&left>=vaultLast)start(s,'vault')
   else if(o?.kind==='wall'&&onSide(s,o)&&left<=windowSize(s,o)+.07)start(s,'wall')
   else{start(s,'jump');s.vy=takeoff+lift(s,o);s.armed=false}
   s.event=s.move
 }else if(grounded&&pressS){
   s.slideGate=s.i;s.slideStart=s.d;s.slideAt=s.t;s.releaseAt=0;s.slideEnd=''
   start(s,'slide');s.event='slide'
 }else if(s.move==='slide'&&((!slide&&age>.6)||age>1.08)){
   s.slideEnd=age>1.08||o?.d-s.slideStart>5?'起滑太早 · 离横梁 3 米再按 S':'松手太早 · 滑过横梁后再松 S'
   start(s,'run')
 }
 s.slide=clamp(s.slide+(s.move==='slide'?8:-6)*dt)
 const target=s.site.pace+.15*Math.min(s.chain,5)+(sprint?1.35:0)-(s.move==='slide'?1.15:0)
 // Horizontal takeoff speed is committed. Sprinting after leaving a roof cannot rescue a short jump.
 if(s.move!=='jump'&&s.move!=='wall')s.v+=clamp(target-s.v,-3*dt,6.9*dt)
 s.speed=s.v*3.6;s.peakV=Math.max(s.peakV,s.speed)
 const before=s.d
 s.d+=dt*s.v;s.steps+=dt*(1.62+.216*s.v)
 const u=s.t-s.since
 if(s.move!=='wall'){
   const steerV=clamp(steer,-1,1)*(s.move==='jump'?2.45:5.15)
   s.vx+=(steerV-s.vx)*dt*13
   s.x=clamp(s.x+dt*s.vx,-3.12,3.12)
   // Support the feet on the narrow shelf until the full roof begins.
   const prev=s.site.obstacles[s.i-1]
   if(prev?.kind==='pad'&&s.d<prev.end+4.5&&s.move!=='jump')
     s.x=clamp(s.x,prev.target-prev.radius,prev.target+prev.radius)
 }
 if(s.move==='jump'){
   s.y+=s.vy*dt-gravity*dt*dt/2;s.vy-=gravity*dt
   const crossed=o?.hole&&s.d>=o.d
   if(crossed&&o.drop&&pressS&&toLand(s)<=rollWindow(s))s.armed=true
   if(crossed&&o.kind==='wall')return fail(s,'先贴近标记侧，在橙色提示亮起后蹬墙')
   if(s.y<=-(crossed?o.drop:0)){
     if(crossed)touchdown(s,o)
     else{s.y=s.vy=0;s.land=s.t;start(s,'run');s.event='land'}
   }
 }else if(s.move==='wall'){
   const f=smooth(0,.31,u),kick=Math.max(0,u-.91)
   s.x=lerp(s.takeX,o.side*3.41,f)-o.side*2.7*kick
   s.y=1.14*smooth(0,.44,u)+kick*(2.73-gravity*kick*.5)
   s.vx=kick?-o.side*2.7:0
   if(s.y<=0&&kick)touchdown(s,o)
 }else if(s.move==='vault'){
   const peak=o.d+.26
   const p=s.d<peak?(s.d-s.takeD)/(peak-s.takeD):1+(s.d-peak)/2.62
   s.y=.64*Math.sin(Math.PI*.5*clamp(p,0,2))
   if(p>=2){
     const precise=s.takeD>=o.d-3.6&&s.takeD<=o.d-1.7
     s.y=0;s.land=s.t;start(s,'run');clear(s,precise)
   }
 }
 if(s.move==='miss')return
 if(o&&current(s)===o){
   if(o.hole){
     if(s.d>=o.d&&(s.move==='run'||s.move==='slide')){
       s.edge+=dt
       if(s.edge>[0,.082,.06,.042][s.site.rank])return fail(s,'错过边缘，在橙色提示亮起时起跳')
     }
   }else if(s.d>=o.d-.18&&before<=o.end+.18){
     if(o.kind==='pass'&&!onSide(s,o))return fail(s,'沿箭头移到'+(o.side===1?'右':'左')+'侧通道')
     if(o.kind==='load'&&Math.abs(s.x-loadX(o,s.t))<2.55)return fail(s,'碰到移动吊箱，提前移到空隙一侧')
     if(o.kind==='slide'&&s.slide<.58){
       const reason=s.slideGate!==s.i?'未起滑 · 到青线按住 S':
         s.slideEnd||'起滑太晚 · 在青线前准备按 S'
       const detail=s.slideGate===s.i?' · 按下 '+s.slideAt.toFixed(2)+' / '+(s.releaseAt?'松开 '+s.releaseAt.toFixed(2):'未松开')+' / 撞梁 '+s.t.toFixed(2)+' s':''
       return fail(s,reason+detail)
     }
     if(o.kind==='vault'&&s.move!=='vault'&&s.y<.91)return fail(s,
       s.move==='jump'?(s.takeD<o.d-4.65?'起跳太早 · 靠近橙线再翻越':'起跳太晚 · 提前按空格'):'未翻越 · 在橙线处按空格')
     if(s.d>o.end+.18&&s.move!=='vault'){
       clear(s,o.kind==='pass'?s.x*o.side>=1.72:o.kind==='load'?Math.abs(s.x-loadX(o,s.t))>=2.95:
         o.kind==='slide'?s.takeD>=o.d-3.65:s.takeD>=o.d-3.6)
     }
   }
 }
 if(s.d>=s.site.length&&s.i===s.site.obstacles.length){
   s.d=s.site.length;s.end=true;s.won=true;s.event='finish'
 }
}
export function runScore(s){
 const score=classic.runScore(s)
 if(!s.site.version)return score
 const precision=s.perfect/s.site.obstacles.length
 if(score.grade==='S'&&(s.hard||precision<.8))score.grade='A'
 return {...score,version:2,rolls:s.rolls,hard:s.hard}
}
