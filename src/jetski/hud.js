import {coverURL} from '../images.js'
import {icon} from '../icons.js'
import {clamp} from '../physics.js'
import {seas,raceScore,inZone,tau,releaseMin,releaseMax} from './race.js'
const $=id=>document.getElementById(id)
function put(id,val){if($(id).textContent!==String(val))$(id).textContent=val}
export const jetButtons=[['jetL','KeyA'],['jetR','KeyD'],['jetGas','KeyW'],['jetBrake','KeyS'],['jetFlip','Space'],['jetFront','KeyQ']]
export function mountJet(){
 $('backdrop').insertAdjacentHTML('beforeend',seas.map(s=>'<img data-src="jetski/'+s.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="jetHUD">
  <div id="jetRoute">
   <div><b id="jetGap"></b><span id="jetMeters"></span></div>
   <div id="jetRail"><i></i><b></b></div>
  </div>
  <div id="jetNotice"></div>
  <section id="jetDash"><span id="jetDrive"></span>
   <div><strong id="jetSpeed"></strong> km/h</div>
   <div class="jetBar"><i id="jetPower"></i></div>
   <small>剩余时间</small><strong id="jetTime"></strong> s
  </section>
  <section id="jetScore"><span>穿门</span><strong id="jetGates"></strong><small>空翻落水</small><strong id="jetTricks"></strong></section>
  <div class="lower" id="jetHelp">
   <div id="jetPrompt"><span id="jetCue"></span>
    <div id="jetAim"><i></i><b></b></div>
   </div>
   <div class="controls">
    <button id="jetL">A</button><button id="jetR">D</button>转向
    <button id="jetGas">W</button>加速<button id="jetBrake">S</button>减速
    <button id="jetFlip">空格</button>后空翻<button id="jetFront">Q</button>前空翻
   </div>
  </div>
 </div>`)
}
export function jetHome(){
 put('discipline','FREESTYLE JET SKI');put('sportTitle','花式摩托艇')
 put('heightLabel','航线长度');put('midLabel','起跳浪峰');put('midUnit','处');put('siteLabel','选择海域')
 $('heightLabel').previousElementSibling.innerHTML=icon('route')
 $('midLabel').previousElementSibling.innerHTML=icon('waves')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('time')+'</i>挑战限时'
 $('wind').nextElementSibling.textContent='s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一片':'上一片')+'海域'))
 $('sites').innerHTML=seas.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('jetski/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickSea(site){
 $('runInfo').firstChild.innerHTML='<path d="M0 17'+site.waves.map(w=>' L'+(w.d/site.length*110-4)+' 17l4 -13 3 13').join('')+' H110" fill="none" stroke="#58ffe1" stroke-width="2"/>'
 $('runInfo').lastChild.textContent=site.theme+'　·　'+site.gates.length+' 道浮标门　·　双艇追逐'
 put('height',site.length);put('fall',site.waves.length);put('wind',site.limit)
}
export const jetPause='按住 W 追赶蓝艇，A / D 转向，S 减速。穿橙门加速，在青色浮标之间借浪腾空。按住空格后翻或 Q 前翻，指针进入绿色区就松键。'
export const jetGuide=`
 <div class="row"><div><kbd>W</kbd> 加速　<kbd>S</kbd> 减速</div><span>按 W 或空格出发，松油门滑行</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 转向</div><span>从两只橙色浮标之间通过，漏门掉速</span></div>
 <div class="row"><div><kbd>空格</kbd> 后翻　<kbd>Q</kbd> 前翻</div><span>在青色浪峰前按住，进入绿色区松开</span></div>
 <div class="row"><div><kbd>C</kbd> 镜头　<kbd>R</kbd> 重试</div><span>拖动环顾　Esc 暂停</span></div>
 <p>对准青色浮标间的浪峰，以至少 58 km/h 的前进速度冲上去。松键时机正确，艇身会转满一周并平稳落水，获得 2.7 秒加速。想稳住领先优势，也可以绕开浪峰。</p>
 <p>抢先冲线得 300 分，穿门和空翻分别占 300、400 分。限时内完赛才记个人最佳，达到 900 分获 S 级。</p>`
export function jetStart(site){
 put('action','出发')
 put('readyHint','W 加速追赶蓝艇　·　A / D 穿过橙门　·　浪峰前按住空格，进入绿区松开')
 $('jetRail').innerHTML='<i></i><b></b>'+site.waves.map(w=>'<em style="left:'+100*w.d/site.length+'%"></em>').join('')
}
function cue(s){
 const {d,site,air}=s,w=site.waves[s.next],g=site.gates[s.gate]
 const wave=w&&(!g||w.d<g.d),goal=wave?w:g
 const aim=$('jetAim'),range=aim.firstElementChild,pointer=aim.lastElementChild
 const degrees=Math.abs(s.spin)*360/tau
 const active=air&&s.flip&&!s.locked
 const green=active&&inZone(s)
 $('jetPrompt').classList.toggle('green',!!green)
 $('jetPrompt').classList.toggle('hot',!!(wave&&goal.d-d<32&&!air))
 aim.hidden=(!goal||!!air)&&!active
 if(active){
  range.style.left=releaseMin/4.5+'%';range.style.width=(releaseMax-releaseMin)/4.5+'%'
  pointer.style.left=clamp(degrees/450)*100+'%'
 }else if(goal){
  const width=wave?w.span:site.width
  range.style.left=(50-width*2)+'%';range.style.width=4*width+'%'
  pointer.style.left=clamp(50+(s.x-goal.x)*2,0,100)+'%'
 }
 if(s.reset)return '重新稳住艇身　·　按住 W 加速'
 if(air){
  if(active)return Math.floor(degrees)+'°　·　'+(green?'现在松开！':degrees<releaseMin?'保持按住，进入绿区松开':'翻转过度')
  if(s.locked)return s.omega===0?'已回正　·　准备落水':'注意落水角度'
  return s.air<.4?'按住空格后翻　或　Q 前翻':'直跳　·　准备落水'
 }
 if(s.v<16)return '按住 W 加速　·　追赶蓝艇'
 if(!goal)return '冲刺　·　距终点 '+Math.ceil(site.length-d)+' m'
 const dx=goal.x-s.x
 const turn=Math.abs(dx)<site.width*.68?'保持航向':dx<0?'←　A 向左':'D 向右　→'
 if(wave&&w.d-d<38&&Math.abs(dx)<w.span)return '按住空格后翻　·　进入绿区松开'
 return (wave?'青色浪峰':'橙色浮标门')+'　'+Math.ceil(goal.d-d)+' m　·　'+turn
}
export function jetHUD(s,mode){
 const {site,t,v,d}=s,gap=Math.round(d-s.rivalD)
 put('phase',mode==='ready'?'准备出发':mode==='replay'?'精彩回放':s.air?'腾空':'海上追逐')
 put('jetGap',s.rivalTime?'蓝艇已冲线':(gap<0?'落后蓝艇 ':'领先蓝艇 ')+Math.abs(gap)+' m')
 put('jetMeters',Math.floor(d)+' / '+site.length+' m')
 $('jetRail').firstElementChild.style.width=100*d/site.length+'%'
 $('jetRail').children[1].style.left=100*clamp(s.rivalD/site.length)+'%'
 put('jetDrive',s.air?'腾空 '+s.air.toFixed(1)+' s':s.boost>0?'加速 '+s.boost.toFixed(1)+' s':'实时速度')
 put('jetSpeed',Math.round(s.speed));$('jetPower').style.width=100*clamp(v/33.2)+'%'
 put('jetTime',Math.max(0,site.limit-t).toFixed(1))
 put('jetGates',s.hits+' / '+site.gates.length);put('jetTricks',s.flips+' / '+site.waves.length)
 put('jetNotice',s.until>t&&!s.air?s.note:'')
 if(mode==='fly')put('jetCue',cue(s))
}
export function jetReport(s,personal,previous){
 const {points,grade,chase,gates,style}=raceScore(s)
 const best=personal?(previous?'个人新纪录':'首次完赛'):s.won?'个人最佳 '+previous:'超时不计入最佳'
 const tip=s.bails?s.lastBail+'。在 '+releaseMin+'° 至 '+releaseMax+'° 之间松开，给艇身留出回正时间。':
  raceScore(s).first&&s.flips<s.site.waves.length?'已赢得追逐。下一局在青标间多完成一次空翻，争取更高的花式分。':
  s.hits<s.site.gates.length?'漏掉 '+(s.site.gates.length-s.hits)+' 道门。出浪后提前瞄准下一对橙标，保住穿门加速。':s.flips<s.site.waves.length?'对准青色浮标，加速冲上浪峰，落水加速有助于追上蓝艇。':'所有浪峰都成功翻转！回放里可以拖动时间条，慢看翻转和落水。'
 return `<div class="total"><strong>${points}</strong><span>/ 1000<small>${best}</small></span><em>${grade}</em></div>
 <div class="results"><div>用时<strong>${s.t.toFixed(2)} s</strong></div><div>极速<strong>${Math.round(s.peak)} km/h</strong></div><div>最大腾空高度<strong>${s.maxHeight.toFixed(1)} m</strong></div><div>失衡<strong>${s.bails} 次</strong></div></div>
 ${[['追逐',chase,300],['穿门 '+s.hits+' / '+s.site.gates.length,gates,300],['空翻 '+s.flips+' / '+s.site.waves.length,style,400]].map(([n,v,m])=>`<div class="row scoreline">${n}<div class="bar"><i style="width:${100*v/m}%"></i></div><b>${v}</b></div>`).join('')}
 <p>${tip}</p>`
}
