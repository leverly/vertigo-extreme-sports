// Public UI only. Play on an isolated offline page and advance the normal frame callbacks.
import {strict as assert} from 'node:assert'
import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
const folder='.build/round2/post'
await mkdir(folder,{recursive:true})
const browser=await chromium.launch({channel:'chromium',args:['--mute-audio','--enable-gpu','--use-angle=metal']})
try{
 const p=await browser.newPage({viewport:{width:1280,height:800},offline:true,hasTouch:true})
 await p.addInitScript(()=>{
  let q=[],now=0
  window.requestAnimationFrame=fn=>q.push(fn)
  window.step=n=>{while(n--){now+=100;const queue=q;q=[];queue.forEach(f=>f(now))}}
 })
 const errors=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 const snap=async name=>{await p.waitForTimeout(210);await p.screenshot({path:folder+'/'+name+'.jpg',quality:89})}
 const tick=async n=>{while(n>0){await p.evaluate(k=>window.step(k),Math.min(30,n));n-=30}}
 const key=k=>p.keyboard.press(k),down=k=>p.keyboard.down(k),up=k=>p.keyboard.up(k)
 const wait=mode=>p.waitForFunction(m=>document.body.dataset.mode===m&&document.querySelector('#loading').hidden,mode,{polling:50,timeout:15000})
 const act=async a=>p.locator('[data-action="'+a+'"]:visible').first().evaluate(b=>b.click(),null,{timeout:1800})
 const read=id=>p.locator('#'+id).innerText({timeout:1600})
 const data=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('vertigo-v1')))
 const load=async k=>{await key(k);await key('Enter');await wait('ready');await tick(2)}
 const result=async (shot,status,match)=>{
  const msg=await read('practiceResult')
  console.log(shot,msg.replaceAll('\n',' '))
  await snap(shot);assert.equal(await p.locator('#practiceResult').getAttribute('data-status'),status)
  assert.match(msg,match)
 }
 const cover=async()=>{
  const before=await read('sheet')
  await p.mouse.click(22,412);await tick(4)
  assert.ok(await p.locator('#modal').isVisible())
  assert.equal(await read('sheet'),before)
 }
 await p.goto(pathToFileURL(process.argv[2]||'极境网页版.html').href+'#surf');await tick(1)
 await load('8');await key('Space');await tick(155)
 await snap('surf-result');assert.match(await read('sheet'),/12.93 s.*被浪头拍倒/)
 await act('moment');await wait('replay');await tick(1)
 await snap('surf-replay');assert.match(await read('clock'),/9[.]84/)
 await key('a');await key('t');assert.match(await read('drillHint'),/转向点/)
 await key('Escape');await key('d');await key('t');assert.match(await read('drillHint'),/被浪头拍倒/)
 await cover();await key('Enter');await down('Space');await tick(72);await up('Space');await tick(51)
 await result('surf-clear','done',/穿过第 1 段浪管/)
 await key('Escape');await key('Escape');await act('home');await wait('home')
 await key('ArrowRight');await act('history');await act('historyReplay');await wait('replay');await tick(1)
 const title=await read('place')
 await act('jumpMoment');await key('t');await key('Enter');await tick(52)
 await result('surf-fall','miss',/被浪头拍倒/);await cover()
 await act('compete');await wait('ready');await tick(2)
 assert.equal(await read('place'),title);assert.equal(title,'翡翠浪湾')
 await snap('surf-return');await act('back');await wait('home')
 await load('j');await down('w');await tick(580);await up('w')
 const records=await data()
 await act('moment');await wait('replay');await tick(1)
 for(const [name,status,match] of [['straight','miss',/漏过第 3/],['correct','done',/通过第 3/],['slow','pending',/尚未到达/]]){
  await key('t');await key('Enter');const k=name==='slow'?'s':'w';await down(k)
  if(name==='correct'){await down('a');await tick(6);await up('a')}
  await tick(124);await up(k);await result('jet-'+name,status,match)
  await key('Escape');await wait('replay');await tick(1)
 }
 assert.deepEqual(await data(),records)
 for(const [width,height] of [[1920,1080],[1280,720],[844,390],[390,844],[320,568]]){
  await p.setViewportSize({width,height});await tick(1)
  await snap('replay'+width)
  const blocked=await p.evaluate(()=>[...document.querySelectorAll('#moments button,#replay button,#scrub')].flatMap(el=>{
   const {x,y,width,height}=el.getBoundingClientRect()
   if(!width||el.disabled)return []
   const hit=document.elementFromPoint(x+width/2,y+height/2)
   return hit?.closest('button,input')===el&&x>=0&&y>=0&&x+width<=innerWidth&&y+height<=innerHeight?[]:[el.outerHTML.slice(0,80)]
  }))
  assert.deepEqual(blocked,[],'replay '+width+' '+blocked)
 }
 await p.touchscreen.tap(...await p.locator('[data-action=endReplay]').evaluate(b=>{const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}))
 assert.match(await read('sheet'),/第二名/)
 await p.setViewportSize({width:1280,height:800});await act('home')
 await load('7');await down('w');await tick(115);await up('w')
 await key('t');await snap('gp-start')
 assert.match(await read('drillHint'),/7.77 s.*T1/)
 await key('Enter');await down('s');await tick(122);await up('s')
 await result('gp-stop','pending',/尚未到达.*T1/)
 await key('Escape');assert.match(await read('sheet'),/已暂停/);await act('home')
 await load('6');await down('w');await tick(170);await up('w');await key('t')
 await snap('snow-target');assert.match(await read('drillHint'),/第 5 道旗门/)
 await key('Escape');await act('home')
 await load('3');await key('Space');await tick(25);await key('q');await tick(168)
 await key('Space');await tick(246);await key('Space');await tick(28)
 await snap('sky-one');console.log('sky',await read('sheet'))
 assert.match(await read('sheet'),/868/);assert.equal((await data()).stamps['2-0'],undefined)
 await act('moment');await wait('replay');await key('z');await tick(1)
 assert.match(await read('replayKeys'),/点按 Q|松键/);await key('z');await tick(1)
 assert.match(await read('replayKeys'),/Q/);assert.match(await read('clock'),/2.50/)
 await snap('sky-input');await key('x');await tick(1);assert.match(await read('clock'),/2.51/)
 await key('Escape');await act('home')
 await load('h');await key('Space');await tick(145);await act('moment');await key('t');await key('Enter');await tick(55)
 await result('wire-end','miss',/失去平衡/);await cover()
 await key('Escape');await wait('replay');await key('Escape');await act('home')
 await load('1');await down('Space');await tick(9);await up('Space')
 await down('Space');await tick(11);await up('Space');await tick(193)
 await act('moment');await key('t');await key('Enter');await tick(121)
 await result('bungee-none','pending',/未完成一周/)
 await key('r');await key('Enter');await down('Space');await tick(11);await up('Space');await tick(111)
 await result('bungee-form','done',/姿态 199 分/)
 await key('Escape');await key('Escape');await act('home')
 await load('4');await key('Space');await tick(31)
 assert.equal(await p.locator('#runPrompt').getAttribute('class'),'now')
 await tick(1);await snap('park-late')
 assert.match(await read('runCue'),/已错过翻越时机/)
 assert.equal(await p.locator('#runPrompt').getAttribute('class'),'')
 await key('Escape');await act('home')
 await load('5');await down('w');await tick(755);await up('w')
 await act('moment');await key('t');await key('Enter');await tick(122)
 await result('moto-correct','done',/103 → 0/)
 await key('Escape');await key('Escape');await act('home')
 await load('2');await key('Space');await tick(390);await snap('wing-auto')
 assert.match(await read('sheet'),/辅助着陆/)
 await act('home');await load('k');await down('w');await tick(145);await up('w')
 await key('t');await snap('kayak-target');assert.match(await read('drillHint'),/第 1 道横浪/)
 await key('Enter');await down('w');await tick(14);await key('Space');await tick(110);await up('w')
 await result('kayak-brace','done',/压桨稳艇/)
 assert.deepEqual(errors,[])
 console.log('Round 2 offline checks passed')
}finally{await browser.close()}
