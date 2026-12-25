import {openZone,projected} from './flight.js'
const $=id=>document.getElementById(id)
function put(id,text){
 if($(id).textContent!==text)$(id).textContent=text
}
export const flightGuide=`
 <div class="row"><div><kbd>空格</kbd> 开始滑翔</div><span>穿越橙色航环，靠近圆心分数更高</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 或 <kbd>←</kbd><kbd>→</kbd></div><span>左右倾转，松开后逐渐回正</span></div>
 <div class="row"><div><kbd>W</kbd> 俯冲　<kbd>S</kbd> 抬头</div><span>用上下方向键也能调节俯仰</span></div>
 <div class="row"><div><kbd>空格</kbd> 展开降落伞</div><span>高度尺绿色区内开伞得满分</span></div>
 <div class="row"><div><kbd>C</kbd> 切换镜头</div><span>Esc 暂停　R 重飞　F 全屏</span></div>
 <p>穿环占 600 分，开伞时机占 150 分，落点占 250 分。伞下的青色标记预测松开方向键后的落点，按 W 飞远些，按 S 缩短距离，用 A / D 对准靶心。落在最外圈内才算完成挑战。</p>
 <p>本游戏有低空自动开伞辅助。场景与参数为虚构设定，不能用于真实飞行。</p>`
export function flightReport(s,score){
 const {rings,landing,timing}=score
 const info=[['穿越航环',s.hit+'/'+s.site.gates.length,''],['最高速度',s.peakV.toFixed(0),'km/h'],['开伞高度',s.opened?s.openAt.toFixed(0):'—','m'],['落点偏差',s.opening>.96?s.miss.toFixed(1):'—','m']]
 const meters=[['穿环精度',rings,600],[s.auto?'辅助开伞':'开伞时机',timing,150],['着陆精度',landing,250]]
 const tip=s.reason==='触及岩拱'?'下一次先对准岩拱里的航环，提前松开转向键，避免惯性把你带出航线。':
  s.reason==='触及地形'?'提前向航环转弯，注意山脊。俯冲过多时，用 S 抬头修正。':
  !s.landed?'飞入绿色高度区按空格开伞。根据预计落点，按 W 延长滑行，按 S 缩短滑行。':
  s.auto?'在绿色高度区内按空格主动开伞，还能得到开伞时机分。':
  s.hit<s.site.gates.length?'接近航环时轻点方向键，留一点回正距离，试试穿过所有航环。':
  landing<190?'全环通过！伞下轻点 W / S 控制滑行距离，让落点更接近靶心。':'完成全环与定点着陆！点选高度曲线，回看转弯和开伞。'
 return {info,meters,tip}
}
export const wingButtons=[['port','KeyA'],['starboard','KeyD'],['down','KeyW'],['up','KeyS'],['deploy','Space']]
export function initInstruments(site){
 const wing=site.wing
 put('loadLabel',wing?'滑翔比':'过载');put('loadUnit',wing?'∶ 1':'G')
 put('timeLabel',wing?'飞行时间':'跳跃时间')
 put('altLabel',wing?'相对高度':'距水面')
 $('course').hidden=!wing
 if(!wing)return
 put('action','开始滑翔');put('readyHint','穿过橙色航环，进入绿色高度区后按空格开伞')
 $('ruler').style.setProperty('--green',100-10000/site.height+'%')
 $('ruler').style.setProperty('--band',2600/site.height+'%')
 $('gates').innerHTML=site.gates.map(()=>'<i></i>').join('')
}
const m=v=>Math.round(Math.abs(v))+' m'
const lateral=(v,tol)=>Math.abs(v)<tol?'航向居中':(v>0?'向右  D  ':'向左  A  ')+m(v)
export function instruments(s,mode,notice,expiry){
 const {site,gate,hit,t,y,z,x,opened,opening:f,wind}=s
 const main=site.gates[gate],low=main?.low
 const next=low&&x+s.vx*.8<0?low:main,range=site.length+z
 const ready=mode==='ready',replay=mode==='replay',green=y>=74&&y<=100
 const label=opened?(f<1?'伞衣展开':'定点着陆'):'翼装滑翔'
 put('phase',replay?'飞行回放':ready?'准备飞行':label)
 for(const [i,el] of Array.from($('gates').children).entries()){
  const state=i===gate&&!opened?'current':i<gate?(s.mask&(1<<i)?'hit':'miss'):''
  if(el.className!==state)el.className=state
 }
 put('pitchDown',opened?'加速':'俯冲');put('pitchUp',opened?'减速':'抬头')
 $('deploy').classList.toggle('go',!opened&&green)
 $('deploy').hidden=$('deployLabel').hidden=!!opened
 const windText='侧风  '+(wind>0?'→  ':'←  ')+Math.abs(wind).toFixed(1)+' m/s'
 let advice=windText,alert=false
 if(next&&!opened){
  const d=next.d+z
  put('checkpoint','航环  '+hit+' / '+site.gates.length+'　·　前方 '+m(d))
  const dx=next.x-x-(d/-s.vz)*wind-s.yaw*18,dy=next.y-y+d/3
  const threshold=next.r*.3
  if(low)advice='左下青环 · 俯冲抢速　/　右侧橙环 · 高位稳飞'
  put('steering',ready?windText:low&&d>135?'两环任选其一　·　'+windText:lateral(dx,threshold)+'　·　'+(Math.abs(dy)<threshold?'保持俯仰':dy>0?'抬头  S':'俯冲  W'))
 }else{
  put('checkpoint','着陆区　·　'+m(s.dist))
  const wx=(opened?.47:.65)*wind*y/(opened?5:9)
  put('steering',lateral(-x-wx,6)+'　·　'+(opened?'已穿 '+hit+' 环':windText))
 }
 if(opened){
   const error=range-projected(s)
   advice=f<1?(s.auto?'辅助开伞':'降落伞展开中'):Math.abs(error)<6?'预计纵向落点已对准':error>0?'预计落短 '+m(error)+'　按 W 加速':'预计飞过 '+m(error)+'　按 S 减速'
   if(range<0)advice='已越过靶心　按 S 减速'
 }else if(s.agl<58&&y>82){advice='接近地形　按 S 抬头，转向谷底';alert=true}
 else if(green||y<74){advice=green?'进入绿色区　按空格开伞':'立即按空格开伞';alert=true}
 else if(openZone(s))advice='接近开伞区　等待高度指针进入绿色区'
 else if(!next)advice='前往着陆区　留意右侧高度尺'
 put('advice',advice)
 $('advice').classList.toggle('alert',alert)
 put('toast',mode==='fly'&&t<expiry?notice:'')
}
