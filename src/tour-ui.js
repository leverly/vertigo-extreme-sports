import {cups,courses,total,recommend,dailyGoals,canWear} from './tour.js'
import {kits} from './kit.js'
import {mission} from './training.js'
const stars=n=>'★'.repeat(n||0)+'☆'.repeat(3-(n||0))
const count=(t,c)=>c.legs.reduce((n,key)=>n+(t.best[key]||0),0)
const circle=(value)=>'<span class="stars">'+stars(value)+'</span>'
export function drawTour(t,kit,sites,names,tab,selected,challenge){
 const score=total(t),next=kits.find(k=>score<k.need),pick=recommend(t)
 const index=selected??Math.max(0,Math.floor(courses.indexOf(pick)/3))
 const cup=cups[index]
 const tabs='<div class="tourTabs">'+['巡回赛','今日三项','装备'].map((v,i)=>
  `<button data-action="tourTab" data-id="${i}" aria-pressed="${tab===i}">${v}</button>`).join('')+'</div>'
 const info=`<div class="tourTotal"><b>★ ${score} / 99</b><span>${next?'再拿 '+(next.need-score)+' 星解锁「'+next.name+'」':'已集齐全部配色'}</span></div>`
 if(tab===2)return tabs+info+'<div class="kits">'+kits.map((k,i)=>
   `<button data-action="equip" data-id="${i}" aria-pressed="${i===kit}" ${canWear(t,i)?'':'disabled'}><i style="--dye:#${k.color.toString(16).padStart(6,'0')}"></i><b>${k.name}</b><small>${kit===i?'✓ 已装备':canWear(t,i)?'装备':'★ '+k.need+' 解锁'}</small></button>`).join('')+'</div><p>配色用于下一场挑战的人物服装或载具。只改变外观，回放保留比赛当时的颜色。</p>'
 const today=tab===1,mask=t.days[challenge.day]||0
 const title=today?new Date(challenge.day*86400000).toISOString().slice(5,10).replace('-',' / ')+'　今日三项':String(index+1).padStart(2,'0')+'　'+cup.name
 const legs=today?challenge.legs:cup.legs
 const top=`<div class="cupLabel"><strong>${title}</strong><b>${today?legs.filter((_,i)=>mask&1<<i).length+' / 3':count(t,cup)+' / 9 ★'}</b></div>`
 const rows=legs.map((key,i)=>{
  const [id,n]=key.split('-').map(Number),has=t.best[key]||0
  let goal=has===3?'已满星 · 刷新个人纪录':has===2?'A 级并达成护照目标':has===1?'B 级或达成护照目标':id===0?'本跳至少 400 分':id<=2?'安全着陆':'完成全程'
  if(today)goal=dailyGoals[challenge.goals[i]]
  const done=today&&!!(mask&1<<i)
  return `<button data-action="tourRun" class="tourLeg" data-key="${key}" data-day="${today?challenge.day:''}">
  <span><b>${names[id]}</b> · ${sites[id][n].name}<small>${goal}</small>${goal.includes('护照')||goal.includes('盖章')?'<small>'+mission(id)+'</small>':''}</span>
  ${today?'<strong>'+(done?'✓ 完成':'挑战')+'</strong>':circle(has)} <i>›</i></button>`
 }).join('')
 if(today){
  const won=Array.from({length:7},(_,i)=>t.days[challenge.day-i]===7).filter(Boolean).length
  return tabs+top+rows+`<p>近七天全胜 ${won} 次。每天各选一项空中、陆地和水上运动。请从这里出发，达标可分次累计，重试保持相同风浪。按本地日期更新。</p>`
 }
 const nav=cups.map((c,i)=>`<button data-action="cup" data-id="${i}" aria-label="${c.name}" aria-pressed="${i===index}" class="${count(t,c)===9?'complete':''}">${i+1}</button>`).join('')
 return tabs+info+'<div class="cupNav">'+nav+'</div>'+top+rows+'<p>每站只取最高星。完赛得一星，B 级或盖章得两星，同场达到 A 级并盖章得三星。全部正式挑战均计入。</p>'
}
