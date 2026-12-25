import {score,lerp} from './physics.js'
import {position} from './f1/circuits.js'

// Every stamp requires finishing the course AND demonstrating its core skill.
const tasks={
 0:['起跳 ≥ 240 分，翻转至少一周，姿态 ≥ 150 分',(s,r)=>r.launch>=240&&s.flip>=1&&r.form>=150],
 1:['穿过至少八成光环，手动开伞着陆',s=>s.hit>=s.site.gates.length*.8&&s.opened&&!s.auto],
 2:['交替翻滚达标，手动开伞并拉刹着陆',s=>s.chain>=s.site.goal&&s.opened&&!s.auto&&s.brake],
 3:['全程无失误、无重落地',s=>!s.faults&&!s.hard],
 4:['平稳落地和通过障碍均达到八成',s=>s.clean>=s.site.jumps.length*.8&&s.cleared>=s.site.gates.length*.8],
 5:['通过全部旗门，完成空中花式',s=>s.passed===s.site.gates.length&&s.tricks>0],
 6:['零碰撞，登上领奖台',s=>!s.faults&&s.rank<=3],
 7:['穿过全部浪管，命中至少一处转向点',s=>s.tubes===s.site.tubes.length&&s.hits>0],
 9:['至少翻转一次，穿过八成浮门并夺冠',(s,r)=>s.flips&&s.hits>=s.site.gates.length*.8&&r.first],
 10:['无碰撞、无漏标，稳过八成横浪',s=>!s.hits&&!s.miss&&s.saved>=s.site.fronts.length*.8],
 11:['在目标时间内走完，平衡 ≥ 450 分',(s,r)=>s.t<=s.site.goal&&r.balance>=450]
}
export const mission=id=>tasks[id][0]
export const earns=(id,s,r)=>!!((id===0?r.points>=400:id<=2?s.landed:s.won)&&tasks[id][1](s,r))
export function snapshot(state){
 return state.rivals?{...state,rivals:state.rivals.map(r=>({...r}))}:{...state}
}

