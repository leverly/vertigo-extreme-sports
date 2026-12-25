import {coverURL} from '../images.js'
import {icon} from '../icons.js'
import {passages,channel,nextFront,braceZone,kayakScore} from './paddle.js'
const $=id=>document.getElementById(id)
function put(id,value){if($(id).textContent!==String(value))$(id).textContent=value}
export const kayakButtons=[['kayA','KeyA'],['kayD','KeyD'],['kayW','KeyW'],['kayS','KeyS'],['kaySpace','Space']]
export function mountKayak(){
 $('backdrop').insertAdjacentHTML('beforeend',passages.map(s=>'<img data-src="kayak/'+s.id+'.png" alt="">').join(''))
 $('hud').insertAdjacentHTML('beforeend',`<div id="kayHud">
  <div id="kayLeg"><strong id="kayDist"></strong> <span id="kayTotal"></span><div id="kayRail"></div></div>
  <div id="kayFeedback"></div>
  <div id="kayTarget"><b></b><svg viewBox="0 0 32 13"><path d="M1 1l15 6L31 1 16 12Z" fill="#ff6322" stroke="white"/></svg></div>
  <div id="kayData"><div><strong id="kaySpeed"></strong> km/h</div>
   <div id="kayPace"></div><div id="kayTank"><i></i></div>
   <div id="kayWind"></div><div id="kayClock"><strong id="kayTime"></strong> s</div><span id="kayLimit"></span>
  </div>
  <div id="kayChart">
   <span id="kayChecks"></span>
   <svg viewBox="0 0 148 167" role="img" aria-label="前方 90 米航道，橙线标出浮标，斜纹标出横浪，红点标出障碍">
    <path d="M0 38H148M0 74H148M0 110H148M37 0V167M74 0V167M111 0V167" stroke="#ffffff27" fill="none"/>
    <path id="kayPath" stroke="#42ebe53b" stroke-width="19" stroke-linejoin="round" fill="none"/>
    <path id="kayCenter" stroke="#9efcf2" stroke-dasharray="3 4" stroke-width="1.8" fill="none"/>
    <g id="kayMarks"></g>
    <path id="kayHere" d="M0 -10L6 6 0 3 -6 6Z" stroke="#033244" stroke-width="1.4" fill="white"/>
   </svg><span id="kayNext"></span>
  </div>
  <div class="lower" id="kayHelp">
   <div id="kayCue"></div>
   <div class="controls"><button id="kayA" aria-label="向左">A</button><button id="kayD" aria-label="向右">D</button>转向
    <button id="kayW">W</button>强划<button id="kayS">S</button>减速<button id="kaySpace">空格</button>压桨</div>
  </div>
 </div>`)
}
export function kayakHome(){
 put('sportTitle','海洋皮划艇');put('discipline','SEA KAYAKING')
 put('siteLabel','选择航线');put('heightLabel','航程');put('midLabel','浪高');put('midUnit','m')
 $('heightLabel').previousElementSibling.innerHTML=icon('route')
 $('midLabel').previousElementSibling.innerHTML=icon('waves')
 $('wind').previousElementSibling.innerHTML='<i>'+icon('wind')+'</i>阵风风速'
 $('wind').nextElementSibling.textContent='m/s'
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',i?'下一条航线':'上一条航线'))
 $('sites').innerHTML=passages.map((s,i)=>`<button class="site" data-id="${i}" data-action="site" style="--pic:url(${coverURL('kayak/'+s.id+'.png')})"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickPassage(site){
 const path=Array.from({length:111},(_,i)=>i+' '+(11-channel(site,i*site.length/110)*.48).toFixed(1))
 $('runInfo').firstChild.innerHTML='<path d="M'+path.join('L')+'" stroke="#ff7838" stroke-width="2.3" fill="none"/>'
 $('runInfo').lastChild.textContent=site.theme+'　·　'+site.line.length+' 道浮标　·　目标 '+site.goal+' 秒'
 put('height',site.length);put('fall',site.wave.toFixed(1));put('wind',site.wind)
}
export const kayakPause='自动巡航。A / D 转向，从两枚浮标之间通过。W 强划，松开恢复体力，S 减速。横浪提示变橙时点按空格压桨。'
export function kayakGuide(site){
 const detail=['阵风会推偏艇头，提前向上风侧修正。','贴着航道中线可以借到更快的水流。急弯前用 S 减速。','峡湾全长 1.8 公里，留体力穿过冰山间隙，直线段松开 W。'][site.rank-1]
 return `<div class="row"><div><kbd>空格</kbd> 起航</div><span>自动交替划桨，沿航线抵达绿标终点</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 转向</div><span>穿过成对浮标，提前松手防止转过头</span></div>
 <div class="row"><div><kbd>W</kbd> 强划　<kbd>S</kbd> 减速</div><span>松开 W 恢复体力，耗尽会掉速</span></div>
 <div class="row"><div><kbd>空格</kbd> 压桨</div><span>提示变橙时点按，借浪提速并恢复体力</span></div>
 <div class="row"><div><kbd>C</kbd> 切换视角</div><span>拖动环顾　Esc 暂停　R 重来</span></div>
 <p>右侧海图显示前方 90 米。红点是礁石或冰山，白色波纹是横浪。漏标、碰撞或偏航会自动回到航道，耗时 2.6 秒。</p>
 <p>${detail}限时 ${site.limit} 秒。在 ${site.goal} 秒内抵达、零失误且至少八成横浪压桨成功，可获 S 级。</p>`
}
export function kayakStart(site){
 put('action','起航');put('readyHint','穿过成对浮标　·　A / D 转向　·　橙色提示亮起时按空格压桨')
 put('kayTotal','/ '+site.length+' m');put('kayLimit','限时 '+site.limit+' s')
 $('kayRail').innerHTML='<b></b>'+site.line.map(([d])=>`<i style="left:${100*d/site.length}%"></i>`).join('')
}
function map(s){
 const {site,d}=s,x=u=>74+u*1.79,y=u=>149-(u-d)*1.6
 const path=[]
 for(let i=0;i<=90;i+=3){
  const u=Math.min(site.length,d+i)
  path.push(x(channel(site,u)).toFixed(1)+' '+y(u).toFixed(1))
  if(u===site.length)break
 }
 for(const id of ['kayPath','kayCenter'])$(id).setAttribute('d','M'+path.join('L'))
 $('kayHere').setAttribute('transform',`translate(${x(s.x)} 149) rotate(${s.yaw*57.3})`)
 const marks=[]
 if(site.rank===1&&!site.classic&&d>18&&d<150){
  for(const [c,col] of [[-7.5,'#41f9ac'],[-14.5,'#caecff']])
   marks.push(`<path stroke="${col}" stroke-width="6" d="M${x(c)} ${y(Math.max(d,108))}V${y(Math.min(d+90,150))}"/>`)
 }
 for(const [u,c] of site.line)if(u>d&&u<=d+90){
  marks.push(`<path stroke="${u===site.length?'#24ffe3':'#ff8029'}" stroke-width="4" d="M${x(c-site.width)} ${y(u)}H${x(c+site.width)}"/>`)
 }
 for(const u of site.fronts)if(u>d&&u<=d+90)marks.push(`<path fill="none" stroke="#e8faff" stroke-width="2" d="M${x(channel(site,u))-22} ${y(u)}q5-6 10 0t10 0t10 0t10 0"/>`)
 for(const r of site.rocks)if(r.d>d-4&&r.d<d+90)marks.push(`<circle fill="#fa6658" stroke="#fff6" cx="${x(r.x)}" cy="${y(r.d)}" r="${Math.max(3,r.r*1.65)}"/>`)
 $('kayMarks').innerHTML=marks.join('')
}
export function kayakHUD(s,mode,previous){
 const {site,t,d}=s,gate=site.line[s.gate],front=nextFront(s)-d
 const hot=braceZone(s)&&!s.braced&&!s.reset
 put('phase',mode==='ready'?'准备起航':mode==='replay'?'精彩回放':s.reset?'航道复位':site.theme)
 put('kayDist',Math.floor(d));$('kayRail').firstChild.style.width=100*d/site.length+'%'
 put('kayTime',s.t.toFixed(2));put('kaySpeed',Math.round(s.speed))
 put('kayWind',!t?'阵风　'+site.wind+' m/s':'侧风　'+(s.wind<0?'← ':'→ ')+Math.abs(s.wind).toFixed(1)+' m/s')
 put('kayPace',(!t?'待命':s.reset?'复位':s.braced?'稳艇':s.spent?'恢复':s.drive>0?'强划':s.drive<0?'减速':'巡航')+'　体力 '+Math.ceil(s.energy)+'%')
 $('kayTank').firstChild.style.width=s.energy+'%'
 $('kayTank').classList.toggle('low',s.energy<24)
 const split=s.split
 let status=''
 if(site.rank===1&&!site.classic&&d>=88&&d<150)status=s.lee>.45?'背风水域 · 节省体力':s.fastWater>.45?'急流带 · 借流冲刺':'左侧白浪抢速　·　右侧绿水省力'
 if(split&&t-s.splitAt<1.6){
  const sec=split.time-(previous?.time||0),energy=split.energy-(previous?.energy||0)
  status=(previous?'比上局 ':'礁段 ')+(sec>0&&previous?'+':'')+sec.toFixed(2)+' s · 体力 '+(energy>0?'+':'')+Math.round(energy)+'%'
 }
 put('kayFeedback',s.until>t?s.note:status)
 put('kayChecks','浮标　'+s.passed+' / '+site.line.length)
 put('kayNext',gate?(gate[0]===site.length?'终点':'下一道')+'　'+Math.ceil(gate[0]-d)+' m':'已抵达')
 $('kayTarget').firstChild.textContent=gate?'浮标 '+Math.ceil(gate[0]-d)+' m':''
 const error=channel(site,d+Math.min(12,Math.max(4,s.v*2)))-s.x-s.dx*.54
 const cue=s.reset?'复位后继续划行':hot?'横浪 '+Math.ceil(front)+' m　·　空格压桨':s.braced?'压桨中　·　保持航向':
  Math.abs(error)>site.width*.58?(error>0?'D　向右修正　→':'←　向左修正　A'):
  front<21?'横浪　'+Math.ceil(front)+' m　·　准备压桨':s.spent||s.energy<14?'松开 W　恢复体力':
  s.surge?'顺浪加速':s.drive>0?'强划中　·　松开 W 恢复体力':'自动巡航　·　按住 W 强划'
 put('kayCue',cue);$('kayHud').classList.toggle('hot',hot)
 map(s)
}
export function kayakReport(s,personal,best){
 const label=personal?(best?'个人新纪录':'首次完赛')+(best?'　快了 '+(best-s.t).toFixed(2)+' s':''):best?'个人最佳 '+best.toFixed(2)+' s':'尚未完赛'
 const {site}=s
 const data=[['航程',Math.floor(s.d)+' m'],['通过浮标',s.passed+' / '+site.line.length],['压桨成功',s.saved+' / '+site.fronts.length],['碰撞或偏航',s.hits],['漏标',s.miss]]
 const tip=!s.won?'松开 W 巡航时可以恢复体力，借浪加速能缩短用时。':s.miss||s.hits?'提前看海图，入弯时松开强划，沿虚线穿过两枚浮标。':s.saved<site.fronts.length?'白浪接近艇头时，等提示变橙再按空格。':'全程干净利落。下次可以尝试把体力留给最后一段冲刺。'
 return `<div class="total"><strong>${s.t.toFixed(2)}</strong><span>秒　目标 ${site.goal} s<small>${label}</small></span><em>${kayakScore(s).grade}</em></div>
 <div class="results">${data.map(([name,v])=>`<div>${name}<strong>${v}</strong></div>`).join('')}</div><p>${tip}</p>`
}
