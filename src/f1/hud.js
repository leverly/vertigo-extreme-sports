import {icon} from '../icons.js'
import {coverURL} from '../images.js'
import {position,ahead,pace} from './circuits.js'
import {elapsed,gridTime,raceScore} from './race.js'
const $=id=>document.getElementById(id)
function put(id,v){if($(id).textContent!==String(v))$(id).textContent=v}
export const gpButtons=[['gpLeft','KeyA'],['gpRight','KeyD'],['gpGas','KeyW'],['gpBrake','KeyS'],['gpDeploy','Space']]
export function mountGP(sites){
 $('backdrop').insertAdjacentHTML('beforeend',sites.map(t=>'<img data-src="f1/'+t.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="gp">
  <div id="gpRush"></div>
  <div id="gpScore">
   <div><b id="gpRank"></b><small>/ 6</small><span>圈数　<b id="gpLap">1</b> / 2</span></div>
   <div id="gpClock"></div><div id="gpGap"></div>
  </div>
  <div id="gpCenter">
   <div id="gpLights"><i></i><i></i><i></i><i></i><i></i></div>
   <div id="gpCue"></div><div id="gpEvent"></div>
  </div>
  <div id="gpMap"><svg aria-label="赛道与赛车位置"></svg><div id="gpMeters"></div></div>
  <div id="gpDash">
   <div id="gpStatus"></div>
   <div id="gpRevs"><b></b></div>
   <div id="gpDisplay"><strong id="gpSpeed"></strong><small>KM/H</small><b id="gpGear"></b></div>
   <div id="gpPower">ERS <div><b></b></div><span id="gpCharge"></span></div>
  </div>
  <div class="lower" id="gpHelp"><div class="controls">
   <button id="gpLeft">A</button><button id="gpRight">D</button>转向
   <button id="gpGas">W</button>油门<button id="gpBrake">S</button>刹车
   <button id="gpDeploy">空格</button>加力
  </div></div>
 </div>`)
}
export function gpHome(sites){
 put('discipline','FORMULA  /  GRAND PRIX');put('sportTitle','F1 赛车')
 put('heightLabel','单圈长度');put('midLabel','每圈弯道');put('midUnit','个');put('siteLabel','选择赛道')
 $('heightLabel').previousElementSibling.innerHTML=icon('route')
 $('midLabel').previousElementSibling.innerHTML=icon('f1')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('time')+'</i>两圈目标'
 $('wind').nextElementSibling.textContent='s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一条':'上一条')+'赛道'))
 $('sites').innerHTML=sites.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('f1/'+s.id+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.lap} m</small></button>`).join('')
}
function map(site,svg,dots){
 const pts=Array.from({length:240},(_,i)=>position(site,i*site.lap/240))
 const xs=pts.map(p=>p.x),zs=pts.map(p=>p.z),x=Math.min(...xs),z=Math.min(...zs)
 svg.setAttribute('viewBox',[x-75,z-75,Math.max(...xs)-x+150,Math.max(...zs)-z+150].join(' '))
 const line=pts.map(p=>Math.round(p.x)+' '+Math.round(p.z)).join('L')
 svg.innerHTML=`<path d="M${line}Z" fill="none" stroke="${dots?'white':'#ff672c'}" stroke-width="${dots?21:42}"/>`+
 (dots?Array.from({length:6},(_,i)=>`<circle id="gpDot${i}" r="${i===5?41:27}" stroke="#031527" stroke-width="11" fill="${i===5?'#00ffcd':'#ff662c'}"/>`).join(''):'')
}
export function pickGP(site){
 map(site,$('runInfo').firstChild,false)
 $('runInfo').lastChild.textContent=site.theme+'　·　6 车争冠　·　2 圈冲刺'
 put('height',site.lap);put('fall',site.turns.length);put('wind',site.goal)
}
export const gpPause='W 给油，S 刹车，A / D 左右转向。弯前按红色走线减速。直道跟车吸尾流，移出车道后按住空格加力超车。'
export const gpGuide=`
 <div class="row"><div><kbd>W</kbd> 发车</div><span>按住油门，五盏红灯熄灭后起步</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 转向</div><span>轻点修正，入弯持续转向，出弯回正</span></div>
 <div class="row"><div><kbd>S</kbd> 刹车</div><span>箭头变红就减速，制动时回收电能</span></div>
 <div class="row"><div><kbd>W</kbd> + <kbd>空格</kbd></div><span>释放 ERS 电能，直道加力超车</span></div>
 <div class="row"><div><kbd>C</kbd> 镜头</div><span>拖动环顾　Esc 暂停　R 重来</span></div>
 <p>从第六位发车，两圈内争夺第一。低速时有辅助转向，高速过弯会向外侧滑。跟在前车后方能借尾流提速，靠近时提前变线。</p>
 <p>限时内完赛即可记录成绩。拿到冠军、没有碰撞且达到两圈目标可获 S 级。</p>`
export function gpStart(site){
 put('action','按住发车')
 put('readyHint','按住 W 起步　·　A / D 转向　·　S 刹车　·　空格加力')
 map(site,$('gpMap').querySelector('svg'),true)
}
export function gpHUD(s,mode,motion,previous){
 const {site,t,d,v}=s,ready=mode==='ready',lights=t<gridTime
 const {turn,gap}=ahead(site,d)
 const brake=v>pace(site,d+Math.min(v*.31,24))+1
 const color=brake?'brake':s.boost?'boost':''
 put('phase',ready?'准备发车':mode==='replay'?'精彩回放':'方程式冲刺赛')
 put('gpRank','P'+s.rank);put('gpLap',s.first?2:1)
 put('gpClock',elapsed(s).toFixed(2)+' s')
 const leader=Math.max(...s.rivals.map(r=>r.d)),delta=Math.round(Math.abs(leader-d))
 put('gpGap',ready?'限时 '+site.limit+' 秒':(s.rank===1?'领先 ':'距首位 ')+delta+' m')
 put('gpMeters','剩余　'+Math.ceil(site.length-d)+' m')
 const dots=[...s.rivals,s]
 dots.forEach((r,i)=>{
  const p=position(site,r.d);$('gpDot'+i).setAttribute('transform','translate('+p.x+' '+p.z+')')
 })
 $('gpLights').hidden=ready||!lights
 if(lights)Array.from($('gpLights').children).forEach((el,i)=>el.classList.toggle('on',t>=i*.39))
 const corner='T'+String(turn.num).padStart(2,'0')+'　'+(turn.dir>0?'右弯 →':'← 左弯')
 const cue=ready?'第 6 位发车　·　两圈争冠':lights?'按住 W　等待灯灭':v<6?'按住 W　加速':
  site.length-d<128?'冲线　'+Math.ceil(site.length-d)+' m':
  gap<250?(brake?'S 刹车　':'')+corner+'　'+(gap>0?Math.ceil(gap)+' m　':'')+Math.round(turn.v*3.6)+' km/h':
  s.boost?'ERS 加力':s.draft>.12?'尾流加速　·　准备变线':'直道　·　W + 空格加力'
 put('gpCue',cue)
 $('gpCue').className=color
 const ref=previous?.[(s.first?2:1)+'-'+turn.num]
 const exit=previous?.[(s.first?2:1)+'-'+s.corner]?.exit
 const change=s.exitSpeed-exit
 const last=exit&&t-s.exitAt<1.5?'T'+s.corner+' 出弯比上局 '+(change>0?'+':'')+change+' km/h':ref&&gap>0&&gap<260?'上局 · '+(ref.brake?'弯前 '+ref.brake+' m 刹车':'未提前刹车')+' · 入弯 '+ref.speed+' km/h':''
 put('gpEvent',s.until>t?s.note:!lights&&s.t<3.45?'GO !':last)
 put('gpSpeed',Math.round(s.speed));put('gpGear',s.gear)
 put('gpCharge',Math.round(s.ers)+'%')
 put('gpStatus',s.slip>.27?'推头　·　减速':s.boost?'ERS 加力':s.drive<0&&s.v>7?'制动回收':s.draft>.15?'尾流加速':Math.min(5,Math.abs(s.load)).toFixed(1)+' G')
 $('gpRevs').firstChild.style.width=s.rpm/135+'%'
 $('gpPower').querySelector('b').style.width=s.ers+'%'
 $('gpDash').className=color
 $('gpRush').style.opacity=motion?Math.min(1,s.impact+Math.max(.84*s.boostLens,(v-58)/82,0)):0
 $('gpRush').className=s.impact>.3?'crash':s.boost?'boost':''
}
export function gpReport(s,personal,previous){
 const {grade,time}=raceScore(s)
 const best=personal?(previous?'个人新纪录':'首次完赛')+(previous?'　−'+(previous-time).toFixed(2)+' s':''):previous?'最快 '+previous.toFixed(2)+' s':'尚未完赛'
 const data=[['第一圈',s.first?s.first.toFixed(2)+' s':'—'],['第二圈',s.won?(time-s.first).toFixed(2)+' s':'—'],['极速',Math.round(s.peak)+' km/h'],['碰撞',s.faults+' 次']]
 const tip=s.faults?'弯前看红色箭头提早刹车。超车时，先变线再释放电能。':s.rank!==1?'贴近前车吸尾流，在直道上配合 ERS 加力超车。':'比较两圈用时，试试在出弯时更早给油。'
 return `<div class="total"><strong>${time.toFixed(2)}</strong><span>秒　目标 ${s.site.goal} s<small>${best}</small></span><em>${grade}</em></div>
 <div class="results">${data.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')}</div>
 <p>${s.won?'第 '+s.rank+' 名完赛。':'已行驶 '+Math.floor(s.d)+' 米。'}${tip}</p>`
}
