import {icon} from '../icons.js'
import {coverURL} from '../images.js'
import {breaks,surfScore,target} from './swell.js'
import {clamp} from '../physics.js'

const $=id=>document.getElementById(id)
function put(id,v){if($(id).textContent!==String(v))$(id).textContent=v}
export const surfButtons=[['surfUp','KeyA'],['surfDown','KeyD'],['surfLow','Space']]
export function mountSurf(){
 $('backdrop').insertAdjacentHTML('beforeend',breaks.map(s=>'<img data-src="surf/'+s.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="surfHUD">
  <div id="surfWash"></div>
  <div id="surfRoute"><strong id="surfDist"></strong> <span id="surfLength"></span><div id="surfTrace"></div></div>
  <div id="surfCall"></div>
  <div id="surfSpeedo"><strong id="surfSpeed"></strong> km/h
    <div>${icon('waves')} 浪高 <b id="surfHeight"></b> m</div>
  </div>
  <div id="surfStats">穿管 <b id="surfCount"></b><div>切浪 <b id="surfHits"></b></div>
   <strong id="surfPoints"></strong> 分</div>
  <div id="surfHelp" class="lower">
   <div id="surfCue"></div>
   <div id="surfLane"><i></i><b></b></div>
   <div class="controls"><button id="surfUp">A</button>上浪壁<button id="surfDown">D</button>下浪底<button id="surfLow">空格</button>按住压低</div>
  </div>
 </div>`)
}
export function surfHome(){
 put('discipline','BIG WAVE SURFING');put('sportTitle','巨浪冲浪');put('siteLabel','选择浪点')
 put('heightLabel','最大浪高');put('midLabel','冲浪距离');put('midUnit','m')
 $('heightLabel').previousElementSibling.innerHTML=icon('waves')
 $('midLabel').previousElementSibling.innerHTML=icon('route')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('surf')+'</i>浪管数量'
 $('wind').nextElementSibling.textContent='段'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一个':'上一个')+'浪点'))
 $('sites').innerHTML=breaks.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('surf/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.height} m</small></button>`).join('')
}
export function pickBreak(site){
 put('height',site.height);put('fall',site.length);put('wind',site.tubes.length)
}
export const surfPause='轻按 A 上浪壁，D 下浪底。白针移入青色区后松开方向键。进浪管前按住空格压低身体，穿出后松开。'
export const surfGuide=`
 <div class="row"><div><kbd>空格</kbd> 起乘</div><span>自动俯冲，沿浪壁一路滑到终点</span></div>
 <div class="row"><div><kbd>A</kbd> 上浪壁　<kbd>D</kbd> 下浪底</div><span>也可轻按左右方向键，提前松开回正</span></div>
 <div class="row"><div>切浪加速</div><span>经过水面双箭头时，白针越靠近青区中心越好</span></div>
 <div class="row"><div>按住 <kbd>空格</kbd> 穿管</div><span>管内对准青色区，出管松开，以免滑向浪底</span></div>
 <div class="row"><div><kbd>C</kbd> 切换视角</div><span>拖动环顾　Esc 暂停　R 重试</span></div>
 <p>上方青色长条代表浪管，白点是切浪点。进入浪管后站起、偏离青色区或长时间贴近浪峰和浪底，都会失衡落水。红色预警出现时立即修正。</p>
 <p>距离占 300 分，切浪精度占 300 分，稳定穿管距离占 400 分。完成全程才刷新个人最佳。场地和动作均为游戏设定。</p>`
export function surfStart(site){
 put('action','起乘俯冲');put('readyHint','A 上浪壁　·　D 下浪底　·　进入浪管前按住空格')
 put('surfLength','/ '+site.length+' m')
 const pct=d=>100*d/site.length+'%'
 $('surfTrace').innerHTML='<b></b>'+site.tubes.map(([a,b])=>`<i style="left:${pct(a)};width:${pct(b-a)}"></i>`).join('')
  +site.marks.map(([d])=>`<em style="left:${pct(d)}"></em>`).join('')
}
function cue(s,g){
 if(s.wipe)return s.reason
 if(s.t<1.5)return '俯冲加速　·　准备切浪'
 if(s.tuck>.65&&!s.inside&&(!g?.low||g.gap>s.v*1.65))return '持续低姿会下滑 · 松空格，按 A 上切'
 if(s.lane>.88)return 'D　往下滑，远离浪峰　→'
 if(s.lane<.1)return '←　A　回到浪壁'
 if(!g)return '冲向终点　'+Math.ceil(s.site.length-s.d)+' m'
 const delta=g.lane-s.lane-s.turn*.26
 const move=Math.abs(delta)<g.width*.61?'保持路线':delta>0?'←  A 上浪壁':'D 下浪底  →'
 if(s.inside)return (s.tuck<.64?'按住空格压低身体':move+'　·　保持低姿')+'　'+Math.ceil(g.left)+' m'
 if(g.low&&g.gap<s.v*1.45)return (s.tuck<.64?'按住空格压低身体':move)+'　·　入管 '+Math.ceil(g.gap)+' m'
 return move+'　·　'+(g.low?'浪管':'切浪点')+' '+Math.ceil(g.gap)+' m'
}
export function surfHUD(s,mode){
 const {site,t,d,inside,wipe}=s,g=target(s)
 put('phase',mode==='ready'?'准备起乘':mode==='replay'?'精彩回放':wipe?'落水':inside?'浪管穿行':t<1.5?'俯冲':'浪壁滑行')
 put('surfSpeed',Math.round(s.speed));put('surfHeight',s.height.toFixed(1))
 put('surfDist',Math.floor(d));$('surfTrace').firstChild.style.width=100*d/site.length+'%'
 put('surfPoints',surfScore(s).points);put('surfCount',s.tubes+' / '+site.tubes.length);put('surfHits',s.hits+' / '+site.marks.length)
 put('surfCall',wipe?'落水':s.warning?'即将失衡':s.until>t?s.note:'')
 put('surfCue',cue(s,g))
 const lane=$('surfLane')
 lane.firstChild.style.left=100*(1-(g?.lane??.5)-(g?.width??.4))+'%'
 lane.firstChild.style.width=200*(g?.width??.4)+'%'
 lane.lastChild.style.left=100*(1-s.lane)+'%'
 $('surfHUD').classList.toggle('danger',!!s.warning)
 $('surfHUD').classList.toggle('duck',!!g?.low&&g.gap<s.v*1.45)
 $('surfWash').style.opacity=String(clamp(wipe?wipe*2.1:s.danger))
 $('surfWash').classList.toggle('under',!!wipe)
}
export function surfReport(s,personal,best){
 const {points,grade,ride,line,tube}=surfScore(s)
 const stats=[['冲浪距离',Math.floor(s.d),'m'],['最高速度',Math.round(s.peak),'km/h'],['成功切浪',s.hits+'/'+s.site.marks.length,''],['穿管时间',s.tubeTime.toFixed(1),'s']]
 const tip=s.won?'浪唇加速 '+s.highLine.toFixed(1)+' 秒。成功穿过 '+s.tubes+' / '+s.site.tubes.length+' 段浪管。'+(grade==='S'?'回放中按 C，换到第一人称重温穿管。':'经过双箭头时尽量对准青色区中心。'):
  s.reason==='滑出浪底'&&s.tuck>.65?'管外持续压低会滑向浪底。松开空格，按 A 上切，接近浪管再蹲下。':
  s.reason==='被浪头拍倒'?'在入管提示出现时按住空格，一直压低身体到浪管出口。':
  s.reason==='偏离浪管'?'压低身体后转向变慢。入管前先对准青色区，再用短按微调。':'接近浪峰时按 D，贴近浪底时按 A。松开按键后还会滑行一段。'
 return `<div class="total"><strong>${points}</strong><span>/ 1000<small>${personal?(best?'个人新纪录':'首次完赛'):best?'个人最佳  '+best:'完赛后记录最佳'}</small></span><em>${grade}</em></div>
 <div class="results">${stats.map(([n,v,u])=>`<div>${n}<strong>${v} <small>${u}</small></strong></div>`).join('')}</div>
 ${[['冲浪距离',ride,300],['切浪精度',line,300],['稳定穿管',tube,400]].map(([n,v,m])=>`<div class="row scoreline">${n}<div class="bar"><i style="width:${100*v/m}%"></i></div><b>${v}</b></div>`).join('')}<p>${tip}</p>`
}
