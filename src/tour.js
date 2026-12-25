import {kits} from './kit.js'

// Course identifiers are the existing passport keys. Keep their meaning
// stable so reordering an event cannot change a saved personal best.
export const cups=[
 ['初试锋芒','0-0','3-0','9-0'],
 ['顺风起航','1-0','5-0','10-0'],
 ['争分夺秒','2-0','6-0','7-0'],
 ['平衡之道','11-0','4-0','0-1'],
 ['热浪追逐','7-1','3-1','1-1'],
 ['逆流而上','10-1','5-1','2-1'],
 ['弯道较量','6-1','9-1','11-1'],
 ['极限腾跃','4-1','0-2','7-2'],
 ['穿针引线','1-2','6-2','10-2'],
 ['绝境突围','3-2','11-2','9-2'],
 ['巅峰对决','2-2','4-2','5-2']
].map(([name,...legs])=>({name,legs}))
export const courses=cups.flatMap(c=>c.legs)
export const dailyGoals=['完赛并达到 B 级','完赛并盖章','完赛并达到 A 级']
export const dayOf=(now=new Date())=>Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
export function daily(day=dayOf()){
 const legs=[[0,1,2,11],[3,4,5,6],[7,9,10]].map((ids,i)=>
  ids[(day*(i===1?3:1)+i)%ids.length]+'-'+((Math.floor(day/(4+i))+i)%3))
 const goals=legs.map((_,i)=>(i+day+Math.floor(day/7))%3)
 return {day,legs,goals,seed:day%97}
}
export function restoreTour(prefs){
 const prior=prefs.tour||{}
 const best={}
 for(const key of courses){
  const score=prior.best?.[key]
  if(Number.isInteger(score)&&score>=1&&score<=3)best[key]=score
  else if(prefs.stamps?.[key])best[key]=2
 }
 const days={}
 for(const day of Object.keys(prior.days||{}).filter(k=>/^\d{1,6}$/.test(k)).sort((a,b)=>b-a).slice(0,7)){
  days[day]=(prior.days[day]|0)&7
 }
 const t=prefs.tour={best,days}
 if(!canWear(t,prefs.kit))prefs.kit=0
 return t
}
export const total=t=>courses.reduce((n,key)=>n+(t.best[key]||0),0)
export const canWear=(t,i)=>Number.isInteger(i)&&!!kits[i]&&total(t)>=kits[i].need
export const medal=(id,s,r,stamp)=>{
 const valid=id===0?r.points>=400:id<=2?s.landed:s.won
 if(!valid)return 0
 if(stamp&&['S','A'].includes(r.grade))return 3
 return stamp||['S','A','B'].includes(r.grade)?2:1
}
export function recommend(t,start=0){
 const order=[...courses.slice(start),...courses.slice(0,start)]
 for(const stars of [1,2,3]){
  const key=order.find(k=>(t.best[k]||0)<stars)
  if(key)return key
 }
 return null
}
export function advanceTour(t,key,stars,grade,stamp,challenge){
 const before=total(t),previous=t.best[key]||0
 if(stars>previous)t.best[key]=stars
 const after=total(t)
 const unlock=kits.find(k=>before<k.need&&k.need<=after)
 let next=recommend(t,courses.indexOf(key)+1),hit=false
 if(challenge){
  const {day,legs,goals}=challenge,i=legs.indexOf(key)
  hit=!!stars&&i>=0&&[['A','B','S'].includes(grade),stamp,['A','S'].includes(grade)][goals[i]]
  const mask=t.days[day]=(t.days[day]||0)|(hit?1<<i:0)
  for(const d of Object.keys(t.days).sort((a,b)=>b-a).slice(7))delete t.days[d]
  next=legs.find((_,j)=>!(mask&1<<j))
 }
 return {stars,previous,gain:after-before,unlock,next,hit}
}
