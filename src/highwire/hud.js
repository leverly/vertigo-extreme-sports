import {icon} from '../icons.js'
import {coverURL} from '../images.js'
import {clamp} from '../physics.js'
import {wires,wireScore,wireWarning} from './walk.js'

const $=id=>document.getElementById(id)
function put(id,text){if($(id).textContent!==String(text))$(id).textContent=text}
export const wireButtons=[['hwL','KeyA'],['hwR','KeyD'],['hwFast','KeyW'],['hwBrace','KeyS']]
export function mountWire(){
 $('backdrop').insertAdjacentHTML('beforeend',wires.map(s=>'<img data-src="highwire/'+s.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="hw">
  <div id="hwCross"><strong id="hwDistance"></strong> <span id="hwLength"></span><div id="hwLine"></div></div>
  <div id="hwGust"></div>
  <div id="hwLeft"><small>离地高度</small><strong id="hwHeight"></strong> m
   <small>剩余时间</small><strong id="hwClock"></strong> s</div>
  <div id="hwRight"><small id="hwDirection"></small><strong id="hwWind"></strong> m/s
   <small>步速</small><strong id="hwSpeed"></strong> m/s</div>
  <div id="hwHelp" class="lower">
    <div id="hwCue"></div>
    <div id="hwBalance"><i></i><b></b><span></span></div>
    <div class="controls"><button id="hwL" aria-label="向左调杆">A</button><button id="hwR" aria-label="向右调杆">D</button>调杆
     <button id="hwFast">W</button>快走<button id="hwBrace">S</button>收步</div>
  </div>
 </div>`)
}
export function wireHome(){
 put('discipline','HIGH WIRE');put('sportTitle','高空走钢丝')
 put('heightLabel','离地高度');put('midLabel','钢丝跨度');put('midUnit','m');put('siteLabel','选择路线')
 $('heightLabel').previousElementSibling.innerHTML=icon('height')
 $('midLabel').previousElementSibling.innerHTML=icon('wire')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('wind')+'</i>最大侧风'
 $('wind').nextElementSibling.textContent='m/s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一条':'上一条')+'路线'))
 $('sites').innerHTML=wires.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('highwire/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickWire(site){
 put('height',site.height);put('fall',site.length);put('wind',site.wind.toFixed(1))
 $('runInfo').firstChild.innerHTML='<path d="M0 7Q55 15 110 7" stroke="white" fill="none" stroke-width="1.5"/>'+
  site.gusts.map(([d])=>'<circle cx="'+(110*d/site.length)+'" cy="'+(7+16*d/site.length*(1-d/site.length))+'" r="3.5" fill="#ff6522"/>').join('')
 $('runInfo').lastChild.textContent=site.theme+'　·　'+site.gusts.length+' 处强风区　·　限时 '+site.limit+' s'
}
export const wirePause='A / D 左右调杆，白线移向青色区时松手。W 快走，S 收步稳住，松开继续走。收步时仍会计时。'
export function wireGuide(site){
 return `<div class="row"><div><kbd>空格</kbd> 上绳</div><span>自动迈步，抵达对岸平台</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 调杆</div><span>白线偏右轻按 A，偏左轻按 D</span></div>
 <div class="row"><div><kbd>W</kbd> 快走</div><span>步频提高，重心更易偏移</span></div>
 <div class="row"><div><kbd>S</kbd> 收步</div><span>双脚站稳，松开后继续走</span></div>
 <div class="row"><div><kbd>C</kbd> 切换镜头</div><span>拖动环顾　Esc 暂停　R 重来</span></div>
 <p>白线表示重心，小菱形预示惯性带来的偏移。让白线留在青色区，接近中心就松手。进度条上的橙点代表强风区，进入前可以松开 W。白线在红区停留过久或越出边界会失衡。</p>
 <p>在 ${site.limit} 秒内走完 ${site.length} 米才计入个人最佳。全程平衡占 550 分，速度占 250 分，距离占 200 分。用时不超过 ${site.goal} 秒且总分达到 960 分可得 S 级。仅供游戏体验。</p>`
}
export function wireStart(site){
 put('action','踏上钢丝')
 put('readyHint','自动迈步　·　A / D 调杆，让白线留在青色区　·　S 收步稳住')
 put('hwLength','/ '+site.length+' m')
 $('hwLine').innerHTML='<b></b>'+site.gusts.map(([d])=>'<i style="left:'+100*d/site.length+'%"></i>').join('')
}
export function wireHUD(s,mode){
 const {site,d,t,roll,wind,brace,fast,gust,next}=s
 const danger=wireWarning(s),zone=site.gusts[next]
 const ready=mode==='ready'
 put('phase',ready?'准备上绳':mode==='replay'?'精彩回放':s.end?s.reason:danger?(s.alarm?'重心失衡':'重心偏移'):brace>.4?'收步稳住':fast>.4?'加速前行':'平稳前行')
 put('hwDistance',d.toFixed(1));$('hwLine').firstChild.style.width=100*d/site.length+'%'
 put('hwHeight',s.height.toFixed(1));put('hwClock',Math.max(0,site.limit-t).toFixed(1))
 put('hwSpeed',s.speed.toFixed(2));put('hwWind',Math.abs(wind).toFixed(1))
 put('hwDirection',Math.abs(wind)<.1?'侧风':wind>0?'侧风　→':'←　侧风')
 put('hwGust',ready||!zone?'':Math.abs(gust)>.5?(wind>0?'强风向右  →':'←  强风向左'):
  zone[0]-d<=5&&zone[0]>d?'前方强风　·　减速':'')
 $('hw').classList.toggle('danger',danger)
 if(mode!=='fly')return
 const drift=roll+.39*s.rate+.075*s.pole+.018*wind
 const meter=$('hwBalance'),percent=value=>100*clamp(.5+.5*value/1.24)+'%'
 meter.querySelector('b').style.left=percent(roll)
 meter.querySelector('span').style.left=percent(drift)
 const advice=drift>.236?'←　轻按 A':drift<-.236?'轻按 D　→':Math.abs(s.pole)>.28?'松开调杆键':brace>.46?'已收步　·　松开 S 继续':'保持居中'
 put('hwCue',danger&&brace<.4?'按住 S 稳住　·　'+advice:advice)
}
export function wireReport(s,personal,previous){
 const {points,grade,crossing,balance,pace}=wireScore(s)
 const best=personal?(previous?'个人新纪录':'首次完赛')+(previous?'　+'+(points-previous):''):previous?'个人最佳 '+previous:'尚无有效成绩'
 const data=[['已走距离',s.d.toFixed(1),'m'],['用时',s.t.toFixed(2),'s'],['步数',Math.floor(s.steps),'步'],['居中距离占比',Math.round(100*s.steady/(s.d||1)),'%']]
 const tip=!s.won?s.reason==='挑战超时'?'收步也会计时，稳住后松开 S，趁风弱按 W 加快脚步。':'试着短按调杆键，菱形回到青色区就松开。遇到强风先按住 S。':
  s.t>s.site.goal?'风弱时按住 W，争取在 '+s.site.goal+' 秒内走完全程。':grade==='S'?'全程控制出色，试试用第一人称再走一遍。':'白线越靠近中心，平衡得分越高。'
 return `<div class="total"><strong>${points}</strong><span>${s.won?'/ 1000':'未上榜'}<small>${best}</small></span><em>${grade}</em></div>
 <div class="results">${data.map(([k,v,u])=>`<div>${k}<strong>${v} <small>${u}</small></strong></div>`).join('')}</div>
 ${[['全程平衡',balance,550],['速度',pace,250],['距离',crossing,200]].map(([k,v,max])=>`<div class="row scoreline">${k}<div class="bar"><i style="width:${100*v/max}%"></i></div><b>${v}</b></div>`).join('')}
 <p>${tip}</p>`
}
