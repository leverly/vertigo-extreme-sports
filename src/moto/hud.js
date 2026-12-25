import {icon} from '../icons.js'
import {coverURL} from '../images.js'
import {bend,center,elevation,rough,rideScore} from './ride.js'
const $=id=>document.getElementById(id)
const put=(id,value)=>{if($(id).textContent!==String(value))$(id).textContent=value}
export const motoButtons=[['mxL','KeyA'],['mxR','KeyD'],['mxGas','KeyW'],['mxBrake','KeyS'],['mxPop','Space']]
export function mountMoto(trails){
 $('backdrop').insertAdjacentHTML('beforeend',trails.map(t=>'<img data-src="moto/'+t.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="mx">
  <div id="mxProgress"><strong id="mxDist"></strong> <span id="mxFinish"></span><div id="mxRail"></div></div>
  <div id="mxReply"></div>
  <div id="mxGauge"><div><strong id="mxSpeed"></strong><span>km/h</span><b id="mxGear"></b></div>
   <div id="mxMeter"><i></i></div>
   <div id="mxSurface"></div>
   <strong id="mxTime"></strong> s<div id="mxLimit"></div>
  </div>
  <div id="mxNotes"><svg viewBox="0 0 130 180" aria-label="前方一百米路线">
   <path id="mxPath" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
   <path id="mxLine" stroke="#ff772d" stroke-width="4" fill="none" stroke-linecap="round"/>
   <g id="mxSigns"></g><path id="mxHere" fill="#44ffde" stroke="#06142a" stroke-width="2" d="M0 -10L8 8 0 5 -8 8Z"/>
  </svg><span id="mxChecks"></span></div>
  <div class="lower" id="mxHelp">
   <div id="mxCue"></div>
   <div class="controls"><button id="mxL">A</button><button id="mxR">D</button>转向
    <button id="mxGas">W</button><span id="mxForward">油门</span><button id="mxBrake">S</button><span id="mxBack">刹车</span>
    <button id="mxPop">空格</button>压簧起跳</div>
  </div>
 </div>`)
}
export function motoHome(sites){
 put('discipline','MOTOCROSS');put('sportTitle','越野摩托车')
 put('heightLabel','赛道长度');put('midLabel','飞坡数量');put('midUnit','处');put('siteLabel','选择赛道')
 $('heightLabel').previousElementSibling.innerHTML=icon('route')
 $('midLabel').previousElementSibling.innerHTML=icon('moto')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('time')+'</i>目标时间'
 $('wind').nextElementSibling.textContent='s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一条':'上一条')+'赛道'))
 $('sites').innerHTML=sites.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('moto/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickTrail(site){
 const profile=Array.from({length:111},(_,i)=>elevation(site,site.length*i/110))
 const high=Math.max(...profile),range=high-Math.min(...profile)
 const line=profile.map((v,i)=>i+' '+(2+(high-v)/range*18).toFixed(1)).join('L')
 $('runInfo').firstChild.innerHTML='<path d="M'+line+'" fill="none" stroke="#ff773c" stroke-width="2"/>'
 $('runInfo').lastChild.textContent=site.theme+'　·　'+site.surface+'路段　·　落差 '+site.drop+' m'
 put('height',site.length);put('fall',site.jumps.length);put('wind',site.goal)
}
export const motoPause='W 加速，S 刹车，A / D 转向。按箭头绕过路障，坡顶前 11 米可按空格压簧。空中松油门，轻按 S 抬头、W 压低，尽量让双轮同时着地。'
export const motoGuide=`
 <div class="row"><div><kbd>空格</kbd> 发车</div><span>也可按 W 发车，松开滑行，S 刹车</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 转向</div><span>入弯前减速，朝箭头方向绕过路障</span></div>
 <div class="row"><div><kbd>空格</kbd> 压簧</div><span>坡顶前 11 米点按，平稳落地可加速</span></div>
 <div class="row"><div><kbd>W</kbd><kbd>S</kbd> 空中调姿</div><span>W 压低车头，S 抬头，双轮贴坡落地</span></div>
 <div class="row"><div><kbd>C</kbd> 镜头</div><span>拖动环顾　Esc 暂停　R 重来</span></div>
 <p>右侧显示前方 100 米。青色横线是飞坡，橙色箭头指向路障的通行侧。冲出赛道、撞上路障或落地失衡会停车复位，计时继续。</p>
 <p>在限时内冲线即完赛。想拿 B，平稳落地和绕障都至少完成三分之一，用时不超过目标的 1.3 倍。达到目标时间、全程零失误且至少七成飞坡平稳落地可获 S 级。</p>`
export function motoStart(site){
 put('action','发车')
 put('readyHint','按住 W 加速　·　A / D 转向　·　S 刹车　·　限时 '+site.limit+' 秒')
 put('mxFinish','/ '+site.length+' m')
 $('mxRail').innerHTML='<b></b>'+site.checks.map(d=>'<i style="left:'+100*d/site.length+'%"></i>').join('')
}
function paceNotes(s){
 const {site,d}=s
 const x=u=>65+center(site,u)*1.86,y=u=>158-(u-d)*1.43
 const points=[]
 for(let i=0;i<=100;i+=4){
  const u=Math.min(site.length,d+i)
  points.push(x(u).toFixed(1)+' '+y(u).toFixed(1))
  if(u===site.length)break
 }
 for(const id of ['mxPath','mxLine'])$(id).setAttribute('d','M'+points.join('L'))
 $('mxHere').setAttribute('transform','translate('+(x(d)+s.offset*2.9)+' 158)')
 const signs=[]
 for(const u of site.jumps)if(u>=d&&u<d+100)signs.push(`<path stroke="#00fddc" stroke-width="5" d="M${x(u)-12} ${y(u)}h24"/>`)
 for(const [u,a] of site.gates)if(u>=d&&u<d+100)signs.push(`<path transform="translate(${x(u)} ${y(u)}) scale(${a} 1)" d="M-12 -4H0V-10L13 0 0 10V4H-12Z" fill="#ff6718" stroke="#fff" stroke-width="2"/>`)
 $('mxSigns').innerHTML=signs.join('')
}
function cue(s){
 const {site,d,air,speed,offset}=s,gate=site.gates[s.gate],gap=site.jumps[s.next]-d
 if(s.reset)return '按住 W 重新加速'
 if(air)return '腾空 '+air.toFixed(2)+' s　·　'+(s.pitch<-.27?'轻按 S 抬头':s.pitch>.3?'轻按 W 压低':'松开油门，准备落地')
 if(speed<10)return '按住 W 加速'
 if(Math.abs(offset)>site.width*.78)return offset>0?'←　A 远离右侧路肩':'D 远离左侧路肩　→'
 if(gap<=11)return s.boost?'已压簧　·　腾空后松开油门':'空格　压簧起跳'
 if(gate&&gate[0]-d<58&&!(gap<gate[0]-d)){
  return (gate[1]>0?'D　向右绕行　→':'←　向左绕行　A')+'　'+Math.ceil(gate[0]-d)+' m'
 }
 if(gap<52)return '飞坡　'+Math.ceil(gap)+' m　·　接近坡顶时按空格'
 const turn=bend(site,d+16)
 if(Math.abs(turn)>.011)return (turn>0?'右急弯　→':'←　左急弯')+'　·　入弯减速'
 if(rough(site,d))return site.surface+'路段　·　小幅转向'
 return site.length-d<95?'冲刺　·　终点 '+Math.ceil(site.length-d)+' m':'目标时间　'+site.goal+' s'
}
export function motoHUD(s,mode){
 const {site,t,d,air}=s
 put('phase',mode==='ready'?'准备发车':mode==='replay'?'精彩回放':s.reset?'复位中':air?'腾空':'越野计时赛')
 put('mxDist',Math.floor(d));$('mxRail').firstChild.style.width=100*d/site.length+'%'
 put('mxTime',t.toFixed(2));put('mxLimit','限时 '+site.limit+' s')
 put('mxSpeed',Math.round(s.speed));put('mxGear',s.gear)
 $('mxMeter').firstChild.style.width=Math.min(100,s.rpm/94)+'%'
 put('mxSurface',air?'腾空 '+air.toFixed(2)+' s':rough(site,d)?site.surface+' · 低抓地力':'硬土')
 put('mxChecks','计时点　'+s.sector+' / '+site.checks.length)
 put('mxReply',s.until>t?s.note:'')
 $('mx').classList.toggle('hit',!!s.reset)
 $('mx').classList.toggle('pop',!air&&site.jumps[s.next]-d<=11)
 put('mxCue',cue(s));put('mxForward',air?'压低':'油门');put('mxBack',air?'抬头':'刹车')
 paceNotes(s)
}
export function motoReport(s,personal,previous){
 const best=personal?(previous?'个人新纪录':'首次完赛')+(previous?'　−'+(previous-s.t).toFixed(2)+' s':''):previous?'最佳 '+previous.toFixed(2)+' s':'尚未完赛'
 const data=[['极速',Math.round(s.peak),'km/h'],['最长腾空',s.bestAir.toFixed(2),'s'],['平稳落地',s.clean+' / '+s.site.jumps.length,''],['顺利绕障',s.cleared+' / '+s.site.gates.length,''],['失误',s.faults,'次']]
 const tip=!s.clean&&s.jumps?'没有平稳落地。腾空先松 W，车头过低时轻点 S。评级 B 需平稳落地和绕障各完成至少三分之一。':s.cleared<s.site.gates.length?'在路障前提前变线，向箭头指向的一侧绕行。':s.clean<s.site.jumps.length?'腾空后松开油门，车头下沉时短按 S，平稳落地能保留速度。':'试着在坡顶前点按空格压簧，平稳落地后能获得短暂加速。'
 return `<div class="total"><strong>${s.t.toFixed(2)}</strong><span>秒　目标 ${s.site.goal} s<small>${best}</small></span><em>${rideScore(s).grade}</em></div>
 <div class="results">${data.map(([label,v,u])=>`<div>${label}<strong>${v} <small>${u}</small></strong></div>`).join('')}</div>
 <p>${s.won?'全程 '+s.site.length+' 米。':'已完成 '+Math.floor(s.d)+' 米。'}${tip}</p>`
}