// Replay and live play observe the same physics transitions. A key identifies a
// course feature, even when a second attempt reaches it at a different time.
export class Review {
 constructor(id,track=false){
  this.id=id;this.events=[];this.attempts=[];this.prev={};this.corners={};this.splits=[]
  this.trace=track&&[3,4,5,6,9,10].includes(id)?[]:null
 }
 focus(){
  const fatal=this.events.findIndex(e=>e.fatal)
  if(fatal!==-1)return fatal
  if(this.id===4){
   const worst=this.events.reduce((a,b)=>b.loss>(a?.loss||0)?b:a,null)
   if(worst)return this.events.indexOf(worst)
  }
  return Math.max(0,this.events.findIndex(e=>e.bad))
 }
 read(s){
  const {prev:p,id}=this
  if(this.trace&&s.n%24===0){
   const pos=id===6?position(s.site,s.d,s.offset):s
   this.trace.push(Math.round(s.d*10),Math.round(pos.x*10),Math.round(((pos.y||0)+(s.floor||0))*10),Math.round((pos.z??-s.d)*10))
  }
  // A practice snapshot can contain a prior fault or an already opened chute.
  if(p.n!==undefined&&p.n!==s.n)this.observe(s,p)
  for(const k of counters)p[k]=s[k]
 }
 observe(s,p){
  const {id}=this
  const add=(key,label,bad,extra={},visible=true)=>{
   const e={n:s.n,at:s.d??-s.z,key,label,bad:!!bad,loss:0,...extra}
   this.attempts.push(e)
   if(visible)this.events.push(e)
   return e
  }
  if(id===0&&s.firstPull&&!p.firstPull){
   const error=Math.round(360*(s.pullTurns-s.flip)),form=score(s).form
   const deviation=s.flip?' · '+(error>0?'转过 ':error<0?'还差 ':'偏差 ')+Math.abs(error)+'°':''
   add('form','拉绳 · '+s.pullTurns.toFixed(2)+' 周'+deviation+' · 姿态 '+form+' 分',!s.flip||form<150,
    {lead:s.t,tip:!s.flip?'离台后按住空格翻转，接近一周时提前松开。':s.pullTuck>.45?'拉绳前松开展体。':Math.abs(error)<8?'回正精准，继续微调平衡。':error>0?'下次提前松开空格。':'下次稍晚松开空格。'})
  }
  if(id===1&&s.gate>p.gate){
   this.splits.push([s.splitTime,s.lostHeight])
   const fork=s.site.gates[s.gate-1].low
   const line=fork?(s.lowLine?'低位快线':'高位稳线')+' · 下降 '+Math.round(s.lostHeight)+' m':''
   const miss=s.hit===p.hit
   add('gate'+s.gate,miss?'漏过第 '+s.gate+' 个光环':line||'穿过第 '+s.gate+' 个光环',miss,{},miss||!!fork)
  }
  if((id===1||id===2)&&s.opened&&!p.opened){
   if(id===2&&!s.auto&&s.chain<s.site.goal){
    add('rolls','交替翻滚 '+s.chain+' / '+s.site.goal+' · 开伞前交替按 Q 和 E',true,{lead:10})
   }
   const unstable=s.unstable?' · 翻滚未结束':''
   add('open',(s.auto?'自动':'手动')+'开伞 · '+Math.round(s.openAt)+' m'+unstable,s.auto||s.unstable,{lead:4})
  }
  if((id===1||id===2)&&s.end){
   const crash=s.reason==='触及地形'||s.reason==='触及岩拱'||s.reason.startsWith('飞出')
   const landing=crash?'':' · 偏差 '+s.dist.toFixed(1)+' m'+(id===2?(s.brake?' · 已减速':' · 未减速'):'')
   add('landing',s.reason+landing,!s.landed||id===2&&!s.brake,{fatal:crash,lead:crash?5:9})
  }
  if(id===3){
   if(s.faults>p.faults)add('obstacle'+s.i,s.reason,true)
   else if(s.i>p.i){
    const hard=s.event==='impact',checkpoint=s.site.checks?.[s.section+1]?.i===s.i
    add('obstacle'+p.i,hard?'重落地 · 落地前按 S 翻滚':'通过第 '+s.i+' 处障碍'+(s.event==='roll'?' · 翻滚卸力':''),hard,{},hard||checkpoint||s.i===s.site.obstacles.length)
   }
  }
  if(id===4){
   if(s.jumps>p.jumps){
    const bad=s.clean===p.clean,loss=Math.max(0,Math.round(3.6*(p.v-s.v)))
    const label=s.faults>p.faults?'飞坡落地失衡':s.note
    add('jump'+s.next,'第 '+s.next+' 坡 · '+label+(bad?' · 损失 '+loss+' km/h':''),bad,{loss})
   }else if(s.faults>p.faults)add('',s.note,true)
  }
  if(id===5||id===9){
   if(s.gate>p.gate){
    const miss=id===5?s.passed===p.passed:s.hits===p.hits
    const gate=s.site.gates[s.gate-1]
    const dx=id===5?s.offset-gate[1]:s.x-gate.x
    const tip=miss?(id===5&&s.reset?'先稳住落地，再对准下一道旗门。':
      '过门时偏'+(dx>0?'右 ':'左 ')+Math.abs(dx).toFixed(1)+' m，提前按 '+(dx>0?'A 向左':'D 向右')+' 修正。'):''
    add('gate'+s.gate,(miss?'漏过':'通过')+'第 '+s.gate+(id===5?' 道旗门':' 道浮门'),miss,{tip},miss)
   }
   if(id===5){
    if(s.faults>p.faults)add('',s.note,true)
    else if(s.tricks>p.tricks)add('trick'+s.next,s.note,false)
   }else if(s.air===0&&p.air>0){
    const bad=s.bails>p.bails,flip=s.flips>p.flips
    add('wave'+s.next,'第 '+s.next+' 浪 · '+(bad?s.note:flip?'翻转落水成功':'直跳落水'),bad,{flip})
   }
  }
  if(id===6){
   const lap=s.first?2:1,key=lap+'-'+s.corner
   if(s.corner&&s.entryAt!==p.entryAt){
    this.corners[key]={speed:s.entrySpeed,brake:s.brakeGap}
    const title='第 '+lap+' 圈 T'+s.corner
    const detail=(s.brakeGap?'弯前 '+s.brakeGap+' m 制动':'未提前制动')+' · 入弯 '+s.entrySpeed+' km/h'
    this.turn=add('turn'+key,title+' · '+detail,s.entrySpeed>s.targetSpeed+10,
     {title,lead:4,speed:s.entrySpeed,target:s.targetSpeed,contacts:0,exitD:(lap-1)*s.site.lap+s.site.turns[s.corner-1].end})
   }
   if(s.exitAt&&s.exitAt!==p.exitAt){
    if(this.corners[key])this.corners[key].exit=s.exitSpeed
    if(this.turn)this.turn.exit=s.exitSpeed
    this.turn=null
   }
   if(s.faults>p.faults){
    if(this.turn){
     const e=this.turn
     e.bad=true;e.contacts++
     e.label=e.title+' · 入弯 '+e.speed+' / 参考 '+e.target+' km/h · 碰撞 '+e.contacts+' 次'
    }else add('',s.note||'碰撞',true)
   }
  }
  if(id===7){
   if(s.mark>p.mark){
    const miss=s.hits===p.hits
    add('mark'+s.mark,(miss?'错过':'命中')+'第 '+s.mark+' 个转向点',miss,{},miss)
   }
   if(s.exit>p.exit){
    const tube=s.site.tubes[p.exit],miss=s.tubes===p.tubes
    add('tube'+s.exit,(miss?'擦过':'穿过')+'第 '+s.exit+' 段浪管',miss,{lead:Math.min(10,2+(tube[1]-tube[0])/s.site.pace)})
   }
   if(s.wipe&&!p.wipe){
    const tube=s.inside?s.site.tubes[s.exit]:null
    add(tube?'tube'+(s.exit+1):'',s.reason+' · '+Math.floor(s.d)+' m',true,
      {fatal:true,lead:tube?Math.min(10,Math.max(3,1.6+(s.d-tube[0])/s.site.pace)):3})
   }
  }
  if(id===10){
   if(s.forkAt&&!p.forkAt)add('fork','礁区分流 · 左急流，右背风',false,{at:150})
   if(s.split&&!p.split){
    const fork=this.events.find(e=>e.key==='fork')
    if(fork){
     fork.split=s.split
     fork.label='礁区分流 · '+s.split.time.toFixed(2)+' s · 体力变化 '+Math.round(s.split.energy)+'%'
    }
   }
   if(s.front>p.front){
    const miss=s.saved===p.saved
    add('front'+s.front,'第 '+s.front+' 道横浪 · '+(miss?'横浪打偏':'压桨稳艇'),miss)
   }
   if(s.gate>p.gate){
    const miss=s.miss>p.miss
    add('gate'+s.gate,(miss?'漏过':'通过')+'第 '+s.gate+' 道浮标',miss,{},miss)
   }
   if(s.hits>p.hits)add('',s.note,true)
  }
  if(id===11){
   if(s.alarm>.1&&p.alarm<=.1)add('','重心失稳 · '+s.d.toFixed(1)+' m',true)
   if(s.next>p.next)add('gust'+s.next,'通过第 '+s.next+' 段强风',false,{lead:7})
   if(s.end&&!s.won&&s.reason==='失去平衡')add('','失去平衡 · '+s.d.toFixed(1)+' m',true,{fatal:true,lead:4})
  }
 }
}
const counters='n v entryAt exitAt faults jumps clean bails miss hits front saved hit gate passed wipe mark alarm opened firstPull flips i tricks next exit tubes forkAt split air'.split(' ')
// Samples are stored as decimetres at 5 Hz. Compare at equal elapsed time,
// including stalls and checkpoint retries, without keeping extra input logs.
export function ghostAt(trace,s){
 const u=s.n/24,i=Math.floor(u)*4
 if(!trace||i+7>=trace.length)return null
 const sample=k=>lerp(trace[i+k],trace[i+k+4],u%1)*.1
 return {gap:s.d-sample(0),x:sample(1),y:sample(2),z:sample(3)}
}
