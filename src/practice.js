import {dt} from './physics.js'
import {gridTime} from './f1/race.js'

export const practiceTicks=Math.round(12/dt)
export const displayedTime=(n,id)=>Math.max(0,n*dt-(id===6?gridTime:0))
export function targetFor(events,start,live,selected){
 const group=events.filter(e=>e.n>start&&e.n<=start+practiceTicks)
 if(!live&&group.includes(selected))return selected
 if(live)group.reverse()
 return group.find(e=>e.fatal)||group.find(e=>e.bad)||group[0]
}

const verdict=(status,headline,detail)=>({status,headline,detail})
const unresolved=(at,s,goal='目标位置')=>{
 const left=Math.max(0,at-(s.d??-s.z))
 return verdict('pending','尚未到达'+goal,Number.isFinite(left)&&left>.01?'还差 '+left.toFixed(1)+' m。按 R 从同一位置再练。':'本段结束时还未完成该动作。')
}

// Do not award a clean attempt merely because the player stopped short.
// Compare the same feature by identity, never by the time or event ordinal.
export function practiceResult(target,base,s,review){
 const {events,attempts,id}=review
 const fatal=events.find(e=>e.fatal)
 const bad=events.filter(e=>e.bad)
 const failed=s.end&&(s.won===false||s.landed===false)
 if(fatal||failed){
  const reason=fatal?.label||s.reason||'挑战超时'
  const cue=id===7?({'被浪头拍倒':'入管前按住空格，出管再松手。','滑出浪底':'在管外松开空格，轻按 A 回到浪壁。','偏离浪管':'入管前先对准青区，压低后小幅修正。','卷入浪峰':'轻按 D 远离浪峰。'})[s.reason]:
   id===11?'提前轻点反向调杆，重心接近青区就松手。':id===2?'看落点预测，先把白点移回靶区。':''
  return verdict('miss',reason,cue||'本段提前结束，按 R 重练。')
 }
 if(!target){
  const distance=s.d-base.d
  return bad.length?verdict('miss',bad[0].label,'本段共记录 '+bad.length+' 处失误。'):
   verdict('neutral','自由练习',Number.isFinite(distance)?'本段净前进 '+distance.toFixed(1)+' m。':'本段练习了 '+(s.t-base.t).toFixed(1)+' 秒。')
 }
 const hit=target.key&&attempts.find(e=>e.key===target.key)
 const other=bad.find(e=>e!==hit)
 const extra=other?'另有失误 · '+other.label:''
 if(target.key==='rolls'){
  const ok=s.chain>=s.site.goal
  return verdict(ok?'done':'miss','交替翻滚 '+Math.min(s.chain,s.site.goal)+' / '+s.site.goal,ok?extra||'翻滚目标已完成。':'等身体回正后换方向，连续同向翻滚只计一次。')
 }
 if(target.key==='fork'){
  if(!s.split)return unresolved(target.at,s,'分流出口')
  const cost=Math.round(s.split.energy)
  const delta=s.split.time-target.split?.time
  const tip=target.split?(Math.abs(delta)<.005?'用时与原局相同。':'比原局'+(delta>0?'慢 ':'快 ')+Math.abs(delta).toFixed(2)+' s。'):'左侧急流抢速度，右侧背风留体力。'
  return verdict(bad.length?'miss':'done','通过分流 · '+s.split.time.toFixed(2)+' s · 体力 '+(cost>0?'+':'')+cost+'%',extra||tip)
 }
 if(target.exitD){
  if(!hit)return unresolved(target.at,s,target.title)
  if(hit.exit===undefined)return unresolved(target.exitD,s,target.title+' 出口')
  const delta=hit.speed-target.speed
  const detail='入弯 '+hit.speed+' km/h（'+(delta>0?'+':'')+delta+'） · 参考 '+hit.target+' · 出弯 '+hit.exit+' km/h'
  return verdict(hit.bad?'miss':'done',hit.title+' · '+(hit.contacts?'碰撞 '+hit.contacts+' 次':hit.bad?'入弯偏快':'无碰撞通过'),detail)
 }
 if(hit){
  let detail=hit.tip||extra
  if(target.key.startsWith('jump')&&target.loss){
   detail='落地损失 '+target.loss+' → '+hit.loss+' km/h。'+(hit.bad?'腾空后先松 W，车头过低轻点 S。':extra)
  }
  if(target.key.startsWith('wave')&&!hit.bad&&!hit.flip){
   return verdict('pending','已直跳落水，未完成翻转','对准青标按住空格或 Q，指针进绿区后松开。')
  }
  if(hit.key==='form'&&!s.flip)return verdict('pending','未完成一周 · '+hit.label,detail)
  return verdict(hit.bad?'miss':'done',hit.label,detail||(hit.bad?'按 R 重练这处动作。':'已完成本次目标。'))
 }
 if(target.key){
  if(other)return verdict('miss',other.label,'原定动作尚未完成。')
  return unresolved(target.at,s)
 }
 // A collision or loss of balance can disappear entirely on a better line.
 const point=s.d??-s.z
 if(bad.some(e=>e.at<=target.at+.1))return verdict('miss',bad[0].label,'未能干净通过原失误点。')
 if(point<target.at)return unresolved(target.at,s)
 return verdict('done','已通过原失误点 · '+target.at.toFixed(1)+' m',extra||'本次已避开该处失误。')
}

// Logs store effective controls, not physical keys. Convert each sport's
// compact input tuple to the default labels shown in its control guide.
export function replayInputs(id,actions){
 const changes=[]
 for(const [n,a,b,c,extra] of actions){
  const keys=[],side=id===7?-a:a
  if(side)keys.push(side<0?'A':'D')
  if(id===0||id===7){
   if(b)keys.push('空格')
  }else if(id===3){
   if(extra)keys.push('W')
   if(b)keys.push('S')
   if(c)keys.push('空格')
  }else{
   if(b)keys.push(b>0?'W':'S')
   if(c)keys.push(id===2&&Math.abs(c)===2?(c<0?'Q':'E'):id===9&&c<0?'Q':'空格')
   if(id===5&&extra)keys.push(extra<0?'Q':'E')
  }
  const label=keys.join(' + ')||'松键'
  if(changes.at(-1)?.label!==label)changes.push({n,label})
 }
 return changes
}

export function inputIndex(inputs,time){
 let lo=0,hi=inputs.length
 const tick=Math.floor(time/dt+1e-7)
 while(lo<hi){
  const mid=(lo+hi)>>1
  if(inputs[mid].n<=tick)lo=mid+1
  else hi=mid
 }
 return lo-1
}
