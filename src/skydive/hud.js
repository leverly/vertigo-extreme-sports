import {descend,forecast,flareHeight,optimum,limit,inBand} from './drop.js'
import {clamp} from '../physics.js'
const $=id=>document.getElementById(id)
const put=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value}
const meters=n=>Math.round(Math.abs(n))+' m'
export const spinKeys=[['rollLeft','KeyQ'],['rollRight','KeyE']]
export const skyGuide=`
 <div class="row"><div><kbd>空格</kbd> 跃出舱门</div><span>向橙色靶区靠近</span></div>
 <div class="row"><div><kbd>Q</kbd><kbd>E</kbd> 左右翻滚</div><span>交替完成整周翻滚，最高 200 分</span></div>
 <div class="row"><div><kbd>空格</kbd> 开伞</div><span>在绿色区平稳开伞，最高 200 分</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 左右修正</div><span>W 飞远些，S 飞近些，也可用方向键</span></div>
 <div class="row"><div><kbd>空格</kbd> 着陆减速</div><span>出现减速提示后按一次，最高 150 分</span></div>
 <p>靶心占 450 分。左下白点是松开方向键后的预计落点，展开伞衣后虚线标出持续向八个方向操伞的预计落点范围，按提示把点移到中心。预测假设在绿区中段开伞并在最后一次提示时减速。落在外圈内才计入个人最佳。</p>
 <p>C 切镜头　Esc 暂停　R 重试　M 静音　F 全屏。游戏有自动开伞辅助，场景和参数均为虚构，请勿照做。</p>`
