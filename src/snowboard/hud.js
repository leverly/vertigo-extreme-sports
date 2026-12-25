import {icon} from '../icons.js'
import {coverURL} from '../images.js'
import {clamp} from '../physics.js'
import {slopes,alignable,angleError,clearanceSpeed,popWindow,snowScore} from './run.js'

const $=id=>document.getElementById(id)
const put=(id,v)=>{if($(id).textContent!==String(v))$(id).textContent=v}
export const snowButtons=[['sbLeft','KeyA'],['sbRight','KeyD'],['sbTuck','KeyW'],['sbBrake','KeyS'],['sbPop','Space'],['sbCCW','KeyQ'],['sbCW','KeyE']]
export function mountSnow(){
 $('backdrop').insertAdjacentHTML('beforeend',slopes.map(t=>'<img data-src="snowboard/'+t.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="sb">
  <div id="sbProgress"><strong id="sbDist"></strong> <span id="sbFinish"></span><div id="sbTrack"></div></div>
  <div id="sbFeedback"></div>
  <div id="sbSpeedo"><strong id="sbSpeed"></strong> km/h<div id="sbMeter"><i></i></div>
   <small>剩余时间</small><strong id="sbClock"></strong> s</div>
  <div id="sbScore"><small id="sbQuota">穿旗目标</small><strong id="sbFlags"></strong><span id="sbGoal"></span>
   <small id="sbCombo"></small><strong id="sbPoints"></strong> 分</div>
  <div class="lower" id="sbHelp">
   <div id="sbCue"><span id="sbText"></span><span id="sbRange"></span>
    <div id="sbAim"><i></i><b></b></div></div>
   <div class="controls"><button id="sbLeft">A</button><button id="sbRight">D</button>压刃
    <button id="sbTuck">W</button>加速<button id="sbBrake">S</button>减速
    <button id="sbPop">空格</button>起跳<button id="sbCCW">Q</button><button id="sbCW">E</button>空中转体</div>
  </div>
 </div>`)
}
export function snowHome(){
 put('discipline','SNOWBOARDING');put('sportTitle','单板滑雪')
 put('heightLabel','雪道长度');put('midLabel','跳台数量');put('midUnit','座');put('siteLabel','选择雪道')
 $('heightLabel').previousElementSibling.innerHTML=icon('route')
 $('midLabel').previousElementSibling.innerHTML=icon('board')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('time')+'</i>挑战限时'
 $('wind').nextElementSibling.textContent='s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一条':'上一条')+'雪道'))
 $('sites').innerHTML=slopes.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('snowboard/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickSlope(site){
 const trace=site.gates.map(([d,x])=>'L'+(110*d/site.length).toFixed(1)+' '+(11+1.75*x)).join('')
 $('runInfo').firstChild.innerHTML='<path d="M0 11'+trace+'L110 11" fill="none" stroke="#ff773c" stroke-width="2"/>'
 $('runInfo').lastChild.textContent=site.theme+'　·　落差 '+site.drop+' m　·　穿旗 '+site.quota+' / '+site.gates.length
 put('height',site.length);put('fall',site.lips.length);put('wind',site.limit)
}
export function snowStart(site){
 put('action','出发')
 put('readyHint','A / D 左右压刃　·　穿过 '+site.quota+' 道橙色旗门，'+site.limit+' 秒内冲线')
 put('sbFinish','/ '+site.length+' m')
 put('sbGoal',' / '+site.quota)
 $('sbTrack').innerHTML='<b></b>'+site.lips.map(l=>'<i style="left:'+100*l.d/site.length+'%"></i>').join('')
}
export const snowPause='A / D 压刃，W 收身加速，S 横刹。白线对准青色区穿旗。跳台前 15 米点按空格，腾空按住 Q 或 E 转体，接近整圈松开，顺坡落地。'
export function snowGuide(site){
 return `
 <div class="row"><div><kbd>空格</kbd> 出发</div><span>自动滑行，W 收身加速，S 横刹</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 左右压刃</div><span>白线落在青色区内即可穿旗</span></div>
 <div class="row"><div><kbd>空格</kbd> 压板起跳</div><span>青色跳台前 15 米点按，飞得更远</span></div>
 <div class="row"><div><kbd>Q</kbd><kbd>E</kbd> 空中转体</div><span>接近 360° 或 720° 时松开回正</span></div>
 <div class="row"><div><kbd>C</kbd> 切镜头</div><span>拖动环顾　Esc 暂停　R 重来</span></div>
 <p>${site.name}有 ${site.gates.length} 道橙色旗门。穿过至少 ${site.quota} 道并在 ${site.limit} 秒内冲线才能上榜。连续穿旗和落地可累积到双倍分数，漏旗或摔倒断连。跨冰裂谷前按住 W 提速，起跳提示变橙时点按空格。</p>
 <p>想拿 S 级，需在 ${site.goal} 秒内全穿旗、零摔倒，并在至少 ${Math.ceil(site.lips.length*.7)} 座跳台完成整圈转体。只在游戏中尝试。</p>`
}
function cue(s){
 const {site,d,offset,air}=s,gate=site.gates[s.gate],lip=site.lips[s.next]
 const remaining=lip?lip.d-d:Infinity
 const track=$('sbAim'),target=track.firstChild,needle=track.lastChild
 let text='',range='',status=''
 track.hidden=true
 if(s.reset){
  text=s.restart<d?'回到助滑段　·　按住 W 加速':'正在复位　·　计时继续'
  status='warn'
 }else if(air){
  const angle=Math.abs(s.spin)*180/Math.PI
  const close=angle>240&&Math.abs(s.omega)>.4&&Math.abs(angleError(s.spin+s.omega/13))<1.1
  range='离落地 '+s.airLeft.toFixed(1)+' s'
  if(alignable(s)&&angle>180&&!close){text=Math.round(angle/360)*360+'°　已收正';status='safe'}
  else if(angle>1||Math.abs(s.omega)>.2){
   text=Math.round(angle)+'°　'+(close?'松开回正':angleError(s.spin)*s.omega>0&&s.airLeft<.55?'反向修正':'继续转体')
   status=close?'safe':s.airLeft<.56?'warn':''
  }else text=s.airLeft>1.1?'按住 Q / E 转体　·　整圈松开':'顺坡落地'
  if(s.airLeft<.95&&alignable(s)&&gate&&Math.abs(gate[1]-offset)>site.gateRadius){
   text+=gate[1]>offset?'　·　下道旗门 →':'　·　下道旗门 ←'
  }
 }else if(Math.abs(offset)>site.width*.87){
  text=offset>0?'←　按 A 回到雪道':'按 D 回到雪道　→';status='warn'
 }else if(gate&&gate[0]-d<remaining){
  const err=gate[1]-offset
  track.hidden=false
  needle.style.left=100*clamp(.5+.5*offset/site.width)+'%'
  target.style.left=100*(.5+.5*(gate[1]-site.gateRadius)/site.width)+'%'
  target.style.width=100*site.gateRadius/site.width+'%'
  text=Math.abs(err)<=site.gateRadius?'已对准旗门':err>0?'D　向右穿旗 →':'← 向左穿旗　A'
  if(Math.abs(err)<=site.gateRadius)status='safe'
  range=Math.ceil(gate[0]-d)+' m'
 }else if(lip){
  range=Math.ceil(remaining)+' m'
  if(remaining<=popWindow){
   const slow=lip.gap&&s.speed<clearanceSpeed(site,lip,true)
   text=slow?(s.pop?'速度不足　·　W 加速':'W 加速　+　空格起跳'):s.pop?'已压板　·　准备腾空':'空格　压板起跳'
   status=slow?'warn':s.pop?'safe':'pop'
  }else{
   const min=lip.gap?clearanceSpeed(site,lip,true):0
   text=lip.gap?'裂谷 '+lip.gap+' m　·　'+(s.speed<min?'W 提速至 '+min+' km/h':'保持速度，准备起跳'):'青色跳台　·　准备按空格'
   if(s.speed<min)status='warn'
  }
 }else{text='W　冲刺终点';range=Math.ceil(site.length-d)+' m'}
 $('sbCue').className=status;put('sbText',text);put('sbRange',range)
}
export function snowHUD(s,mode){
 const {site,t,d}=s
 put('phase',mode==='ready'?'准备出发':mode==='replay'?'精彩回放':s.reset?'摔倒':s.air?'腾空 '+s.air.toFixed(2)+' s':s.brake>.6?'横刹':Math.abs(s.edge)>.3?'压刃回转':'自由滑降')
 put('sbSpeed',Math.round(s.speed));$('sbMeter').firstChild.style.width=100*clamp(s.speed/130)+'%'
 put('sbClock',Math.max(0,site.limit-t).toFixed(1))
 put('sbFlags',s.passed);put('sbPoints',s.points)
 put('sbGoal',s.passed>=site.quota?' / '+site.gates.length:' / '+site.quota)
 put('sbQuota',s.outOfReach?'已无法达标':s.passed>=site.quota?'穿旗达标':'穿旗目标')
 put('sbCombo',s.combo>1?'连击 × '+s.combo:'技巧分')
 put('sbDist',Math.floor(d));$('sbTrack').firstChild.style.width=100*d/site.length+'%'
 put('sbFeedback',t<s.until?s.note:'')
 $('sb').classList.toggle('fall',!!s.reset)
 $('sbFlags').classList.toggle('met',s.passed>=site.quota)
 if(mode==='fly')cue(s)
}
export function snowReport(s,personal,previous){
 const best=personal?(previous?'个人新纪录':'首次完赛')+(previous?'　+'+(s.points-previous):''):previous?'个人最佳 '+previous:'尚无有效成绩'
 const data=[['用时',s.t.toFixed(2),'s'],['极速',Math.round(s.peak),'km/h'],['穿旗',s.passed+'/'+s.site.gates.length,''],['最长腾空',s.bestAir.toFixed(2),'s'],['最大转体',s.biggest+'°','']]
 const tip=s.passed<s.site.quota?'还差 '+(s.site.quota-s.passed)+' 道旗门，接近青色区时提前松开方向键。':!s.won?'提前按 W 提速，青色跳台上点按空格飞越裂谷。':s.faults?'接近整圈时松开转体键，留点时间让雪板回正。':'在更高的跳台上试试 720°，保持连击能获得双倍分数。'
 return `<div class="total"><strong>${s.points}</strong><span>分　${s.won?'完赛':'未上榜'}<small>${best}</small></span><em>${snowScore(s).grade}</em></div>
 <div class="results">${data.map(([key,v,u])=>`<div>${key}<strong>${v} <small>${u}</small></strong></div>`).join('')}</div>
 <p>最高连击 ${s.bestCombo} 次，完成转体 ${s.tricks} 次，摔倒 ${s.faults} 次。${tip}</p>`
}
