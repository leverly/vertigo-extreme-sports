// Local evidence and voluntary playtest notes. No analytics or network code.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {frames} from './field-stills.mjs'
import {createHash} from 'node:crypto'
const dir='.build/matchplay/'
const json=async(path)=>JSON.parse(await readFile(dir+path,'utf8'))
const past=await json('past/shots.json'),current=await json('current/shots.json'),runs=await json('release-check/runs.json')
assert.deepEqual(current,past)
assert.equal(new Set(runs.map(r=>r.key)).size,33)
const sha=async path=>createHash('sha256').update(await readFile(path)).digest('hex')
const ids=[0,1,2,11,3,4,5,6,7,9,10]
const names=['高空蹦极','翼装飞行','直升机跳伞','高空走钢丝','城市跑酷','越野摩托车','单板滑雪','F1 赛车','巨浪冲浪','花式摩托艇','海洋皮划艇']
const shortcuts=['bungee','wingsuit','skydive','highwire','parkour','moto','snowboard','f1','surf','jetski','kayak']
const prompts=[
 '按住空格收身，松开展体。能否预判绳索绷紧和回弹？',
 '从光环侧边切入，再小幅反向。能否感到侧风和转向的区别？',
 '交替按 Q、E 翻滚。哪一刻能确认上一圈已完成？',
 '在阵风中按 S 收步，用 A、D 调杆。能否看清重心变化？',
 '冲刺翻越后接滑铲。起跳边、落脚和下一道横梁清楚吗？',
 '坡顶前压簧，离地后松开油门。能否分辨两轮先后触地？',
 '压刃过门，起跳转体后松键。板刃和雪痕能否帮助判断方向？',
 '出弯加速后松油门，进弯前制动。能否从车身和赛道看出减速？',
 '沿浪壁切线，入管时压低。白沫有没有挡住前方路线？',
 '起跳前按住空格，进入绿区时松手。能否预判着水角度？',
 '在横浪提示出现时压桨，再试一次错过浪峰。速度和倾斜的差别清楚吗？'
]
const stamps=[0,0,2,1,0,1,2,2,0,0,2]
const summary={web:await sha('极境网页版.html'),game:await sha('VERTIGO.app/Contents/Resources/Game/game.js'),runs,current}
assert.equal(summary.game,await sha('dist/game.js'))
assert.equal(summary.web,await readFile(dir+'release-check/build.txt','utf8'))
await mkdir('qa/tryout',{recursive:true})
await writeFile('qa/tryout/实机取样.json',JSON.stringify(summary,null,2))
const img=async path=>'data:image/webp;base64,'+(await sharp(path).resize(1024).webp({quality:83}).toBuffer()).toString('base64')
const games=[]
for(const [j,id] of ids.entries()){
 const courses=[]
 for(let k=0;k<3;k++){
  const key=id+'-'+k,{name,state}=current.find(r=>r.key===key)
  const run=runs.find(r=>r.key===key)
  assert.equal(run.name,name)
  courses.push({key,name,time:state[0]/120,length:run.duration,
   cover:await img('public/'+frames.find(f=>f.key===key).path),live:await img(dir+'current/'+key+'.jpg')})
 }
 games.push({name:names[j],link:shortcuts[j],prompt:prompts[j],courses,videoIndex:stamps[j]})
}
const html=await readFile('tools/tryout-view.html','utf8')
await writeFile('qa/极境-实机复盘与回访.html',html.replace('/*GAMES*/',()=>JSON.stringify(games)).replaceAll('BUILD_ID',summary.web.slice(0,12)))