export const skyPause='Q / E 交替翻滚，进入绿色高度区按空格开伞。A / D 左右修正，W 飞远些，S 飞近些。接近地面时按提示再按一次空格减速。'
export function skyStart(site){
 put('action','跃出舱门');put('readyHint','空中交替按 Q / E 翻滚，进入绿色高度区再按空格开伞')
 put('altLabel','距地高度');put('timeLabel','跳伞时间')
 $('course').hidden=false
 $('gates').innerHTML='<i></i>'.repeat(site.goal)
 prediction=reach=null
}
export function skyInput(s,code,queued,flash){
 if(code==='Space'){
   if(!s.opened&&s.y>limit)flash('等待高度尺进入绿色区',1.22)
   else if(s.opened&&s.y>flareHeight)flash('接近地面时再减速',1.14)
   else return 1
 }else if(!s.opened&&!s.trick&&queued!==1&&(code==='KeyQ'||code==='KeyE')){
   if(s.t<=.65)flash('离开机身后再翻滚',.85)
   else return code==='KeyQ'?-2:2
 }
 return queued
}
export function skyTick(s,a,b,event,sound,flash){
 const {chain,rolls,opened,brake,y}=s,green=inBand(s)
 descend(s,a,b,event)
 if(s.rolls>rolls){
   flash(chain===s.chain?'换一个方向翻滚':(s.lastDir>0?'右':'左')+'翻滚　360°',1.05)
   sound.tone(460,chain===s.chain?300:860,.12,.34)
 }
 if(!green&&inBand(s)&&!s.opened){
   sound.tone(740,925,.17,.26);sound.tone(925,1100,.15,.33,.17)
 }
 if(!opened&&s.opened){
   sound.tone(218,42,.68,1.52);sound.tone(92,37,.42,.54,.71)
   flash(s.auto?'辅助开伞':s.unstable?'翻滚中开伞':green?'精准开伞':'降落伞展开',1.42)
 }
 if(y>6&&s.y<=6)sound.tone(681,901,.19,.33)
 if(!brake&&s.brake)sound.tone(347,134,.14,.51)
}
let prediction,reach
export function skyHUD(s,mode,notice,expiry){
 const {site,t,y,wind,opening:f,opened,chain,brake}=s,goal=site.goal
 const ready=mode==='ready',play=mode==='fly',green=inBand(s)
 const phase=ready?'舱门待命':t<1.75?'离开直升机':!opened?s.trick?'空中翻滚':'自由落体':f<1?'伞衣展开':brake?'着陆减速':'操伞滑行'
 put('phase',mode==='replay'?'回放 · '+phase:phase)
 put('checkpoint',ready?'定点跳伞　·　靶区半径 '+meters(site.radius):opened?'距靶心　'+s.dist.toFixed(1)+' m':'交替翻滚　'+Math.min(chain,goal)+' / '+goal)
 $('gates').hidden=!!opened||ready
 for(const [i,el] of Array.from($('gates').children).entries()){
   const state=i<chain?'hit':i===chain?'current':''
   if(el.className!==state)el.className=state
 }
 const ruler=$('ruler')
 const scale=opened?Math.max(30,Math.min(s.openAt,y*1.4)):site.height
 ruler.firstElementChild.style.top=clamp(1-y/scale)*100+'%'
 ruler.style.setProperty('--green',(1-(opened?6:optimum+site.band)/scale)*100+'%')
 ruler.style.setProperty('--band',(opened?3:2*site.band)/scale*100+'%')
 const breeze='侧风  '+(wind>0?'→  ':'←  ')+Math.abs(wind).toFixed(1)+' m/s'
 put('steering',opened?'下降  '+(-s.vy).toFixed(1)+' m/s　·　'+breeze:breeze)
 $('skyMap').hidden=!play||t<1.75
 put('toast',play&&t<expiry?notice:'')
 if(!play)return
 $('spinCommands').hidden=!!opened
 put('pitchDown','前进');put('pitchUp','减速')
 put('deployLabel',opened?'着陆减速':'开伞')
 $('deploy').hidden=$('deployLabel').hidden=!!brake
 const active=opened?y<=6:green||y<optimum
 $('deploy').classList.toggle('go',active)
 $('rollLeft').classList.toggle('go',!s.trick&&s.lastDir===1&&chain<goal)
 $('rollRight').classList.toggle('go',!s.trick&&s.lastDir===-1&&chain<goal)
 // Recalculate at 15 Hz, separate from both the saved inputs and the 120 Hz flight.
 if(!prediction||s.n-prediction.n>=8||prediction.n>s.n)prediction={n:s.n,...forecast(s)}
 const {dx,dz,miss}=prediction
 // Sample the same descent model as the replay, including gusts and flare.
 if(f===1&&(!reach||s.n-reach.n>=40||s.n<reach.n)){
  const ends=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]].map(([a,b])=>forecast(s,a,b))
  reach={n:s.n,ends,extent:Math.max(...ends.map(p=>p.miss))}
 }
 const plot=$('reachPlot')
 plot.style.display=f===1?'block':'none'
 const d=Math.max(1.52*site.radius,miss*1.12,f===1?reach.extent*1.05:0)
 if(f===1)plot.firstElementChild.setAttribute('points',reach.ends.map(p=>(50-50*p.dx/d)+','+(50+50*p.dz/d)).join(' '))
 const dot=$('impactDot')
 dot.style.left=50-50*dx/d+'%';dot.style.top=50+50*dz/d+'%'
 $('landingRing').style.width=100*site.radius/d+'%'
 $('skyMap').classList.toggle('aligned',miss<=site.radius)
 put('deviation','预计偏差  '+miss.toFixed(1)+' m')
 const cues=[]
 if(Math.abs(dx)>2.5)cues.push((dx>0?'D 向右 ':'A 向左 ')+meters(dx))
 if(Math.abs(dz)>2.5)cues.push((dz>0?'W 前进 ':'S 减速 ')+meters(dz))
 const heading=cues.length?cues.join('　·　'):'已对准靶心　松开方向键'
 const seconds=y/Math.max(1,-s.vy)
 const short=f===1&&miss>site.radius&&reach.ends.every(p=>(p.dx*dx+p.dz*dz)/miss>site.radius+3)
 put('correction',opened?'预计 '+seconds.toFixed(1)+' s 后触地':'靶区半径 '+site.radius+' m')
 let cue=heading
 if(!opened){
   if(active)cue=green?'进入绿色区　按空格开伞':'立即按空格开伞'
   else if(y<optimum+site.band+154)cue='停止翻滚　准备开伞'
   else if(s.trick)cue='翻滚中　等待身体回正'
   else if(chain<goal)cue=s.lastDir?'按 '+(s.lastDir>0?'Q 向左':'E 向右')+' 翻滚一周':'按 Q 或 E 完成第一次翻滚'
   else cue='翻滚目标达成　·　'+heading
 }else if(f<1)cue='伞衣展开中'
 else if(brake)cue='正在减速　·　下降 '+(-s.vy).toFixed(1)+' m/s'
 else if(active)cue='按空格减速着陆'
 else if(short)cue='靶区难以到达　·　减小偏差，准备减速'
 else if(y<23)cue='即将着陆　准备减速'
 put('advice',cue)
 $('advice').classList.toggle('alert',active&&!brake)
}
export function skyReport(s,score){
 const {moves,timing,landing,brake}=score
 const info=[['最高速度',Math.round(s.peakV),'km/h'],['开伞高度',s.opened?Math.round(s.openAt):'—','m'],['落点偏差',s.y?'—':s.dist.toFixed(1),'m'],['着陆下降率',s.y?'—':s.impact.toFixed(1),'m/s']]
 const meters=[['交替翻滚',moves,200],[s.auto?'辅助开伞':'开伞时机',timing,200],['定点精度',landing,450],['着陆减速',brake,150]]
 const late=optimum-s.site.band-s.openAt
 const tip=s.opened&&late>0?(s.auto?'辅助开伞':'开伞偏晚')+'，已低于绿区下沿 '+Math.ceil(late)+' m。下次在 '+(optimum-s.site.band)+'–'+(optimum+s.site.band)+' m 按空格。':!s.landed?'看左下方的预计偏差，用方向键把白点移到靶心，松开按键保持。':
   s.unstable?'等翻滚完成、身体回正后再开伞。':brake<120?'接近地面时，等橙色减速提示亮起再按空格。':
   moves<200?'试试左右交替翻滚，连续同向翻滚不会增加动作分。':landing<380?'按提示轻点方向键修正风偏，白点越靠近中心越好。':'漂亮的定点着陆！点击高度曲线，回看开伞和最后的减速。'
 return {info,meters,tip}
}
