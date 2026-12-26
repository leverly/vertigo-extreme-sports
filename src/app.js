import {GamepadInput,connected} from './gamepad.js'
import {captionControls} from './viewport.js'
import {FrameBudget} from './frame-budget.js'
import {dress} from './kit.js'
import {isTrial,tryout,tips,displayedKeys} from './tryout.js'
import {restoreTour,advanceTour,medal,daily,dailyGoals,total,canWear} from './tour.js'
import {drawTour} from './tour-ui.js'
import {precision,Controls,recordedAxis} from './controls.js'
import {oldLagoon,seas,race as jetRace,raceStep as jetStep,raceScore as jetScore} from './jetski/race.js'
import {mountJet,jetButtons,jetHome,pickSea,jetGuide,jetPause,jetStart,jetHUD,jetReport} from './jetski/hud.js'
import {wires,walk,walkStep,wireScore} from './highwire/walk.js'
import {mountWire,wireButtons,wireHome,pickWire,wireGuide,wirePause,wireStart,wireHUD,wireReport} from './highwire/hud.js'
import {passages,launchKayak,paddleStep,kayakScore} from './kayak/paddle.js'
import {mountKayak,kayakButtons,kayakHome,pickPassage,kayakGuide,kayakPause,kayakStart,kayakHUD,kayakReport} from './kayak/hud.js'
import {breaks,surf,surfStep,surfScore} from './surf/swell.js'
import {mountSurf,surfButtons,surfHome,pickBreak,surfGuide,surfPause,surfStart,surfHUD,surfReport} from './surf/hud.js'
import {slopes,board,snowboardStep,snowScore} from './snowboard/run.js'
import {mountSnow,snowButtons,snowHome,pickSlope,snowGuide,snowPause,snowStart,snowHUD,snowReport} from './snowboard/hud.js'
import {circuits} from './f1/circuits.js'
import {race,raceStep,raceScore} from './f1/race.js'
import {mountGP,gpButtons,gpHome,pickGP,gpGuide,gpPause,gpStart,gpHUD,gpReport} from './f1/hud.js'
import {liveFrame,betweenTicks} from './frame-sampling.js'
import {trails,ride,rideStep,rideScore} from './moto/ride.js'
import {mountMoto,motoButtons,motoHome,pickTrail,motoGuide,motoPause,motoStart,motoHUD,motoReport} from './moto/hud.js'
import {zones,drop,descend,dropScore} from './skydive/drop.js'
import {skyGuide,skyPause,skyStart,skyInput,skyTick,skyHUD,skyReport,spinKeys} from './skydive/hud.js'
import {streets,oldStreets,run,runStep,runScore} from './parkour/run.js'
import {mountPark,parkButtons,parkHome,pickCourse,parkGuide,parkStart,parkHUD,runReport,runTickSound} from './parkour/hud.js'
import {oldValley,routes,fly,flyStep,flightScore,openZone} from './flight.js'
import {flightGuide,flightReport,wingButtons,initInstruments,instruments} from './instruments.js'
import {sites as jumps,jump,advance,score,dt,clamp,lerp,powerAt,reference} from './physics.js'
import {icon} from './icons.js'
import {coverURL} from './images.js'
import {Vector3} from 'three'
import {Review,snapshot,earns,mission,ghostAt} from './training.js'
import {practiceResult,practiceTicks,displayedTime,targetFor,replayInputs,inputIndex} from './practice.js'
// Entry ratings in stars, by sport ID. Each venue rank adds one star.
const entryRating={
 0:2.0, // 蹦极
 1:3.0, // 翼装
 2:2.0, // 跳伞
 3:2.5, // 跑酷
 4:2.5, // 越野摩托
 5:2.5, // 单板
 6:3.0, // F1
 7:2.5, // 冲浪
 9:2.5, // 摩托艇
 10:2.0, // 皮划艇
 11:3.0 // 走钢丝
}
const allSites={0:jumps,1:routes,2:zones,3:streets,4:trails,5:slopes,6:circuits,7:breaks,9:seas,10:passages,11:wires}
const marker=new Vector3()
let review,earned=false,moment=0,inputs=[],pinned=null,drill=null,recent=[]
let challenge=null,reward=null
const seedFor=()=>challenge?.seed??(prefs.fixed?0:career.count%97)
const $=id=>document.getElementById(id),all=sel=>[...document.querySelectorAll(sel)]
const put=(id,value)=>{if($(id).textContent!==String(value))$(id).textContent=value}
const native=window.webkit?.messageHandlers?.game
let prefs={pad:0,fine:1,curve:0,stamps:{},ghost:true,fixed:false,hud:0,ambience:1,effects:1,motor:1,site:0,mute:false,volume:.56,motion:true,adaptive:true,quality:1,cam:0,logs:[],best:[0,0,0],count:0}
try{Object.assign(prefs,JSON.parse(window.vertigoData||localStorage.getItem('vertigo-v1')||'{}'))}catch{}
const tour=restoreTour(prefs)
function save(){
 try{
  const data=JSON.stringify(prefs)
  if(native)native.postMessage({save:data})
  else localStorage.setItem('vertigo-v1',data)
  $('saveWarning').hidden=true
 }catch{
  $('saveWarning').hidden=false
 }
}
let heights=[],previousBest=0
const budget=new FrameBudget()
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
prefs.snowboard??={site:0,best:[0,0,0],count:0,logs:[]}
prefs.f1??={site:0,best:[0,0,0],count:0,logs:[]}
prefs.kayak??={site:0,best:[0,0,0],count:0,logs:[]}
mountPark();mountMoto(trails);mountSnow();mountGP(circuits);mountSurf()
prefs.surf??={site:0,best:[0,0,0],count:0,logs:[]}
let surfing,gp,snow,moto,timed,park,wing,sky,air,career,sites,queued=false,slideTap=false
prefs.highwire??={site:0,best:[0,0,0],count:0,logs:[]}
mountWire()
const wireId=11
let wire
mountKayak()
const kayakId=10
prefs.jetski??={site:0,best:[0,0,0],count:0,logs:[]}
mountJet()
captionControls()
const jetId=9
let jet
let kayaking
function sport(id){
 jet=id===jetId
 wire=id===wireId
 kayaking=id===kayakId
 surfing=id===7;gp=id===6;snow=id===5;moto=id===4;park=id===3;timed=jet||wire||kayaking||surfing||gp||snow||moto||park;wing=id===1;sky=id===2;air=wing||sky;prefs.sport=id
 sites=jet?seas:wire?wires:kayaking?passages:surfing?breaks:gp?circuits:snow?slopes:moto?trails:park?streets:sky?zones:wing?routes:jumps;career=jet?prefs.jetski:wire?prefs.highwire:kayaking?prefs.kayak:surfing?prefs.surf:gp?prefs.f1:snow?prefs.snowboard:moto?prefs.moto:park?prefs.parkour:sky?prefs.skydive:wing?prefs.flight:prefs
 document.body.classList.toggle('wing',air)
 document.body.classList.toggle('sky',sky)
 all('.sports button').forEach((b,i)=>b.setAttribute('aria-pressed',id===+b.dataset.id))
 parkHome(park,sites)
 document.body.classList.toggle('moto',moto)
 document.body.classList.toggle('snow',snow)
 if(snow)snowHome()
 document.body.classList.toggle('f1',gp)
 document.body.classList.toggle('surf',surfing)
 if(surfing)surfHome()
 if(gp)gpHome(sites)
 if(moto)motoHome(sites)
 document.body.classList.toggle('kayak',kayaking)
 if(kayaking)kayakHome()
 document.body.classList.toggle('highwire',wire)
 if(wire)wireHome()
 document.body.classList.toggle('jetski',jet)
 if(jet)jetHome()
 if(timed){select(career.site);return}
 put('discipline',sky?'HELI SKYDIVING':wing?'WINGSUIT FLYING':'BUNGEE JUMPING')
 put('sportTitle',sky?'直升机跳伞':wing?'翼装飞行':'高空蹦极')
 put('heightLabel',sky?'离机高度':wing?'起飞高度':'跳台高度');put('midLabel',sky?'靶区半径':wing?'航线距离':'自由落体')
 put('midUnit',sky?'m':wing?'km':'s');put('siteLabel',sky?'选择跳区':wing?'选择航线':'选择跳点')
 all('.pickerTitle button').forEach((b,i)=>b.setAttribute('aria-label',(i?'下一个':'上一个')+(sky?'跳区':wing?'航线':'跳点')))
 $('midLabel').previousElementSibling.innerHTML=icon(sky?'bullseye':wing?'route':'time')
 $('sites').innerHTML=sites.map((s,i)=>`<button data-action="site" data-id="${i}" style="--pic:url(${coverURL('media/'+(air||i?s.id:'hero')+'.png')})" class="site"><i>${icon('check')}</i>${s.name}<small>${s.height} m</small></button>`).join('')
 select(career.site)
}
function showRatings(){
 const row=$('sites')
 if(row.querySelector('.siteRating'))return
 all('.site').forEach((button,i)=>{
  const score=entryRating[prefs.sport]+sites[i].rank-1
  const value=score.toFixed(1)
  const label=document.createElement('div')
  label.className='siteRating'
  label.id='rating-'+i
  label.style.setProperty('--fill',score*20+'%')
  label.innerHTML=`<span aria-hidden="true">★★★★★</span>${value}`
  label.setAttribute('aria-label',`难度系数 ${value} 星，满分 5 星`)
  button.setAttribute('aria-describedby',label.id)
  row.append(label)
 })
}
function select(n){
 showRatings()
 const index=(n+sites.length)%sites.length
 career.site=index;site=sites[index]
 all('.site').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 all('#backdrop img').forEach((el,i)=>{
   const active=jet?el.dataset.src==='jetski/'+site.id+'.png':wire?el.dataset.src==='highwire/'+site.id+'.png':kayaking?el.dataset.src==='kayak/'+site.id+'.png':surfing?el.dataset.src==='surf/'+site.id+'.png':gp?el.dataset.src==='f1/'+site.id+'.png':!park&&i===index+(snow?12:moto?9:sky?6:wing?3:0)
   if(active&&!el.hasAttribute('src'))el.src=coverURL(el.dataset.src)
   el.classList.toggle('shown',active)
 })
 put('address',site.country+'  ·  '+site.name)
 $('difficulty').innerHTML=[1,2,3].map(i=>'<span class="'+(site.rank>=i?'on':'')+'"></span>').join('')+site.level
 if(jet)pickSea(site)
 else if(wire)pickWire(site)
 else if(kayaking)pickPassage(site)
 else if(surfing)pickBreak(site)
 else if(gp)pickGP(site)
 else if(snow)pickSlope(site)
 else if(moto)pickTrail(site)
 else if(park)pickCourse(site)
 else {put('height',site.height);put('fall',sky?site.radius:wing?(site.length/1000).toFixed(2):reference(site).toFixed(1));put('wind',Math.abs(site.wind).toFixed(1))}
 put('place',site.name)
 put('tour','巡回赛 ★ '+total(tour))
 put('passport',(prefs.stamps[prefs.sport+'-'+index]?'✓ ':'')+'挑战护照  '+Object.keys(prefs.stamps).length+' / 33')
 $('passport').title=mission(prefs.sport)
 $('passport').removeAttribute('aria-label');$('tour').removeAttribute('aria-label')
 for(const [i,b] of all('.pickerTitle button[data-action=prev],.pickerTitle button[data-action=next]').entries()){
  b.setAttribute('aria-label',(i?'下一':'上一')+$('siteLabel').textContent.replace(/^选择/,''))
 }
 save()
}
window.__GA__??={}
window.__GA__.phase=()=>park&&site?.version===2?site.id:null
const requested=['#bungee','#wingsuit','#skydive','#parkour','#moto','#snowboard','#f1','#surf'].indexOf(location.hash)
sport(location.hash==='#jetski'?jetId:location.hash==='#highwire'?wireId:location.hash==='#kayak'?kayakId:requested>=0?requested:prefs.sport??2)
import {World} from './world.js'
import {Sound} from './audio.js'
const sound=new Sound(prefs),cams=['跟随视角','第一人称','环绕视角']
const pad=new GamepadInput()
let running,held=new Controls(),s,charge=0,charging=false,clock=0,lag=0,orbit=0,drag=null,cam=prefs.cam,record=[],frames=[],movie=null,watching=false,replayTime=0,rate=.5,fromLog=false,personal=false,notice='',expiry=0
function setMode(m){
 if(world)world.replayFrames=null
 if(m==='fly'||m==='ready')world?.trace?.buffer.clear()
 mode=m;document.body.dataset.mode=m
 const demo=m==='replay'&&isTrial(movie)
 document.body.toggleAttribute('data-tryout',demo)
 $('trialTip').hidden=document.querySelector('[data-action=startTrialRace]').hidden=!demo
 put('trialTip',tips[prefs.sport])
 document.querySelector('#moments [data-action=practice]').textContent=demo?'接管练习 · T':'从这里练 · T'
 document.querySelector('#replay [data-action=endReplay]').textContent=demo?'退出试玩':'退出回放'
 if(m==='ready'||m==='home')recent=[]
 $('fine').hidden=m==='replay'
 $('moments').hidden=m!=='replay';$('paceMarker').hidden=$('split').hidden=true
 $('home').hidden=m!=='home';$('hud').hidden=m==='home'
 $('ready').hidden=m!=='ready';$('fly').hidden=m!=='fly'||timed||air;$('airControls').hidden=m!=='fly'||!air;$('replay').hidden=m!=='replay'
 document.querySelector('[data-action=pause]').hidden=m==='replay'
 put('toast','');notice=''
}
function resetInput(){pad.reset();queued=slideTap=false;held.clear();charging=false;charge=0;drag=null;all('.held').forEach(el=>el.classList.remove('held'))}
function muteUI(){put('fineValue',Math.round(100*precision[prefs.fine])+'%');document.body.dataset.density=prefs.hud;all('[data-icon=sound]').forEach(el=>el.innerHTML=icon(prefs.mute?'mute':'sound'));sound.level()}
muteUI()
function show(label,title,content,close=true){
 resetInput()
 $('sheet').dataset.panel=panel
 $('sheet').innerHTML=(close?'<button data-action="close" class="close" aria-label="关闭">'+icon('close')+'</button>':'')+
  '<div class="kicker"><span class="stripes"></span>'+label+'</div><h2 id="heading">'+title+'</h2>'+content
 if(panel==='results')reviewBar()
 if(panel==='guide'||panel==='pause')$('sheet').querySelector('.actions')?.insertAdjacentHTML('beforebegin','<p>按住 Shift 或屏幕上方的微调键，横向输入降至 '+Math.round(precision[prefs.fine]*100)+'%'+(air?'，同时细调俯仰':'')+'。可在设置中切换渐进转向。</p>')
 $('sheet').scrollTop=0
 $('modal').hidden=false;$('home').inert=true;$('hud').inert=true
}
function hide(){
 panel='';$('modal').hidden=true;$('home').inert=false;$('hud').inert=false
 if(document.activeElement instanceof HTMLElement)document.activeElement.blur()
}
const btn=(a,label,main=false,ico='')=>`<button class="${main?'primary':'secondary'}" data-action="${a}">${ico?'<i>'+icon(ico)+'</i>':''}<span>${label}</span></button>`
const actions=(...buttons)=>'<div class="actions">'+buttons.join('')+'</div>'
function home(){
 challenge=reward=null
 hide();resetInput();setMode('home');drill=null;s=null;movie=null;frames=[]
 if(world)world.renderer.clear()
 select(career.site)
}
const names=Object.fromEntries(all('.sports button').map(b=>[b.dataset.id,b.textContent.trim()]))
function tourMenu(tab=0,cup){
 panel='tour'
 show('WORLD TOUR  /  11 EVENTS','世界巡回赛',drawTour(tour,prefs.kit,allSites,names,tab,cup,daily()))
}
function tourRun({key,day}){
 const today=day?daily():null
 if(today&&today.day!==+day){home();tourMenu(1);return}
 const [id,i]=key.split('-').map(Number)
 challenge=today
 sport(id);select(i);load()
}
function passport(){
 panel='passport'
 const list=all('.sports button').map(b=>{
  const id=+b.dataset.id
  const levels=allSites[id].map((st,i)=>`<button data-action="stage" data-id="${id}" data-site="${i}" aria-pressed="${!!prefs.stamps[id+'-'+i]}">${prefs.stamps[id+'-'+i]?'✓ ':''}${st.name}</button>`).join('')
  return `<div class="quest"><strong>${b.textContent.trim()}</strong> · ${mission(id)}<div>${levels}</div></div>`
 }).join('')
 show('CAREER  /  '+Object.keys(prefs.stamps).length+' OF 33','挑战护照','<p>在正式挑战中完赛并达成目标，即可盖章。点选场地开始挑战。</p>'+list)
}
function reviewBar(){
 const box=document.createElement('div')
 box.className='debrief'
 const details=document.createElement('div')
 details.textContent=(earned?'✓ 本场达成':'护照目标')+' · '+mission(prefs.sport)+(sky?' · 交替 '+Math.min(s.chain,site.goal)+' / '+site.goal:'')
 box.append(details)
 const m=review.events[review.focus()]
 if(m){
  const jump=document.createElement('button')
  jump.dataset.action='moment'
  jump.textContent='↺ '+eventTime(m.n)+'  '+m.label+'  ›'
  box.append(jump)
 }
 if(reward){
  const {stars,gain,unlock,next,hit}=reward
  const row=document.createElement('div')
  row.className='award'
  const msg=challenge?(hit?'今日目标达成':'今日目标未达成'):'本站 '+stars+' ★'
  row.textContent=msg+(gain?'　+'+gain+' ★':'　累计 '+total(tour)+' ★')
  if(unlock||!next){
   const prize=document.createElement('button')
   prize.dataset.action=unlock?'prize':'tourEnd'
   prize.textContent=unlock?'装备 '+unlock.name+' ›':challenge?'今日全胜 ›':'全部满星 ›'
   row.append(prize)
  }else if(next){
   const button=document.createElement('button')
   button.dataset.action='tourRun';button.dataset.key=next;button.dataset.day=challenge?.day??''
   button.textContent=(next===prefs.sport+'-'+career.site?'再试 ':'下一站 ')+names[next.split('-')[0]]+' ›'
   row.append(button)
  }
  box.append(row)
 }
 $('sheet').querySelector('.actions').before(box)
}
const eventTime=n=>(gp?'比赛 ':'')+displayedTime(n,prefs.sport).toFixed(2)+' s'
function momentLabel(e){
 return (moment+1)+' / '+review.events.length+'　'+eventTime(e.n)+' · '+e.label
}
function jumpMoment(direction=0){
 const list=review.events
 if(!list.length)return
 if(direction)moment=(moment+direction+list.length)%list.length
 const e=list[moment]
 pinned=e
 replayTime=Math.max(0,e.n*dt-(e.lead??(gp?4:3)))
 watching=false
 put('momentText',momentLabel(e))
 playUI()
 render()
}
function practice(){
 if(!drill){
  const live=mode==='fly'
  const base=live?(recent[0]||s):frames[Math.min(Math.floor(replayTime/dt+1e-7),frames.length-2)]
  const target=targetFor(review.events,base.n,live,pinned)
  drill={live,base:snapshot(base),original:s,cam,heights,record,review,clock,target,until:base.n+practiceTicks}
 }
 hide();resetInput()
 s=snapshot(drill.base);heights=[];record=[];review=new Review(prefs.sport)
 review.read(s);cam=isTrial(movie)?drill.cam:prefs.cam;clock=s.t;lag=orbit=0;setMode('fly')
 panel='prepare'
 show('PRACTICE  /  '+eventTime(s.n),'接管这一段',
  '<p id="drillHint"></p><p>按 Enter 开始，R 从同一点重练。每次最多 12 秒，练习不计入正式记录。</p>'+
  actions(btn('restore',returnLabel()),btn('close','开始练习',true)),false)
 const {target}=drill
 put('drillHint',target?'原局 '+eventTime(target.n)+' · '+target.label:'自由练习 · '+mission(prefs.sport))
 render()
}
function returnLabel(){return drill.live?'返回原局':isTrial(movie)?'返回演示':'返回回放'}
function drillEnd(){
 panel='drill'
 const {target,base}=drill
 const result=practiceResult(target,base,s,review)
 show('PRACTICE  /  '+(s.t-drill.base.t).toFixed(1)+' s','分段练习结束',
  '<div id="practiceResult"><div id="originalMoment"></div><strong id="attempt"></strong><p id="feedback"></p></div>'+
  actions(btn('restore',returnLabel()),drill.live?'':btn('compete','正式挑战'),btn('retry','重练本段',true)),false)
 $('practiceResult').dataset.status=result.status
 $('originalMoment').hidden=!target
 if(target)put('originalMoment','原局 '+eventTime(target.n)+' · '+target.label)
 put('attempt',({done:'✓ 达成',miss:'未达成',pending:'待完成',neutral:'本次'})[result.status]+'　'+result.headline)
 put('feedback',result.detail)
}
function restoreReplay(){
 if(!drill)return
 ;({original:s,cam,heights,record,review,clock}=drill)
 const live=drill.live
 drill=null;lag=orbit=0;hide();setMode(live?'fly':'replay');watching=false
 if(live)pause()
 else playUI()
 render()
}
function paceHUD(){
 const g=mode==='fly'&&!drill&&prefs.ghost&&review.trace&&ghostAt(career.paces?.[career.site],s)
 $('split').hidden=!g&&!drill
 $('paceMarker').hidden=true
 if(drill)put('split','练习 · '+Math.max(0,(drill.until-s.n)*dt).toFixed(1)+' s　R 重练')
 if(!g)return
 put('split','个人最快 · '+(Math.abs(g.gap)<.15?'并行':(g.gap>0?'领先 ':'落后 ')+Math.abs(g.gap).toFixed(1)+' m'))
 if(g.gap>=-1.5||g.gap< -90)return
 const v=marker.set(g.x,g.y+1.85,g.z).project(world.camera)
 if(v.z<0||v.z>=1||Math.abs(v.x)>.93||Math.abs(v.y)>.77)return
 const el=$('paceMarker')
 el.hidden=false;el.style.left=(v.x+1)*50+'%';el.style.top=(1-v.y)*50+'%'
}
function guide(){
 panel='guide'
 if(jet){show('FREESTYLE JET SKI','摩托艇指南',jetGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(wire){show('HIGH WIRE','走钢丝指南',wireGuide(site)+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(kayaking){show('SEA KAYAKING','划行指南',kayakGuide(site)+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(surfing){show('BIG WAVE SURFING','冲浪指南',surfGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(gp){show('GRAND PRIX  /  CONTROLS','赛车指南',gpGuide+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
 if(snow){show('SNOWBOARD CONTROLS','滑雪指南',snowGuide(site)+actions(btn('close','返回'),btn('start','开始挑战',true)));return}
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
 <div class="row">标准手柄${options('pad',['关闭','摇杆','摇杆＋振动'],prefs.pad)}</div>
 ${prefs.pad?'<p id="padHelp">进入准备页先松开按键。左摇杆转向，扳机 RT / LT 对应 W / S，底键对应空格，肩键对应 Q / E，左键微调，顶键切镜头，菜单键暂停。仅支持标准布局，振动需设备和浏览器支持。</p>':''}
 <div class="row">转向响应${options('curve',['直接','渐进'],prefs.curve)}</div>
 <div class="row">Shift 微调${options('fine',['25%','40%','60%'],prefs.fine)}</div>
 <p>渐进模式轻点给三成力度，持续按住约 0.18 秒达到全幅。按住微调时再按所选比例缩小力度。</p>
 <div class="row">声音${options('mute',['开启','静音'],+prefs.mute)}</div>
 <div class="row">音量 <input type="range" id="volume" min="0" max="1" step=".01" value="${prefs.volume}" aria-label="音量"></div>
 ${[['ambience','风浪环境'],['motor','引擎与旋翼'],['effects','动作与提示']].map(([key,name])=>`<div class="row">${name}<input type="range" data-mix="${key}" min="0" max="1" step=".01" value="${prefs[key]}" aria-label="${name}"></div>`).join('')}
 <div class="row">画面精度${options('quality',['流畅','均衡','高清'],prefs.quality)}</div>
 ${prefs.quality===1?'<div class="row">均衡档分辨率'+options('adaptive',['固定','自动'],+prefs.adaptive)+'</div><p>持续掉帧时暂时降低三维画面分辨率，稳定后逐步恢复。仪表与按键保持清晰。</p>':''}
 <div class="row">镜头动态${options('motion',['减弱','标准'],+prefs.motion)}</div>
 <div class="row">初始视角${options('cam',['跟随','第一人称','环绕'],prefs.cam)}</div>
 <div class="row">界面 · V${options('hud',['完整','精简','沉浸'],prefs.hud)}</div>
 <div class="row">个人最快轨迹${options('ghost',['关闭','开启'],+prefs.ghost)}</div>
 <div class="row">风浪变化${options('fixed',['每局变化','固定条件'],+prefs.fixed)}</div>
 <div class="row">键盘映射${btn('bindings','自定义')}</div>
 <p>固定条件适用于空中项目和冲浪。设置与挑战记录自动保存在${native?'这台 Mac 上':'当前浏览器中'}。</p>
 ${actions(btn('full','切换全屏',false,'full'),btn('close','完成',true))}`)
 for(const el of all('[data-mix]'))el.oninput=()=>{prefs[el.dataset.mix]=+el.value;sound.level();save()}
 $('volume').oninput=e=>{prefs.volume=+e.target.value;sound.level();save()}
 $('volume').onchange=()=>sound.tone(620,660,.2,.25)
}
function history(old=false){
 const book=old?prefs.parkourV1:career
 const toggle=park&&prefs.parkourV1?btn(old?'history':'legacy',old?'长赛道记录':'旧版记录'):''
 panel='history'
 const cards=sites.map((st,i)=>`<div>${st.name}<strong>${book.best[i]?(timed&&!jet&&!wire&&!snow&&!surfing?book.best[i].toFixed(2)+' s':book.best[i]):'—'}</strong></div>`).join('')
 const logs=book.logs.map((item,i)=>`<button class="row" data-action="historyReplay" data-id="${i}" data-old="${+old}" title="回放"><span>${new Date(item.date).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}</span>${sites[item.site].name}<b>${jet||wire||snow||surfing?(item.won?item.points+' 分':item.reason):timed?(item.won?(gp?'P'+item.rank+'　':'')+item.time.toFixed(2)+' s':'超时'):item.points}</b><em>${item.grade}</em>${icon('replay')}</button>`).join('')
 show('PERSONAL BEST',jet?'花式摩托艇记录':wire?'走钢丝记录':kayaking?'海洋皮划艇记录':surfing?'巨浪冲浪记录':gp?'F1 赛车记录':snow?'单板滑雪记录':moto?'越野摩托车记录':sky?'跳伞记录':park?(old?'跑酷记录 · 旧版':'跑酷记录'):wing?'飞行记录':'蹦极记录',`<h3>个人最佳</h3><div class="results">${cards}</div><h3>累计挑战 ${book.count} 次</h3>${logs?'<div class="history">'+logs+'</div><p>点击记录回放。用 A / D 切换关键时刻，Z / X 查看按键变化，T 接管练习。保留最近 30 次挑战。</p>':'<p>完成第一次挑战后，这里会显示你的成绩和全程回放。</p>'}${actions(btn('close','返回'),toggle,btn('start','开始挑战',true))}`)
}
function pause(){
 if(panel||!['ready','fly'].includes(mode))return
 panel='pause'
 show('PAUSED','已暂停',`<div class="row">${site.name}<span>${timed?site.length:site.height} m · ${site.level}</span></div>
 ${budget.lastFps?'<small>近期约 '+budget.lastFps+' 帧/秒　·　'+world.renderer.domElement.width+' × '+world.renderer.domElement.height+'　·　'+['流畅',prefs.adaptive?'均衡自动':'均衡固定','高清'][prefs.quality]+'</small>':''}
 <p>${jet?jetPause:wire?wirePause:kayaking?kayakPause:surfing?surfPause:gp?gpPause:snow?snowPause:moto?motoPause:sky?skyPause:park?'W 冲刺，A / D 移动，空格跳跃或翻越。S 滑铲，飞降时等提示变青再按 S 翻滚。失误退回本段起点，计时继续。':wing?'A / D 转向，W 俯冲，S 抬头。进入绿色高度区按空格开伞，伞下 W 加速、S 减速。':'按 A / D 让指针保持居中。拉绳前按住空格收身翻转，松开展体。'}</p>
 ${mode==='fly'&&!drill?'<button class="rewind" data-action="practice">↺　练习刚才这段 · T</button>':''}
 ${actions(drill?btn('restore',returnLabel()):btn('home','返回首页'),btn('retry',drill?'重练本段':'重新开始'),btn('close','继续',true))}`)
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
 if(jet){
   show('JET SKI  /  FREESTYLE CHASE',site.name+' · '+jetScore(s).reason,
     jetReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再赛一次',true)),false)
   return
 }
 if(wire){
   show('HIGH WIRE  /  BALANCE',site.name+' · '+s.reason,
    wireReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再走一次',true)),false)
   return
 }
 if(kayaking){
   show('SEA KAYAKING  /  PASSAGE',site.name+' · '+(s.won?'抵达终点':'挑战超时'),
    kayakReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再划一次',true)),false)
   return
 }
 if(surfing){
   show('BIG WAVE SURFING',site.name+' · '+s.reason,
    surfReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再冲一次',true)),false)
   return
 }
 if(gp){
   show('FORMULA  /  GRAND PRIX',site.name+' · '+(s.won?s.rank===1?'冠军':'第 '+s.rank+' 名':'挑战超时'),
     gpReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再赛一次',true)),false)
   return
 }
 if(snow){
   show('SNOWBOARD  /  FREERIDE',site.name+' · '+s.reason,
     snowReport(s,personal,previousBest)+actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry','再滑一次',true)),false)
   return
 }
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
 if(!air&&s.pullTurns>.04){
  const error=Math.round(360*(s.pullTurns-Math.max(1,s.flip)))
  const correction=s.pullTuck>.45?'拉绳前先展体':Math.abs(error)<8?'回正精准':error>0?'提前松开空格':'稍晚松开空格'
  tip='拉绳时 '+s.pullTurns.toFixed(2)+' 周，'+(error>0?'转过 ':error<0?'还差 ':'偏差 ')+Math.abs(error)+'°。'+correction+'。'
 }
 if(!air&&movie.previousForm)tip+=' 最佳一跳 '+movie.previousForm.turns.toFixed(2)+' 周，姿态 '+movie.previousForm.form+' 分。'
 if(wing)({info:data,meters,tip}=flightReport(s,summary))
 if(sky)({info:data,meters,tip}=skyReport(s,summary))
 show(sky?'SKYDIVE REPORT':wing?'FLIGHT REPORT':'JUMP REPORT',site.name+' · '+(wing&&s.auto&&s.landed?'辅助着陆':air?s.reason:points<400?'未达标':'挑战完成'),`
 <div class="total"><strong>${points}</strong><span>/ 1000<small>${personal?(previousBest?'个人新纪录':'首次成绩')+(previousBest?'  +'+(points-previousBest):''):previousBest?'个人最佳  '+previousBest:'尚无有效成绩'}</small></span><em>${grade}</em></div>
 <div class="results">${data.map(([n,v,u])=>`<div>${n}<strong>${air?v:v.toFixed(1)} <small>${u}</small></strong></div>`).join('')}</div>
 ${meters.map(([n,v,max])=>`<div class="row scoreline">${n}<div class="bar"><i style="width:${100*v/max}%"></i></div><b>${v}</b></div>`).join('')}
 ${profile()}<p>${tip}</p>
 ${actions(btn('home','返回首页'),btn('replay','回放',false,'replay'),btn('retry',wing?'再飞一次':'再跳一次',true))}`,false)
 if(!air){
  const formRow=all('#sheet .scoreline').at(-1)
  formRow.tabIndex=0;formRow.setAttribute('role','button');formRow.title='回看翻转与展体'
  formRow.onclick=()=>beginReplay(Math.max(0,(s.releaseAt||s.firstPull)-1))
  formRow.onkeydown=e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();formRow.click()}}
 }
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
 if(challenge&&challenge.day!==daily().day){home();tourMenu(1);return}
 running=true;drill=null;hide();resetInput()
 put('loadingText',wire?'正在载入钢丝路线':jet||kayaking?'正在载入海域':surfing?'正在载入浪点':sky?'正在载入跳区':timed?'正在载入赛道':'正在载入峡谷')
 $('loading').hidden=false
 try{
   if(item)site=(park&&!item.version?oldStreets:sites)[item.site]
   else site=sites[career.site]
   // The recorded controls must encounter the same gate geometry and dynamics.
   if(item&&!item.rules){
    if(jet&&!item.site)site=oldLagoon
    if(wing&&!item.site)site=oldValley
    if(moto||snow||gp||kayaking||surfing)site={...site,classic:true}
   }
   put('place',site.name);initInstruments(site)
   $('launch').querySelector('kbd').textContent=gp?'W':'空格'
   if(sky)skyStart(site)
   if(wing){$('gates').hidden=false;put('deployLabel','开伞')}
   if(park)parkStart(site)
   if(snow){snowStart(site);sound.prepareSnow()}
   if(jet)jetStart(site)
   if(wire)wireStart(site)
   if(kayaking)kayakStart(site)
   if(surfing)surfStart(site)
   if(gp)gpStart(site)
   if(moto)motoStart(site)
   world??=new World($('world'))
   await world.load(site,prefs)
   budget.reset(prefs.quality===1&&prefs.adaptive)
   dress(world.scene,item?(item.kit??0):prefs.kit)
   reward=null
   $('dailyCue').hidden=!challenge
   if(challenge){
    const idx=challenge.legs.indexOf(prefs.sport+'-'+career.site)
    put('dailyCue','今日三项 · '+dailyGoals[challenge.goals[idx]])
   }
   orbit=0;lag=0;clock=0
   if(item){fromLog=true;movie=item;beginReplay()}
   else{
     cam=prefs.cam;record=[];movie=null;frames=[];fromLog=false;review=new Review(prefs.sport,true)
     if(timed){s=jet?jetRace(site):wire?walk(site,seedFor()):kayaking?launchKayak(site):surfing?surf(site,seedFor()):gp?race(site):snow?board(site):moto?ride(site):run(site);setMode('ready')}
     else if(sky){s=drop(site,seedFor());setMode('ready')}
     else {
     s=wing?fly(site,seedFor()):jump(site,0,seedFor())
     s.load=1;put('action',wing?'开始滑翔':'按住蓄力')
     if(!wing)put('readyHint','指针进入橙色区时松开起跳')
     setMode('ready')
     if(!wing){
     $('target').style.left=(site.target-site.margin)*100+'%'
     $('target').style.width=site.margin*200+'%'
     }
     }
     review.read(s)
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
 s=jump(site,powerAt(site,charge),seedFor());charge=0;orbit=0;heights=[s.height]
 setMode('fly')
 sound.tone(224,49,.5,.75)
 flash(s.accuracy===1?'完美起跳':s.power<site.target?'起跳偏轻':'起跳偏重',1.25)
}
function flash(text,duration){notice=text;expiry=s.t+duration}
function finish(){
 movie={...(jet?jetScore(s):wire?wireScore(s):kayaking?kayakScore(s):surfing?surfScore(s):gp?raceScore(s):snow?snowScore(s):moto?rideScore(s):park?runScore(s):sky?dropScore(s):wing?flightScore(s):score(s)),site:career.site,seed:s.seed,power:s.power,date:Date.now(),rules:2,kit:prefs.kit,actions:record}
 earned=earns(prefs.sport,s,movie)
 reward=advanceTour(tour,prefs.sport+'-'+career.site,medal(prefs.sport,s,movie,earned),movie.grade,earned,challenge)
 if(earned)prefs.stamps[prefs.sport+'-'+career.site]=true
 if(review.trace&&s.won){
  career.paces??={};career.fastest??={}
  if(!career.fastest[career.site]||s.n<career.fastest[career.site]){
   career.fastest[career.site]=s.n;career.paces[career.site]=review.trace
  }
 }
 previousBest=career.best[career.site]
 personal=jet||wire||surfing||snow?s.won&&movie.points>previousBest:timed?s.won&&(!previousBest||movie.time<previousBest):(air?s.landed:movie.points>=400)&&movie.points>previousBest
 if(!timed&&!air){
  prefs.bestForm??={}
  movie.previousForm=prefs.bestForm[career.site]
  if(personal)prefs.bestForm[career.site]={turns:s.pullTurns||0,form:movie.form}
 }
 if(kayaking&&s.split)career.passage=s.split
 if(wing)(career.splits??={})[career.site]=review.splits
 if(gp)(career.corners??={})[career.site]=review.corners
 career.count++;if(personal)career.best[career.site]=timed&&!jet&&!wire&&!snow&&!surfing?movie.time:movie.points
 career.logs.unshift(movie);career.logs.length=Math.min(30,career.logs.length)
 save()
 if(!jet&&!wire&&!kayaking&&!gp&&!surfing){
  if(timed&&!s.won||air&&!s.landed||!timed&&!air&&movie.points<400)sound.tone(230,82,.35,.63)
  else sound.finish()
 }
 results()
}
function jumpInput(direction){
 const current=inputIndex(inputs,replayTime)
 const at=inputs[current]
 const next=direction>0?current+1:at&&replayTime-at.n*dt>1e-6?current:current-1
 if(!inputs[next])return
 replayTime=inputs[next].n*dt;watching=false;pinned=null;playUI();render()
}
function beginReplay(start=0){
 const trial=isTrial(movie)
 hide();setMode('replay');cam=trial?prefs.cam:2;orbit=0;frames=[];replayTime=start;pinned=null
 const state=jet?jetRace(site):wire?walk(site,movie.seed):kayaking?launchKayak(site):surfing?surf(site,movie.seed):gp?race(site):snow?board(site):moto?ride(site):park?run(site):sky?drop(site,movie.seed):wing?fly(site,movie.seed):jump(site,movie.power,movie.seed)
 review=new Review(prefs.sport)
 let i=0,a=0,b=0,c=false,sprint=false
 while(!state.end&&(!trial||state.n<movie.stop)){
   review.read(state);frames.push(snapshot(state))
   if(movie.actions[i]?.[0]===state.n){[,a,b,c,sprint]=movie.actions[i++]}
   if(jet)jetStep(state,a,b,c);else if(wire)walkStep(state,a,b);else if(kayaking)paddleStep(state,a,b,c);else if(surfing)surfStep(state,a,b);else if(gp)raceStep(state,a,b,c);else if(snow)snowboardStep(state,a,b,c,sprint);else if(moto)rideStep(state,a,b,c);else if(park)runStep(state,a,b,c,sprint);else if(sky)descend(state,a,b,c);else if(wing)flyStep(state,a,b,c);else advance(state,a,b)
 }
 review.read(state);frames.push(snapshot(state))
 inputs=replayInputs(prefs.sport,movie.actions)
 moment=review.focus()
 const m=review.events[moment]
 put('momentText',m?momentLabel(m):'拖动进度条选取练习起点')
 for(const b of all('#moments > button:is([data-action=prevMoment],[data-action=nextMoment],#momentText)'))b.disabled=!m
 $('scrub').step=timed?'any':'.01';$('scrub').max=state.t;watching=true;rate=trial?1:.5;playUI()
}
function playUI(){$('replay').firstElementChild.innerHTML=icon(watching?'pause':'play');put('rate',rate+'×')}
function endReplay(){
 if(isTrial(movie)){home();return}
 if(fromLog){const old=park&&!site.version;home();history(old);return}
 setMode('fly');render();results()
}
function close(){
 if(panel==='results')home();else if(panel==='drill'||panel==='prepare')restoreReplay();else hide()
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
 case 'retry':if(drill){practice();break}load();break
 case 'start':load();break
 case 'tryout':if(mode==='home')load(tryout(prefs.sport,career.site,site,prefs.kit));break
 case 'startTrialRace':if(mode==='replay'&&isTrial(movie))load();break
 case 'compete':select(movie.site);load();break
 case 'tour':tourMenu();break
 case 'cup':tourMenu(0,+button.dataset.id);break
 case 'tourTab':tourMenu(+button.dataset.id);break
 case 'tourRun':tourRun(button.dataset);break
 case 'tourEnd':{const tab=challenge?1:0;home();tourMenu(tab);break}
 case 'prize':home();tourMenu(2);break
 case 'equip':{
  const i=+button.dataset.id
  if(canWear(tour,i)){prefs.kit=i;save();tourMenu(2)}
  break
 }
 case 'passport':passport();break
 case 'stage':sport(+button.dataset.id);select(+button.dataset.site);load();break
 case 'moment':beginReplay();jumpMoment();break
 case 'prevInput':jumpInput(-1);break
 case 'nextInput':jumpInput(1);break
 case 'prevMoment':jumpMoment(-1);break
 case 'nextMoment':jumpMoment(1);break
 case 'jumpMoment':jumpMoment();break
 case 'practice':if(mode==='fly'||mode==='replay')practice();break
 case 'restore':restoreReplay();break
 case 'guide':guide();break
 case 'close':close();break
 case 'settings':settings();break
 case 'bindings':bindings();break
 case 'bind':bindings(button.dataset.key);break
 case 'resetKeys':prefs.bindings={};save();bindings();break
 case 'history':history();break
 case 'legacy':history(true);break
 case 'historyReplay':load((+button.dataset.old?prefs.parkourV1:career).logs[Number(button.dataset.id)]);break
 case 'sound':prefs.mute=!prefs.mute;muteUI();save();break
 case 'option':{
  const {key,id}=button.dataset;prefs[key]=typeof prefs[key]==='boolean'?!!+id:+id
  const top=$('sheet').scrollTop;muteUI();save();settings();$('sheet').scrollTop=top;break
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
 if(e.target===$('modal')&&!['results','prepare','drill'].includes(panel))close()
})
$('scrub').oninput=e=>{const at=+e.target.value;replayTime=timed&&frames.at(-1).t-at<1e-6?frames.at(-1).t:at;watching=false;pinned=null;playUI()}
function hold(code,on,source,cancel=false){
 if(panel||running||mode!=='fly'&&mode!=='ready')return
 if(!held.change(code,on,source,cancel))return
 if(code==='Shift'){
  $('fine').classList.toggle('held',on)
  return
 }
 // Launch and charge are already handled below. Never replay that press
 // as a tuck, boost or grab when the first game tick runs.
 if(mode==='ready'&&code==='Space')held.taps.delete(code)
 if(cancel&&code==='Space'&&charging){charging=false;charge=0;return}
 if((jet||kayaking||gp||moto||snow)&&code==='KeyW'&&on&&mode==='ready'){
   sound.begin();orbit=0;setMode('fly')
 }
 if(timed&&code==='Space'&&mode==='ready'){
   if(on){sound.begin();if(!jet&&!wire&&!kayaking&&!gp&&!surfing)sound.tone(412,824,.18,.26);orbit=0;setMode('fly')}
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
   if(sky&&on)queued=skyInput(s,code,queued,flash)
   if(timed&&!jet&&!wire&&!gp&&!surfing&&code==='Space'&&on)queued=true
   if(park&&code==='KeyS'&&on)slideTap=true
   if(wing&&code==='Space'&&on&&!s.opened){
    if(openZone(s))queued=true
    else flash('高度过高　先穿越航环',1.15)
   }
   for(let [id,key] of jet?jetButtons:wire?wireButtons:kayaking?kayakButtons:surfing?surfButtons:gp?gpButtons:snow?snowButtons:moto?motoButtons:park?parkButtons:sky?[...wingButtons,...spinKeys]:wing?wingButtons:[['left','KeyA'],['right','KeyD'],['tuck','Space']])$(id).classList.toggle('held',held.has(key))
 }
}
for(const [id,key] of [...jetButtons,...wireButtons,...kayakButtons,...surfButtons,...gpButtons,...snowButtons,...spinKeys,...motoButtons,...parkButtons,...wingButtons,['fine','Shift'],['launch','Space'],['left','KeyA'],['right','KeyD'],['tuck','Space']]){
 const el=$(id)
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);hold(gp&&id==='launch'?'KeyW':key,true,e.pointerId)}
 el.onpointerup=e=>hold(gp&&id==='launch'?'KeyW':key,false,e.pointerId)
 el.onlostpointercapture=el.onpointercancel=e=>hold(gp&&id==='launch'?'KeyW':key,false,e.pointerId,true)
}
$('hud').onpointerdown=e=>{
 if(!panel&&!e.target.closest('button,input')){drag={x:e.clientX,orbit};$('hud').setPointerCapture(e.pointerId)}
}
$('hud').onpointermove=e=>{if(drag)orbit=drag.orbit+5*(e.clientX-drag.x)/innerWidth}
$('hud').onlostpointercapture=()=>drag=null
const controls={Shift:'微调',KeyW:'前进 / 加速',KeyS:'制动 / 收步',KeyA:'向左',KeyD:'向右',Space:'动作',KeyQ:'花式 Q',KeyE:'花式 E'}
const keyName=code=>code==='Space'?'空格':code.replace(/^Key|^Digit/,'')
let capture=''
function bindings(key=''){
 panel='bindings';capture=key
 const rows=Object.entries(controls).map(([k,name])=>{
  const custom=Object.keys(prefs.bindings||{}).find(code=>prefs.bindings[code]===k)
  return `<div class="row">${name} · ${keyName(k)} <button data-action="bind" data-key="${k}">${key===k?'请按新键…':custom?keyName(custom):'添加按键'}</button></div>`
 }).join('')
 show('KEYBOARD','自定义备用键',rows+'<p>保留默认操作和屏幕提示。点击添加按键，再按一个未占用的字母或数字键。Esc 取消。</p>'+actions(btn('resetKeys','恢复默认'),btn('settings','完成',true)))
}
const mapped=code=>(mode==='fly'||mode==='ready'?prefs.bindings?.[code]:null)||keys[code]||code
const keys={ShiftLeft:'Shift',ShiftRight:'Shift',ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'}
window.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||running||!(e.target instanceof Element))return
 if(panel==='bindings'&&capture){
  e.preventDefault()
  if(e.code==='Escape'){bindings();return}
  if(!/^(Key[A-Z]|Digit[0-9])$/.test(e.code)||controls[e.code]||['KeyV','KeyC','KeyR','KeyF','KeyM','KeyT'].includes(e.code)){
   $('sheet').querySelector('p').textContent='该键已保留，请换一个字母或数字。';return
  }
  prefs.bindings??={}
  for(const [k,v] of Object.entries(prefs.bindings))if(v===capture)delete prefs.bindings[k]
  prefs.bindings[e.code]=capture;save();bindings();return
 }
 const code=mapped(e.code)
 if(e.repeat){if(code==='Space')e.preventDefault();return}
 if(code==='Escape'){if(panel)close();else if(mode==='replay')endReplay();else pause();return}
 if((code==='Space'||code==='Enter')&&e.target.closest('button'))return
 if(code==='KeyF'||code==='KeyM'){act(code==='KeyF'?'full':'sound');if(panel==='settings')settings();return}
 if(panel){
  if(panel==='pause'&&mode==='fly'&&code==='KeyT'&&!drill){practice();return}
  if(panel==='prepare'&&(code==='Enter'||code==='Space')){e.preventDefault();hide()}
  else if((code==='Enter'||code==='KeyR')&&(panel==='results'||panel==='drill'))act('retry')
  return
 }
 if(code==='KeyV'&&mode!=='home'){prefs.hud=(prefs.hud+1)%3;muteUI();save();return}
 if(code==='Space')e.preventDefault()
 if(mode==='home'){
   if(code==='KeyT')act('tryout')
   if(code==='KeyJ')sport(jetId)
   if(code==='KeyH')sport(wireId)
   if(code==='KeyK')sport(kayakId)
   if(/^Digit[1-8]$/.test(code))sport(Number(code.at(-1))-1)
   if(code==='KeyA'||code==='KeyD')act(code==='KeyA'?'prev':'next')
   if(code==='Enter'||code==='Space')act('start')
 }else if(code==='KeyC')act('camera')
 else if(mode==='replay'){
  if(code==='Enter'&&isTrial(movie))act('startTrialRace')
  if(code==='Space')act('play')
  if(code==='KeyT')act('practice')
  if(code==='KeyZ'||code==='KeyX')jumpInput(code==='KeyZ'?-1:1)
  if(code==='KeyA'||code==='KeyD')jumpMoment(code==='KeyA'?-1:1)
 }
 else if(code==='KeyT'&&mode==='fly'&&!drill)practice()
 else if(code==='KeyR')act('retry')
 else hold(code,true,e.code)
})
window.addEventListener('keyup',e=>hold(mapped(e.code),false,e.code))
window.addEventListener('blur',()=>{
 resetInput();pause()
 if(mode==='replay'){watching=false;playUI()}
})
window.addEventListener('resize',()=>{if(world?.site){budget.settle();world.resize(prefs.quality,budget.scale);if(mode!=='home')render()}})
function tickFlight(){
 const a=pad.steer(held,prefs),b=held.axis('KeyS','KeyW',prefs)
 const old=record.at(-1),gate=s.gate,hit=s.hit,opened=s.opened
 if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
 flyStep(s,a,b,queued);queued=false;heights.push(s.height)
 if(s.gate>gate&&!s.opened){
   const good=s.hit>hit
   const last=career.splits?.[career.site]?.[gate]
   const delta=last?s.splitTime-last[0]:0,drop=last?s.lostHeight-last[1]:s.lostHeight
   const time=last?(delta>0?'慢 ':'快 ')+Math.abs(delta).toFixed(2):s.splitTime.toFixed(2)
   const height=last?(drop>=0?'多降 ':'少降 ')+Math.abs(drop).toFixed(0):'下降 '+drop.toFixed(0)
   const route=good&&site.gates[gate].low?(s.lowLine?'低位快线':'高位稳线'):''
   flash((route||(good?'穿环':'漏环'))+' · '+(last?'比上局':'')+time+' s · '+height+' m',1.7)
   if(good){sound.tone(548,625,.15,.36);sound.tone(822,880,.13,.45,.115)}
   else sound.tone(220,125,.16,.33)
 }
 if(!opened&&s.opened){sound.tone(194,36,.58,1.4);sound.tone(68,56,.38,.44,.64)}
}
function tick(){
 if(jet){
   const a=pad.steer(held,prefs),b=+held.sample('KeyW')-held.sample('KeyS')
   const c=+held.sample('Space')-held.sample('KeyQ'),old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==c)record.push([s.n,a,b,c])
   jetStep(s,a,b,c)
   return
 }
 if(wire){
   const a=pad.steer(held,prefs),b=+held.sample('KeyW')-held.sample('KeyS')
   const old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b)record.push([s.n,a,b])
   walkStep(s,a,b)
   return
 }
 if(kayaking){
   const a=pad.steer(held,prefs),b=+held.sample('KeyW')-held.sample('KeyS')
   const old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
   paddleStep(s,a,b,queued);queued=false
   return
 }
 if(surfing){
   const a=-pad.steer(held,prefs),b=held.sample('Space'),old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b)record.push([s.n,a,b])
   surfStep(s,a,b)
   return
 }
 if(gp){
   const a=pad.steer(held,prefs)
   const b=held.sample('KeyS')?-1:+held.sample('KeyW'),boost=held.sample('Space'),old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==boost)record.push([s.n,a,b,boost])
   raceStep(s,a,b,boost)
   return
 }
 if(snow){
   const a=pad.steer(held,prefs),b=+held.sample('KeyW')-held.sample('KeyS')
   const twist=+held.sample('KeyE')-held.sample('KeyQ'),old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued||old[4]!==twist)record.push([s.n,a,b,queued,twist])
   snowboardStep(s,a,b,queued,twist);queued=false
   return
 }
 if(moto){
   const a=pad.steer(held,prefs),b=+held.sample('KeyW')-held.sample('KeyS')
   const old=record.at(-1),{faults,jumps,next,sector}=s
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
   rideStep(s,a,b,queued);queued=false
   if(faults!==s.faults)sound.tone(146,38,.46,.54)
   else if(jumps!==s.jumps){sound.footfall(false);sound.tone(98,40,.43,.23)}
   else if(next!==s.next&&s.air)sound.tone(160,362,.085,.18)
   else if(sector!==s.sector)sound.tone(630,960,.16,.23)
   return
 }
 if(park){
   const a=pad.steer(held,prefs),b=slideTap||held.sample('KeyS'),fast=held.sample('KeyW')
   const old=record.at(-1),steps=Math.floor(s.steps)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued||old[4]!==fast)record.push([s.n,a,b,queued,fast])
   runStep(s,a,b,queued,fast);queued=slideTap=false;runTickSound(sound,s,steps)
   return
 }
 if(sky){
   const a=pad.steer(held,prefs),b=held.axis('KeyS','KeyW',prefs)
   const old=record.at(-1)
   if(!old||old[1]!==a||old[2]!==b||old[3]!==queued)record.push([s.n,a,b,queued])
   skyTick(s,a,b,queued,sound,flash);queued=false;heights.push(s.height)
   return
 }
 if(wing){tickFlight();return}
 const a=pad.steer(held,prefs),b=held.sample('Space')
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
}
function render(){
 if(mode==='fly'||mode==='ready'){
  const amount=mode==='fly'?Math.round((record.at(-1)?.[1]||0)*(surfing?-100:100)):0
  $('fine').style.setProperty('--stick',amount/2+'%')
 }
 renderGame()
 if(mode==='replay'&&isTrial(movie))put('phase',replayTime>=frames.at(-1).t?'演示结束 · 可拖动重看':'实机演示 · 可接管')
}
function renderGame(){
 if(!world||mode==='home')return
 let state=mode==='fly'&&!panel?liveFrame(prefs.sport,s,lag,record.at(-1)):s
 if(mode==='replay'){
   const f=replayTime===frames.at(-1).t?frames.length-1:replayTime/dt,idx=Math.min(Math.floor(f+1e-7),frames.length-1)
   state=betweenTicks(prefs.sport,frames[idx],frames[idx+1],f-idx)
   const idxKey=inputIndex(inputs,replayTime),input=inputs[idxKey]
   const magnitude=Math.abs(recordedAxis(movie.actions,replayTime))
   const pitch=air?Math.abs(recordedAxis(movie.actions,replayTime,2)):0
   const amount=(magnitude>0&&magnitude<1?' 横向 '+Math.round(magnitude*100)+'%':'')+
    (pitch>0&&pitch<1?' 俯仰 '+Math.round(pitch*100)+'%':'')
   put('replayKeys','操作 · '+(state.end?'结束':displayedKeys(inputs,idxKey,replayTime)+amount))
   $('replayInputs').firstElementChild.disabled=idxKey<0||idxKey===0&&replayTime<=input.n*dt+1e-6
   $('replayInputs').lastElementChild.disabled=idxKey+1>=inputs.length
   $('scrub').value=replayTime
   const time=displayedTime(f,prefs.sport),end=displayedTime(frames.at(-1).n,prefs.sport)
   put('clock',(gp&&time===0?'待发车':time.toFixed(2))+' / '+end.toFixed(2)+' s')
 }
 // Pause, rewind and slow motion share the exact same camera and particle time.
 world.replayFrames=mode==='replay'?frames:null
 const sceneTime=mode==='ready'?clock:state.t
 if(jet){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cams[cam]);jetHUD(state,mode);return
 }
 if(wire){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cams[cam]);wireHUD(state,mode);return
 }
 if(kayaking){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cams[cam]);kayakHUD(state,mode,career.passage);return
 }
 if(surfing){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cams[cam]);surfHUD(state,mode);return
 }
 const {height,speed,load,t,vy,locked,roll,bounces}=state
 if(snow){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cams[cam]);snowHUD(state,mode);return
 }
 if(gp){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cam===1?'座舱视角':cams[cam]);gpHUD(state,mode,prefs.motion,mode==='fly'?career.corners?.[career.site]:null);return
 }
 if(moto){
   const shutter=mode==='replay'?(watching?frameDuration*rate*.5:0):frameDuration*.5
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit,shutter)
   put('cam',cams[cam]);motoHUD(state,mode);return
 }
 if(park){
   world.draw(state,cam,sceneTime,0,prefs.motion,orbit)
   put('cam',cam===2?'侧跟视角':cams[cam]);parkHUD(state,mode);return
 }
 const power=air?0:powerAt(site,charge)
 world.draw(state,cam,sceneTime,power,prefs.motion,orbit)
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
 if(prefs.pad&&!panel&&!running&&(mode==='ready'||mode==='fly'))pad.poll(connected(),hold,act,pause)
 if(panel||running||mode==='home'){sound.tick(null,mode,true);return}
 if((mode==='fly'||mode==='replay'&&watching)&&budget.observe(elapsed))world.resize(prefs.quality,budget.scale)
 frameDuration=lerp(frameDuration,clamp(elapsed,1/180,1/24),.18)
 clock+=elapsed
 if(mode==='ready'&&charging){
   const wasInZone=Math.abs(powerAt(site,charge)-site.target)<=site.margin
   charge+=elapsed
   if(!wasInZone&&Math.abs(powerAt(site,charge)-site.target)<=site.margin)sound.tone(740,810,.10,.093)
 }
 if(mode==='fly'){
   if(prefs.pad===2)pad.before(s)
   lag+=elapsed
   while(lag>=dt&&!s.end&&!panel){
    if(!drill&&s.n%24===0){
     recent.push(snapshot(s))
     if(recent.length>21)recent.shift()
    }
    world.trace?.buffer.write(s)
    tick();if(prefs.pad===2)pad.after(prefs.sport,s)
    held.finishTick();lag-=dt;review.read(s)
    if(drill){if(s.end||s.n>=drill.until)drillEnd()}
    else if(s.end)finish()
   }
   if(prefs.pad===2)pad.flush()
 }
 if(mode==='replay'&&watching){
   replayTime=Math.min(frames.at(-1).t,replayTime+elapsed*rate)
   if(replayTime>=frames.at(-1).t){watching=false;playUI()}
 }
 // Sound and image observe this frame's committed step.
 sound.tick(mode==='replay'?frames[Math.floor(replayTime/dt)]:s,mode,panel||running||mode==='replay'&&!watching)
 render()
 if(mode==='fly')paceHUD()
}
requestAnimationFrame(loop)
