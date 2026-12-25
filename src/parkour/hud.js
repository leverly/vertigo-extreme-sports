import {vaultLast,current,windowSize,onSide,rollWindow,toLand,loadSide,jumpMargin,runScore} from './run.js'
import {icon} from '../icons.js'
import {coverURL} from '../images.js'
const $=id=>document.getElementById(id)
function put(id,text){if($(id).textContent!==String(text))$(id).textContent=text}
const covers=['rooftop','yard','spire']
export const parkButtons=[['runL','KeyA'],['runR','KeyD'],['runS','KeyS'],['runW','KeyW'],['runJump','Space']]
export function mountPark(){
 const div=document.createElement('div')
 div.id='cityCovers'
 div.innerHTML=covers.map(key=>'<img data-src="parkour/'+key+'.png" alt="">').join('')
 $('backdrop').after(div)
 document.querySelector('.metrics').insertAdjacentHTML('beforebegin','<div id="runInfo"><svg viewBox="0 0 110 22"></svg><span></span></div>')
 $('hud').insertAdjacentHTML('beforeend',`
 <div id="runHud">
   <div id="runProgress"><div><strong id="runMeters"></strong><span id="runGoal"></span></div>
    <div id="runTrack"><b></b></div><div id="runSector"></div>
   </div>
   <div id="runStats"><div>用时</div><strong id="runTime">0.00</strong><small> s</small>
    <div>速度</div><strong id="runSpeed">0</strong><small> km/h</small></div>
   <div id="runChain"><div>连续通过</div><strong id="chain">0</strong><div id="runCount"></div></div>
   <div id="runReply"></div>
   <div id="runHelp" class="lower">
     <div id="padAim"><i></i><b></b></div>
     <div id="runPrompt"><i id="runKey"></i><span id="runCue"></span><strong id="cueDist"></strong></div>
     <div class="controls"><button id="runL">A</button><button id="runR">D</button>移动
     <button id="runJump">空格</button>跳跃 / 翻越<button id="runS">S</button>滑铲 / 翻滚<button id="runW">W</button>冲刺</div>
   </div>
 </div>`)
}
export function parkHome(active,sites){
 document.body.classList.toggle('park',active)
 $('heightLabel').previousElementSibling.innerHTML=icon(active?'route':'height')
 const wind=$('wind')
 wind.previousElementSibling.innerHTML='<i>'+icon(active?'time':'wind')+'</i>'+(active?'目标时间':'侧风风速')
 wind.nextElementSibling.textContent=active?'s':'m/s'
 if(!active)return
 put('discipline','URBAN PARKOUR');put('sportTitle','城市跑酷')
 put('heightLabel','赛道长度');put('midLabel','障碍数量');put('midUnit','个');put('siteLabel','选择赛道')
 $('midLabel').previousElementSibling.innerHTML=icon('hurdle')
 document.querySelectorAll('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一条':'上一条')+'赛道'))
 $('sites').innerHTML=sites.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('parkour/'+covers[i]+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.length} m</small></button>`).join('')
}
export function pickCourse(site){
 const i=site.rank-1
 ;[...$('cityCovers').children].forEach((el,j)=>{
   if(i===j&&!el.hasAttribute('src'))el.src=coverURL(el.dataset.src)
   el.classList.toggle('shown',i===j)
 })
 const line=['M0 2']
 for(const o of site.obstacles)if(o.drop)line.push('H'+(o.d/site.length*110).toFixed(1)+'V'+(2-o.landing/site.totalDrop*18).toFixed(1))
 $('runInfo').firstChild.innerHTML='<path d="'+line.join(' ')+'H110" fill="none" stroke="#ff773c" stroke-width="2"/>'
 $('runInfo').lastChild.textContent=site.theme+'　下降 '+site.totalDrop+' m'
 put('height',site.length);put('fall',site.obstacles.length);put('wind',site.goal)
}
export const parkGuide=`
 <div class="row"><div><kbd>空格</kbd> 起跑</div><span>自动前进，长跳前按住 W 冲刺</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 横移</div><span>绕开吊箱，蹬墙前先贴近标记侧</span></div>
 <div class="row"><div><kbd>空格</kbd> 起跳</div><span>提示变橙时翻越、跨楼或蹬墙</span></div>
 <div class="row"><div><kbd>S</kbd> 滑铲</div><span>接近横梁时按下，穿过后松开</span></div>
 <div class="row"><div><kbd>S</kbd> 翻滚</div><span>飞降时等提示变青再按，落差 ≥ 6 m 必做</span></div>
 <div class="row"><div>窄台落点</div><span>让白线落在青色区，空中可左右微调</span></div>
 <div class="row"><div><kbd>Esc</kbd> 暂停</div><span>R 重来　C 镜头　M 静音　F 全屏</span></div>
 <p>失误退回本段起点，计时继续。达到目标时间、全程无失误和重落地、完美通过至少八成障碍可获 S 级。</p>`
export function parkStart(site){
 put('action','起跑')
 put('readyHint',site.version?site.theme+'　·　最大落差 '+site.maxDrop+' m　·　限时 '+site.limit+' 秒':'旧版赛道')
 put('runGoal',' / '+site.length+' m')
 $('runTrack').innerHTML='<b></b>'+(site.checks?.slice(1)??site.obstacles).map(o=>'<i style="left:'+100*o.d/site.length+'%"></i>').join('')
}
const names={jump:'腾空',run:'奔跑',wall:'蹬墙跑',vault:'撑手翻越',slide:'滑铲',miss:'重试'}
export function parkHUD(s,mode){
 const {t,d,speed,i,site,move}=s,o=current(s),left=o?o.d-d:site.length-d,miss=move==='miss'
 const rolling=t-s.rollAt<.52
 put('phase',mode==='ready'?'准备起跑':mode==='replay'?'精彩回放':rolling?'落地翻滚':names[move])
 put('runMeters',Math.floor(d));put('runTime',t.toFixed(2));put('runSpeed',Math.round(speed))
 put('chain',s.chain);put('runCount',i+' / '+site.obstacles.length+'  障碍')
 $('runTrack').firstChild.style.width=100*d/site.length+'%'
 $('runHud').classList.toggle('miss',miss)
 $('runHelp').hidden=mode!=='fly'
 const remaining=(site.limit??180)-t,cp=site.checks?.[s.section]
 put('runSector',cp?(s.section+1)+' / '+site.checks.length+'　'+cp.name+'　↓ '+Math.round(-s.floor-Math.min(0,s.y))+' / '+site.totalDrop+' m':'旧版赛道')
 let reply=''
 if(miss)reply=s.reason.split(' · 按下')[0]
 else if(t-s.resumeAt<.87)reply='返回检查点 · '+cp.name
 else if(t-s.impactAt<.94)reply='重落地 · 掉速断连'
 else if(t-s.rollAt<.69)reply='翻滚卸力  × '+s.chain
 else if(t-s.checkpointAt<.72)reply='检查点 · '+cp.name
 else if(s.lastClear&&t-s.lastClear<.66)reply=(s.clean?'完美通过':'成功通过')+'  × '+s.chain
 else if(remaining<20)reply='剩余 '+Math.ceil(remaining)+' 秒'
 put('runReply',reply)
 if(mode!=='fly')return
 const pad=o?.kind==='pad'
 $('padAim').hidden=!pad||miss
 if(pad){
   const aim=$('padAim')
   aim.firstChild.style.left=(50+(o.target-o.radius)*14)+'%'
   aim.firstChild.style.width=28*o.radius+'%'
   aim.lastChild.style.left=(50+s.x*14)+'%'
 }
 let key='',hint='冲向终点',active=false,cyan=false
 let dist=left>0?Math.ceil(left)+' m':''
 if(o){
   const {kind,drop}=o
   const side=kind==='load'?loadSide(s,o):o.side
   const direction=side>0?'右':'左'
   const offset=o.target-s.x
   active=left<=windowSize(s,o)
   if((move==='jump'&&o.hole&&s.d>=o.d-4.6)||move==='wall'||move==='vault'){
     active=false;hint=names[move];dist=''
     if(move==='jump'&&drop){
       cyan=true;key=s.armed?'✓':'S'
       active=toLand(s)<=rollWindow(s)&&!s.armed
       hint=s.armed?'准备着陆':active?(s.heldS?'松开再按 · 翻滚':'落地翻滚'):'准备 · 落地翻滚'
       dist='↓ '+Math.max(0,drop+s.y).toFixed(1)+' m'
     }
     if(pad&&!active&&Math.abs(offset)>o.radius*.8){
       key=offset>0?'D':'A';hint='微调落点';active=true;cyan=false
     }
   }else if(kind==='vault'&&left<vaultLast){
     active=false;hint='已错过翻越时机';dist=''
   }else if(kind==='load'){
     key=side>0?'D':'A';hint='靠'+direction+'避开吊箱';active=s.x*side<3
     if(!active){key='✓';hint='保持靠'+direction}
   }else if(kind==='pass'||kind==='wall'&&!onSide(s,o)){
     key=side>0?'D':'A';hint=kind==='pass'?'向'+direction+'绕行':'靠'+direction+'贴墙'
     active=!onSide(s,o)
     if(!active){key='✓';hint='保持位置'}
   }else if(kind==='slide'){
     key='S';cyan=true;hint=move==='slide'&&s.t-s.since+(o.end-s.d)/Math.max(1,s.v)>1.17?'起滑偏早':move==='slide'?'保持滑铲':active?'按下滑铲':'准备 · 滑铲'
   }else if(pad&&Math.abs(offset-s.vx*.07)>.42&&left>4){
     key=offset>0?'D':'A';hint='对准'+direction+'侧窄台';active=true
   }else if(o.hole&&jumpMargin(s,o)<.76&&left>1){
     key='W';hint='冲刺 · 远跳';active=true
   }else{
     key='空格'
     hint=kind==='vault'?'翻越矮墙':kind==='wall'?'蹬墙跑':pad?direction+'侧窄台':drop?'飞降':'跨越楼缝'
     if(drop)hint+=' ↓ '+drop+' m'
     if(!active)hint='准备 · '+hint
     if(o.hole&&left>0&&left<5)dist=left.toFixed(1)+' m'
   }
 }else key='W'
 put('runKey',key);$('runKey').hidden=!key
 put('runCue',hint);put('cueDist',dist)
 $('runPrompt').className=active?(cyan?'slide':'now'):''
 $('runPrompt').hidden=miss
}
export function runReport(s,personal,best){
 const tile=(label,v,u='')=>`<div>${label}<strong>${v}<small> ${u}</small></strong></div>`
 const message=personal?(best?'个人新纪录':'首次完赛')+(best?'　快了 '+(best-runScore(s).time).toFixed(2)+' 秒':''):best?'个人最佳 '+best.toFixed(2)+' s':'尚无完赛纪录'
 const tip=!s.won?'超时。看到左右提示先移动，再根据标线按键。':s.faults||s.hard?'提前按住 W 助跑，飞降时等提示变青再按 S 翻滚。':runScore(s).grade==='S'?'全程无失误，达成目标时间。可以挑战更快的个人纪录。':'挑战 S 级需要达成目标用时，且至少八成障碍完美通过。'
 return `<div class="total"><strong>${s.t.toFixed(2)}</strong><span>秒<small>${message}</small></span><em>${runScore(s).grade}</em></div>
   <div class="results">${tile('通过障碍',s.i+'/'+s.site.obstacles.length)}${tile('最高速度',s.peakV.toFixed(1),'km/h')}${tile('最长连过',s.longest)}${tile('失误次数',s.faults)}</div>
   <div class="row">目标用时<span>${s.site.goal} 秒</span></div>
   <div class="row">完美通过<span>${s.perfect} / ${s.site.obstacles.length}</span></div>
   <div class="row">落地翻滚<span>${s.rolls} / ${s.site.drops}　·　累计下降 ${-s.floor} m</span></div>
   <p>${tip}</p>`
}
export function runTickSound(sound,s,steps){
 if(s.event==='miss')sound.tone(163,36,.57,.42)
 else if(s.event==='clear'){sound.tone(582,776,.075,.18);if(s.clean)sound.tone(873,1164,.05,.23,.07)}
 else if(s.event==='roll'){sound.tone(118,39,.39,.24);sound.tone(440,882,.083,.18,.145)}
 else if(s.event==='impact')sound.tone(97,28,.58,.49)
 else if(s.event==='land')sound.tone(113,41,.4,.18)
 else if(s.event==='slide')sound.tone(211,60,.18,.21)
 else if(s.event==='vault'||s.event==='jump'||s.event==='wall')sound.tone(96,45,.36,.165)
 else if((s.move==='run'||s.move==='wall')&&Math.floor(s.steps)!==steps){
   sound.tone(125+Math.sin(s.steps*4.75)*17,42,.17,.095)
   sound.footfall(s.move==='wall')
   sound.tone(441,100,.026,.053,.018)
 }
}

