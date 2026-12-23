import {motionKeys} from './moto/dynamics.js'
import {trails,ride,rideStep,rideScore} from './moto/ride.js'
import {mountMoto,motoButtons,motoHome,pickTrail,motoGuide,motoPause,motoStart,motoHUD,motoReport} from './moto/hud.js'
import {zones,drop,descend,dropScore} from './skydive/drop.js'
import {skyGuide,skyPause,skyStart,skyInput,skyTick,skyHUD,skyReport,spinKeys} from './skydive/hud.js'
import {streets,oldStreets,run,runStep,runScore} from './parkour/run.js'
import {mountPark,parkButtons,parkHome,pickCourse,parkGuide,parkStart,parkHUD,runReport,runTickSound} from './parkour/hud.js'
import {routes,fly,flyStep,flightScore,openZone} from './flight.js'
import {flightGuide,flightReport,wingButtons,initInstruments,instruments} from './instruments.js'
import {sites as jumps,jump,advance,score,dt,clamp,lerp,powerAt,reference} from './physics.js'
import {icon} from './icons.js'
import {imageURL} from './images.js'
const $=id=>document.getElementById(id),all=sel=>[...document.querySelectorAll(sel)]
const put=(id,value)=>{if($(id).textContent!==String(value))$(id).textContent=value}
const native=window.webkit?.messageHandlers?.game
let prefs={site:0,mute:false,volume:.56,motion:true,quality:1,cam:0,logs:[],best:[0,0,0],count:0}
try{Object.assign(prefs,JSON.parse(window.vertigoData||localStorage.getItem('vertigo-v1')||'{}'))}catch{}
const save=()=>{let data=JSON.stringify(prefs);if(native)native.postMessage({save:data});else try{localStorage.setItem('vertigo-v1',data)}catch{}}
let heights=[],previousBest=0
let site,mode='home',panel='',world
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
prefs.flight??={site:0,best:[0,0,0],count:0,logs:[]}
// Keep short-course times and input streams in their own record book.
if(prefs.parkour?.version!==2){
 if(prefs.parkour?.count)prefs.parkourV1=prefs.parkour
 prefs.parkour={version:2,site:prefs.parkour?.site??0,best:[0,0,0],count:0,logs:[]}
}
prefs.skydive??={site:0,best:[0,0,0],count:0,logs:[]}
prefs.moto??={site:0,best:[0,0,0],count:0,logs:[]}
mountPark();mountMoto(trails)
let moto,timed,park,wing,sky,air,career,sites,queued=false,slideTap=false
function sport(id){
 moto=id===4;park=id===3;timed=moto||park;wing=id===1;sky=id===2;air=wing||sky;prefs.sport=id
 sites=moto?trails:park?streets:sky?zones:wing?routes:jumps;career=moto?prefs.moto:park?prefs.parkour:sky?prefs.skydive:wing?prefs.flight:prefs
 document.body.classList.toggle('wing',air)
 document.body.classList.toggle('sky',sky)
 all('.sports button').forEach((b,i)=>b.setAttribute('aria-pressed',id===+b.dataset.id))
 parkHome(park,sites)
 document.body.classList.toggle('moto',moto)
 if(moto)motoHome(sites)
 if(timed){select(career.site);return}
 put('discipline',sky?'HELI SKYDIVING':wing?'WINGSUIT FLYING':'BUNGEE JUMPING')
 put('sportTitle',sky?'直升机跳伞':wing?'翼装飞行':'高空蹦极')
 put('heightLabel',sky?'离机高度':wing?'起飞高度':'跳台高度');put('midLabel',sky?'靶区半径':wing?'航线距离':'自由落体')
 put('midUnit',sky?'m':wing?'km':'s');put('siteLabel',sky?'选择跳区':wing?'选择航线':'选择跳点')
 all('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一个':'上一个')+(sky?'跳区':wing?'航线':'跳点')))
 $('midLabel').previousElementSibling.innerHTML=icon(sky?'bullseye':wing?'route':'time')
 $('sites').innerHTML=sites.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${imageURL('media/'+(air||i?s.id:'hero')+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.height} m</small></button>`).join('')
 select(career.site)
}
function select(n){
 const index=(n+sites.length)%sites.length
 career.site=index;site=sites[index]
 all('.site').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 all('#backdrop img').forEach((el,i)=>{
   const active=!park&&i===index+(moto?9:sky?6:wing?3:0)
   if(active&&!el.hasAttribute('src'))el.src=imageURL(el.dataset.src)
   el.classList.toggle('shown',active)
 })
 put('address',site.country+'  ·  '+site.name)
 $('difficulty').innerHTML=[1,2,3].map(i=>'<span class="'+(site.rank>=i?'on':'')+'"></span>').join('')+site.level
 if(moto)pickTrail(site)
 else if(park)pickCourse(site)
 else {put('height',site.height);put('fall',sky?site.radius:wing?(site.length/1000).toFixed(2):reference(site).toFixed(1));put('wind',Math.abs(site.wind).toFixed(1))}
 put('place',site.name);save()
}
window.__GA__??={}
window.__GA__.phase=()=>park&&site?.version===2?site.id:null
const requested=['#bungee','#wingsuit','#skydive','#parkour','#moto'].indexOf(location.hash)
sport(requested>=0?requested:prefs.sport??2)
import {World} from './world.js'
import {Sound} from './audio.js'
const sound=new Sound(prefs),cams=['跟随视角','第一人称','环绕视角']
let running,held=new Set(),s,charge=0,charging=false,clock=0,lag=0,orbit=0,drag=null,cam=prefs.cam,record=[],frames=[],movie=null,watching=false,replayTime=0,rate=.5,fromLog=false,personal=false,notice='',expiry=0
function setMode(m){
 mode=m;document.body.dataset.mode=m
 $('home').hidden=m!=='home';$('hud').hidden=m==='home'
 $('ready').hidden=m!=='ready';$('fly').hidden=m!=='fly'||timed||air;$('airControls').hidden=m!=='fly'||!air;$('replay').hidden=m!=='replay'
 document.querySelector('[data-action=pause]').hidden=m==='replay'
 put('toast','');notice=''
}
function resetInput(){queued=slideTap=false;held.clear();charging=false;charge=0;drag=null;all('.held').forEach(el=>el.classList.remove('held'))}
function muteUI(){all('[data-icon=sound]').forEach(el=>el.innerHTML=icon(prefs.mute?'mute':'sound'));sound.level()}
muteUI()
function show(label,title,content,close=true){
 resetInput()
 $('sheet').innerHTML=(close?'<button data-action="close" class="close" aria-label="关闭">'+icon('close')+'</button>':'')+
  '<div class="kicker"><span class="stripes"></span>'+label+'</div><h2 id="heading">'+title+'</h2>'+content
 $('modal').hidden=false;$('home').inert=true;$('hud').inert=true
}
function hide(){
 panel='';$('modal').hidden=true;$('home').inert=false;$('hud').inert=false
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
}
const btn=(a,label,main=false,ico='')=>`<button class="${main?'primary':'secondary'}" data-action="${a}">${ico?'<i>'+icon(ico)+'</i>':''}<span>${label}</span></button>`
const actions=(...buttons)=>'<div class="actions">'+buttons.join('')+'</div>'
function home(){
 hide();resetInput();setMode('home');s=null;movie=null
 if(world)world.renderer.clear()
 select(career.site)
}
function guide(){
 panel='guide'
 if(moto){show('MOTOCROSS CONTROLS','骑行指南',motoGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(sky){show('SKYDIVING CONTROLS','跳伞指南',skyGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(park){show('PARKOUR CONTROLS','跑酷指南',parkGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(wing){show('FLIGHT CONTROLS','飞行指南',flightGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 show('CONTROLS','操作指南',`
 <div class="row"><div><kbd>空格</kbd> 按住后松开</div><span>橙色区起跳，最高 300 分</span></div>
 <div class="row"><div><kbd>A</kbd><kbd>D</kbd> 或 <kbd>←</kbd><kbd>→</kbd></div><span>逆风微调，保持居中得 450 分</span></div>
 <div class="row"><div>空中再按 <kbd>空格</kbd></div><span>收身翻转，松开展体</span></div>
 <div class="row"><div><kbd>C</kbd> 切换镜头</div><span>拖动画面可环顾峡谷</span></div>
 <div class="row"><div><kbd>Esc</kbd> 暂停</div><span>R 重试　M 静音　F 全屏</span></div>
 <p>首次拉绳前完成转体并展直身体。直体跳可得 135 分，一周最高 200 分，两周及以上最高 250 分。完成度越高，得分越高。</p>
 <p>也可用鼠标按住画面下方的按钮操作。仅供游戏娱乐，请勿照做。</p>
 ${actions(btn('close','返回'),btn('start','开始挑战',true))}`)
}
function settings(){
 panel='settings'
 const options=(key,labels,value)=>'<div class="options">'+labels.map((v,i)=>`<button data-action="option" data-key="${key}" data-id="${i}" aria-pressed="${value===i}">${v}</button>`).join('')+'</div>'
 show('PREFERENCES','游戏设置',`
 <div class="row">声音${options('mute',['开启','静音'],+prefs.mute)}</div>
 <div class="row">音量 <input type="range" id="volume" min="0" max="1" step=".01" value="${prefs.volume}" aria-label="音量"></div>
 <div class="row">画面精度${options('quality',['流畅','均衡','高清'],prefs.quality)}</div>
 <div class="row">镜头动态${options('motion',['减弱','标准'],+prefs.motion)}</div>
 <div class="row">初始视角${options('cam',['跟随','第一人称','环绕'],prefs.cam)}</div>
 <p>减弱镜头动态可降低视角变化和震动幅度。设置与挑战记录自动保存在${native?'这台 Mac 上':'当前浏览器中'}。</p>
 ${actions(btn('full','切换全屏',false,'full'),btn('close','完成',true))}`)
 $('volume').oninput=e=>{prefs.volume=+e.target.value;sound.level();save()}
 $('volume').onchange=()=>sound.tone(620,660,.2,.25)
}
function history(old=false){
 const book=old?prefs.parkourV1:career
 const toggle=park&&prefs.parkourV1?btn(old?'history':'legacy',old?'长赛道记录':'旧版记录'):''
 panel='history'
 const cards=sites.map((st,i)=>`<div>${st.name}<strong>${book.best[i]?(timed?book.best[i].toFixed(2)+' s':book.best[i]):'—'}</strong></div>`).join('')
 const logs=book.logs.map((item,i)=>`<button class="row" data-action="historyReplay" data-id="${i}" data-old="${+old}" title="回放"><span>${new Date(item.date).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</span>${sites[item.site].name}<b>${timed?(item.won?item.time.toFixed(2)+' s':'超时'):item.points}</b><em>${item.grade}</em>${icon('replay')}</button>`).join('')
 show('PERSONAL BEST',moto?'越野摩托车记录':sky?'跳伞记录':park?(old?'跑酷记录 · 旧版':'跑酷记录'):wing?'飞行记录':'蹦极记录',`<h3>个人最佳</h3><div class="results">${cards}</div><h3>累计挑战 ${book.count} 次</h3>${logs?'<div class="history">'+logs+'</div><p>点击记录观看回放，保留最近 30 次挑战。</p>':'<p>完成第一次挑战后，这里会显示你的成绩和全程回放。</p>'}${actions(btn('close','返回'),toggle,btn('start','开始挑战',true))}`)
}
function pause(){
 if(panel||!['ready','fly'].includes(mode))return
 panel='pause'
 show('PAUSED','已暂停',`<div class="row">${site.name}<span>${timed?site.length:site.height} m · ${site.level}</span></div>
 <p>${moto?motoPause:sky?skyPause:park?'W 冲刺，A / D 移动，空格跳跃或翻越。S 滑铲，飞降时等提示变青再按 S 翻滚。失误退回本段起点，计时继续。':wing?'A / D 转向，W 俯冲，S 抬头。进入绿色高度区按空格开伞，伞下 W 加速、S 减速。':'按 A / D 让指针保持居中。拉绳前按住空格收身翻转，松开展体。'}</p>
 ${actions(btn('home','返回首页'),btn('retry','重新开始'),btn('close','继续',true))}`)
}
function profile(){
 const w=460, y=v=>5+52*(1-v/site.height)
 const path=heights.map((v,i)=>i%7===0||i===heights.length-1
   ?(i===0?'M':'L')+(w*i/s.n).toFixed(1)+' '+y(v).toFixed(1):'').join('')
 const dots=(sky?[s.opened,s.brake].filter(Boolean):wing?[s.opened].filter(Boolean):[s.firstPull,s.firstBottom,s.second]).map((t,i)=>{
   const x=t/s.t*w,cy=y(heights[Math.round(t/dt)])
   return `<circle cx="${x}" cy="${cy}" r="3.6" fill="${air||i===1?'#ff6422':'white'}"/>`
 }).join('')
 return `<div class="graphTitle">高度轨迹 <span>点击曲线定位回放</span></div>
 <button id="profile" title="点击任意位置，从该时刻开始慢放" aria-label="定位回放">
 <svg viewBox="0 0 460 64" preserveAspectRatio="none">
 <defs><linearGradient id="under" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff6a29" stop-opacity=".42"/><stop offset="1" stop-color="#ff6a29" stop-opacity="0"/></linearGradient></defs>
 <path d="M0 7H460M0 32H460M0 57H460" fill="none" stroke="#ffffff28" stroke-dasharray="3 4"/>
 <path d="${path}L460 64H0Z" fill="url(#under)"/>
 <path d="${path}" stroke="#ff6829" stroke-width="2" stroke-linejoin="round" fill="none"/>${dots}</svg>
 <span hidden></span></button>`
}
function results(){
 panel='results'
 if(moto){
   show('MOTOCROSS  /  TIME TRIAL',site.name+' · '+(s.won?'冲线完成':'挑战超时'),
     motoReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再骑一次',true)),false)
   return
 }
 if(park){
   show('PARKOUR  /  TIME TRIAL',site.name+' · '+(s.won?'冲线完成':'挑战超时'),
     runReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再跑一次',true)),false)
   return
 }
 const summary=sky?dropScore(s):wing?flightScore(s):score(s)
 const {launch,balance,form,points,grade}=summary
 let data=[['最高速度',s.peakV,'km/h'],['最大过载',s.peakG,'G'],['自由落体',s.firstPull,'s'],['最低离水',s.low,'m']]
 let meters=[['起跳时机',launch,300],['空中平衡',balance,450],[s.flip?'翻转 × '+s.flip:'展体姿态',form,250]]
 let tip=launch<240?'起跳时等指针进入橙色区再松开空格。':balance<360?'指针偏向右侧时轻按 A，偏向左侧时轻按 D，尽量留在绿色区。':form<190?'起跳后再按空格翻转，提前松开，在拉绳时恰好转满整周。':'起跳和姿态控制都很出色，试试更强的侧风。'
 if(wing)({info:data,meters,tip}=flightReport(s,summary))
 if(sky)({info:data,meters,tip}=skyReport(s,summary))
 show(sky?'SKYDIVE REPORT':wing?'FLIGHT REPORT':'JUMP REPORT',site.name+' · '+(air?s.reason:'挑战完成'),`
 <div class="total"><strong>${points}</strong><span>/ 1000<small>${personal?'个人新纪录'+(previousBest?'  +'+(points-previousBest):''):'个人最佳  '+previousBest}</small></span><em>${grade}</em></div>
 <div class="results">${data.map(([n,v,u])=>`<div>${n}<strong>${air?v:v.toFixed(1)} <small>${u}</small></strong></div>`).join('')}</div>
 ${meters.map(([n,v,max])=>`<div class="row scoreline">${n}<div class="bar"><i style="width:${100*v/max}%"></i></div><b>${v}</b></div>`).join('')}
 ${profile()}<p>${tip}</p>
 ${actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry',wing?'再飞一次':'再跳一次',true))}`,false)
 const graph=$('profile'),cursor=graph.querySelector('span')
 const at=e=>clamp((e.clientX-graph.getBoundingClientRect().left)/graph.clientWidth)
 graph.onpointermove=e=>{
  const f=at(e)
  cursor.hidden=false;cursor.style.left=f*100+'%'
  cursor.textContent=(s.t*f).toFixed(2)+' s  ·  '+heights[Math.round(f*s.n)].toFixed(1)+' m'
 }
 graph.onpointerleave=()=>cursor.hidden=true
 graph.onclick=e=>beginReplay(e.detail?s.t*at(e):air?Math.max(0,(s.opened||s.t)-1):s.firstBottom)
}
async function load(item=null){
 if(running)return
 running=true;hide();resetInput()
 put('loadingText',sky?'正在载入跳区':timed?'正在载入赛道':'正在载入峡谷')
 $('loading').hidden=false
 try{
   if(item)site=(park&&!item.version?oldStreets:sites)[item.site]
   else if(timed)site=sites[career.site]
   put('place',site.name);initInstruments(site)
   if(sky)skyStart(site)
   if(wing){$('gates').hidden=false;put('deployLabel','开伞')}
   if(park)parkStart(site)
   if(moto)motoStart(site)
   world??=new World($('world'))
   await world.load(site,prefs)
   orbit=0;lag=0;clock=0
   if(item){fromLog=true;movie=item;beginReplay()}
   else{
     cam=prefs.cam;record=[];movie=null;frames=[];fromLog=false
     if(timed){s=moto?ride(site):run(site);setMode('ready')}
     else if(sky){s=drop(site,career.count%97);setMode('ready')}
     else {
     s=wing?fly(site,career.count%97):jump(site,0,career.count%97)
     s.load=1;put('action',wing?'开始滑翔':'按住蓄力')
     if(!wing)put('readyHint','指针进入橙色区时松开起跳')
     setMode('ready')
     if(!wing){
     $('target').style.left=(site.target-site.margin)*100+'%'
     $('target').style.width=site.margin*200+'%'
     }
     }
   }
   render()
 }catch(e){
   console.error(e);home();panel='error'
   show('RENDERER','场景载入失败','<p>请确认系统支持 WebGL 2，并保留完整的应用资源。可在游戏设置中降低画面精度后重试。</p>'+actions(btn('close','返回',true)))
 }finally{running=false;$('loading').hidden=true}
}
function takeoff(){
 if(!charging||panel||mode!=='ready')return
 charging=false
 s=jump(site,powerAt(site,charge),career.count%97);charge=0;orbit=0;heights=[s.height]
 setMode('fly')
 sound.tone(224,49,.5,.75)
 flash(s.accuracy===1?'完美起跳':s.power<site.target?'起跳偏轻':'起跳偏重',1.25)
}
function flash(text,duration){notice=text;expiry=s.t+duration}
function finish(){
 movie={...(moto?rideScore(s):park?runScore(s):sky?dropScore(s):wing?flightScore(s):score(s)),site:career.site,seed:s.seed,power:s.power,date:Date.now(),actions:record}
 previousBest=career.best[career.site]
 personal=timed?s.won&&(!previousBest||movie.time<previousBest):(!air||s.landed)&&movie.points>previousBest
 career.count++;if(personal)career.best[career.site]=timed?movie.time:movie.points
 career.logs.unshift(movie);career.logs.length=Math.min(30,career.logs.length)
 save();if(timed&&!s.won||air&&!s.landed)sound.tone(230,82,.35,.63);else sound.finish();results()
}
function beginReplay(start=0){
 hide();setMode('replay');cam=2;orbit=0;frames=[];replayTime=start
 const state=moto?ride(site):park?run(site):sky?drop(site,movie.seed):wing?fly(site,movie.seed):jump(site,movie.power,movie.seed)
 let i=0,a=0,b=0,c=false,sprint=false
 while(!state.end){
   frames.push({...state})
   if(movie.actions[i]?.[0]===state.n){[,a,b,c,sprint]=movie.actions[i++]}
   if(moto)rideStep(state,a,b,c);else if(park)runStep(state,a,b,c,sprint);else if(sky)descend(state,a,b,c);else if(wing)flyStep(state,a,b,c);else advance(state,a,b)
 }
 frames.push({...state})
 $('scrub').step=timed?'any':'.01';$('scrub').max=state.t;watching=true;rate=.5;playUI()
}
function playUI(){$('replay').firstElementChild.innerHTML=icon(watching?'pause':'play');put('rate',rate+'×')}
function endReplay(){
 if(fromLog){const old=park&&!site.version;home();history(old);return}
 setMode('fly');results()
}
function close(){
 if(panel==='results')home();else hide()
}
function toggleFull(){
 if(native)native.postMessage({full:true})
 else if(document.fullscreenElement)document.exitFullscreen()
 else document.documentElement.requestFullscreen?.()
}
function act(action,button){
 if(running)return
 sound.begin()
 if(action!=='sound')sound.tone(480,290,.09,.091)
 switch(action){
 case 'start':case 'retry':load();break
 case 'guide':guide();break
 case 'close':close();break
 case 'settings':settings();break
 case 'history':history();break
 case 'legacy':history(true);break
 case 'historyReplay':load((+button.dataset.old?prefs.parkourV1:career).logs[Number(button.dataset.id)]);break
 case 'sound':prefs.mute=!prefs.mute;muteUI();save();break
 case 'option':{
  const {key,id}=button.dataset;prefs[key]=typeof prefs[key]==='boolean'?!!+id:+id
  muteUI();save();settings();break
 }
 case 'full':toggleFull();break
 case 'prev':select(career.site-1);break
 case 'next':select(career.site+1);break
 case 'sport':sport(+button.dataset.id);break
 case 'site':select(+button.dataset.id);break
 case 'home':home();break
 case 'back':mode==='replay'?endReplay():mode==='ready'?home():pause();break
 case 'pause':pause();break
 case 'camera':cam=(cam+1)%3;orbit=0;break
 case 'replay':beginReplay();break
 case 'play':if(replayTime>=+ $('scrub').max)replayTime=0;watching=!watching;playUI();break
 case 'rate':rate=rate>=2?.25:rate*2;playUI();break
 case 'endReplay':endReplay();break
 }
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]')
 if(btn){btn.blur();act(btn.dataset.action,btn)}
 if(e.target===$('modal')&&panel!=='results')hide()
})
$('scrub').oninput=e=>{const at=+e.target.value;replayTime=timed&&frames.at(-1).t-at<1e-6?frames.at(-1).t:at;watching=false;playUI()}
function hold(code,on){
 if(panel||running)return
 if(moto&&code==='KeyW'&&on&&mode==='ready'){
   sound.begin();orbit=0;setMode('fly')
 }
 if(timed&&code==='Space'&&mode==='ready'){
   if(on){sound.begin();sound.tone(412,824,.18,.26);orbit=0;setMode('fly')}
   return
 }
 if(air&&code==='Space'&&mode==='ready'){
   if(on){sound.begin();sound.tone(160,65,.22,.44);orbit=0;heights=[s.height];setMode('fly')}
   return
 }
 if(code==='Space'&&mode==='ready'){
   if(on){sound.begin();charging=true;charge=0}else takeoff()
   return
 }
 if(mode==='fly'){
   if(on)held.add(code);else held.delete(code)
   if(sky&&on)queued=skyInput(s,code,queued,flash)
   if(timed&&code==='Space'&&on)queued=true
   if(park&&code==='KeyS'&&on)slideTap=true
   if(wing&&code==='Space'&&on&&!s.opened){
    if(openZone(s))queued=true
    else flash('高度过高　先穿越航环',1.15)
   }
   for(let [id,key] of moto?motoButtons:park?parkButtons:sky?[...wingButtons,...spinKeys]:wing?wingButtons:[['left','KeyA'],['right','KeyD'],['tuck','Space']])$(id).classList.toggle('held',held.has(key))
 }
}
for(const [id,key] of [...spinKeys,...motoButtons,...parkButtons,...wingButtons,['launch','Space'],['left','KeyA'],['right','KeyD'],['tuck','Space']]){
 const el=$(id)
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);hold(key,true)}
 el.onpointerup=()=>hold(key,false)
 el.onpointercancel=resetInput
}
$('hud').onpointerdown=e=>{
 if(!panel&&!e.target.closest('button,input')){drag={x:e.clientX,orbit};$('hud').setPointerCapture(e.pointerId)}
}
$('hud').onpointermove=e=>{if(drag)orbit=drag.orbit+5*(e.clientX-drag.x)/innerWidth}
$('hud').onlostpointercapture=()=>drag=null
const keys={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'}
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||running||!(e.target instanceof Element))return
 const code=keys[e.code]||e.code
 if(e.repeat){if(code==='Space')e.preventDefault();return}
 if(code==='Escape'){if(panel)close();else if(mode==='replay')endReplay();else pause();return}
 if((code==='Space'||code==='Enter')&&e.target.closest('button'))return
 if(code==='KeyF'||code==='KeyM'){act(code==='KeyF'?'full':'sound');if(panel==='settings')settings();return}
 if(panel){if(code==='Enter'&&panel==='results')act('retry');return}
 if(code==='Space')e.preventDefault()
 if(mode==='home'){
   if(/^Digit[1-5]$/.test(code))sport(Number(code.at(-1))-1)
   if(code==='KeyA'||code==='KeyD')act(code==='KeyA'?'prev':'next')
   if(code==='Enter'||code==='Space')act('start')
 }else if(code==='KeyC')act('camera')
 else if(mode==='replay'){if(code==='Space')act('play')}
 else if(code==='KeyR')act('retry')
 else hold(code,true)
})
window.addEventListener('keyup',e=>hold(keys[e.code]||e.code,false))
window.addEventListener('blur',()=>{
 resetInput();pause()
 if(mode==='replay'){watching=false;playUI()}
})
window.addEventListener('resize',()=>{if(world?.site){world.resize(prefs.quality);if(mode!=='home')render()}})
function tickFlight(){
 const a=+held.has('KeyD')-held.has('KeyA'),b=+held.has('KeyW')-held.has('KeyS')
 const old=record.at(-1),gate=s.gate,hit=s.hit,opened=s.opened
 if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
 flyStep(s,a,b,queued);queued=false;heights.push(s.height)
 if(s.gate>gate&&!s.opened){
   const good=s.hit>hit
   flash(good?'穿环成功　'+s.hit+' / '+site.gates.length:'错过航环',1.24)
   if(good){sound.tone(548,625,.15,.36);sound.tone(822,880,.13,.45,.115)}
   else sound.tone(220,125,.16,.33)
 }
 if(!opened&&s.opened){sound.tone(194,36,.58,1.4);sound.tone(68,56,.38,.44,.64)}
 if(s.end)finish()
}
function tick(){
 if(moto){
   const a=+held.has('KeyD')-held.has('KeyA'),b=+held.has('KeyW')-held.has('KeyS')
   const old=record.at(-1),{faults,jumps,next,sector}=s
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
   rideStep(s,a,b,queued);queued=false
   if(faults!==s.faults)sound.tone(146,38,.46,.54)
   else if(jumps!==s.jumps){sound.footfall(false);sound.tone(98,40,.43,.23)}
   else if(next!==s.next&&s.air)sound.tone(160,362,.085,.18)
   else if(sector!==s.sector)sound.tone(630,960,.16,.23)
   if(s.end)finish()
   return
 }
 if(park){
   const a=+held.has('KeyD')-held.has('KeyA'),b=slideTap||held.has('KeyS'),fast=held.has('KeyW')
   const old=record.at(-1),steps=Math.floor(s.steps)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued||old[4]!==fast)record.push([s.n,a,b,queued,fast])
   runStep(s,a,b,queued,fast);queued=slideTap=false;runTickSound(sound,s,steps)
   if(s.end)finish()
   return
 }
 if(sky){
   const a=+held.has('KeyD')-held.has('KeyA'),b=+held.has('KeyW')-held.has('KeyS')
   const old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
   skyTick(s,a,b,queued,sound,flash);queued=false;heights.push(s.height)
   if(s.end)finish()
   return
 }
 if(wing){tickFlight();return}
 const a=+held.has('KeyD')-held.has('KeyA'),b=held.has('Space')
 if(!record.length||record.at(-1)[1]!==a||record.at(-1)[2]!==b)record.push([s.n,a,b])
 let pulled=s.locked,bounces=s.bounces
 advance(s,a,b)
 heights.push(s.height)
 if(s.locked&&!pulled){
  sound.tone(135,33,.45,.84)
  flash(s.flip&&s.turnQuality>.72?'漂亮展体 · '+s.flip+' 周':'弹力绳受力',1.26)
 }
 if(s.bounces>bounces){
   sound.tone(55,125,.3,.8)
   flash('回弹 · '+s.height.toFixed(1)+' m',1.3)
 }
 if(s.end)finish()
}
function render(){
 if(!world||mode==='home')return
 let state=s
 if(mode==='replay'){
   const f=replayTime===frames.at(-1).t?frames.length-1:replayTime/dt,idx=Math.min(Math.floor(f),frames.length-1)
   state={...frames[idx]}
   if(frames[idx+1]&&(!park||frames[idx+1].d>=state.d))for(let k of ['d','v',...motionKeys,'air','trim','offset','steer','rpm','impact','slide','steps','x','y','z','vy','roll','turn','tuck','speed','load','t','stretch','height','yaw','gamma','opening','dist','vx','vz','wind','pitch','flare'])if(k in state&&!(park&&k==='y'&&state.floor!==frames[idx+1].floor))state[k]=lerp(state[k],frames[idx+1][k],f-idx)
   // A completed skydive roll wraps the stored angle to zero. Interpolate
   // on the short arc so slow motion never unwinds a full turn in one tick.
   if(sky&&frames[idx+1]){
    const start=frames[idx].spin,delta=frames[idx+1].spin-start
    state.spin=start+Math.atan2(Math.sin(delta),Math.cos(delta))*(f-idx)
   }
   $('scrub').value=replayTime;put('clock',replayTime.toFixed(1)+' / '+frames.at(-1).t.toFixed(1)+' s')
 }
 const {height,speed,load,t,vy,locked,roll,bounces}=state
 if(moto){
   const shutter=mode==='replay'?(watching?frameDuration*rate*.5:0):frameDuration*.5
   world.draw(state,cam,clock,0,prefs.motion,orbit,shutter)
   put('cam',cams[cam]);motoHUD(state,mode);return
 }
 if(park){
   world.draw(state,cam,clock,0,prefs.motion,orbit)
   put('cam',cam===2?'侧跟视角':cams[cam]);parkHUD(state,mode);return
 }
 const power=air?0:powerAt(site,charge)
 world.draw(state,cam,clock,power,prefs.motion,orbit)
 put('cam',cams[cam]);put('speed',Math.round(speed));put('altitude',height.toFixed(1))
 put('load',wing?(Math.hypot(state.vx,state.vz)/-state.vy).toFixed(1):load.toFixed(1));put('time',t.toFixed(2))
 $('ruler').firstElementChild.style.top=clamp(1-height/site.height)*100+'%'
 if(sky){skyHUD(state,mode,notice,expiry);return}
 if(wing){instruments(state,mode,notice,expiry);return}
 put('phase',mode==='replay'?'精彩回放':mode==='ready'?'准备起跳':!locked?'自由落体':vy>0?'绳索回弹':bounces?'再次下落':'绳索拉伸')
 if(mode==='ready'){
   $('needle').style.left=power*100+'%';put('action',charging?'松开起跳':'按住蓄力')
 }
 if(mode==='fly'){
   $('pointer').style.left=clamp(.5+roll*.46)*100+'%'
   $('tuckbox').hidden=locked
   const turns=state.turn/(2*Math.PI)
   put('trick',locked?'平衡得分  '+Math.round(state.balance*450)+' / 450':turns>.02?'翻转  '+turns.toFixed(2)+' 周':'侧风  '+Math.abs(site.wind)+' m/s  '+(site.wind>0?'→':'←'))
   put('toast',t<expiry?notice:'')
 }
}
let last=0,frameDuration=1/60
function loop(now){
 requestAnimationFrame(loop)
 const elapsed=Math.min(.1,(now-last)*.001);last=now
 sound.tick(mode==='replay'?frames[Math.floor(replayTime/dt)]:s,mode,panel||running||mode==='replay'&&!watching)
 if(panel||running||mode==='home')return
 frameDuration=lerp(frameDuration,clamp(elapsed,1/180,1/24),.18)
 clock+=elapsed
 if(mode==='ready'&&charging){
   const wasInZone=Math.abs(powerAt(site,charge)-site.target)<=site.margin
   charge+=elapsed
   if(!wasInZone&&Math.abs(powerAt(site,charge)-site.target)<=site.margin)sound.tone(740,810,.10,.093)
 }
 if(mode==='fly'){
   lag+=elapsed
   while(lag>=dt&&!s.end){tick();lag-=dt}
 }
 if(mode==='replay'&&watching){
   replayTime=Math.min(frames.at(-1).t,replayTime+elapsed*rate)
   if(replayTime>=frames.at(-1).t){watching=false;playUI()}
 }
 render()
}
requestAnimationFrame(loop)
