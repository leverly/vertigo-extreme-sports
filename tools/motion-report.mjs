// Build a local, linkable review with the paired movie, measurement tables,
// and discipline-specific checks. The only media dependency is the MP4.
import {readFile,writeFile,copyFile} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
const dir='qa/motion'
const load=async f=>JSON.parse(await readFile(f,'utf8'))
const chapters=await load(dir+'/chapters.json')
const readRun=async label=>{
 const target=dir+'/'+label+'.json'
 await copyFile('.build/kinetics/'+label+'/report.json',target)
 return load(target)
}
const a=await readRun('before'),b=await readRun('after')
const route=r=>r.results.map(({id,tick,width,height})=>[id,tick,width,height])
assert.deepEqual(route(a),route(b));assert.equal(a.results.length,33)
assert.deepEqual(a.results.filter(r=>!r.i).map(r=>r.id),chapters.map(c=>c.id))
const median=r=>r.results.map(row=>row.load).sort((l,r)=>l-r)[16]
const sum=r=>r.results.reduce((n,row)=>n+row.triangles,0)
const notes=[
 '绳索绷紧前看脚踝风带和谷底的相对运动。回弹时检查受力方向是否读得出来。',
 '看翼尖、脚部风带和光环之间的相对位移。留心穿环后能否立即认出下一目标。',
 '看姿态翻转、伞包与靶场。腕脚轮廓要能和背景分开，低空还要保留靶区参照。',
 '看杆端与钢丝上的风带。风向要和横移一致，不能靠大幅晃动镜头提示失衡。',
 '看脚底离开前一段屋顶、落地扬尘和下一次起跳边界。跌落时不应穿过楼面。',
 '看离地时车辙中断，落地后随轮胎恢复。远处碎石可以少画，坡唇和旗门必须保留。',
 '看换刃轨迹、板下投影和腾空后的回正。雪沟宽度取决于压刃和刹车，飞越断崖时不能画出连线。',
 '看追近前车时的相对速度和弯心。另在重刹、侧滑和霓虹雨港复核双轮印与排水，不给直行车辆强加甩尾效果。',
 '看腰部压低、浪壁方向与尾沫的曲线。浪花随真实切线生成，不能盖住前方浪管。',
 '看每次划桨时左右尾波如何交替变化。横浪要能和浮标分开，艇身不应穿过水面。',
 '看艇身离水、翻转、回正和重新接触水面的时机。尾流在空中中断，入水再展开。'
]
const delta=(old,v)=>((v>old?'+':'')+((v/old-1)*100).toFixed(1)+'%').replace('-','−')
const num=n=>n.toLocaleString('en-US')
const max95=r=>Math.max(...r.results.filter(t=>!t.i).map(t=>t.ms95))
const periods=r=>r.results.reduce((n,row)=>n+(row.over33||0),0)
const buttons=chapters.map(({sport,second},i)=>`<button data-id="${i}" aria-pressed="${i===0}"><span>${String(second).padStart(2,'0')}s</span>${sport}</button>`).join('')
const table=b.results.map(({name,tick,triangles,ms95,load,calls},i)=>{
 const ref=a.results[i]
 return `<tr><th scope="row">${name}</th><td>${(tick/120).toFixed(2)}</td><td>${num(ref.triangles)}</td><td>${num(triangles)}</td><td>${delta(ref.triangles,triangles)}</td><td>${ref.calls} → ${calls}</td><td>${ref.load} → ${load}</td><td>${ms95?ref.ms95+' → '+ms95:'—'}</td></tr>`
}).join('')
let html=await readFile('tools/motion-report.html','utf8')
const data={chapters,notes}
const launch=await load(dir+'/ready.json').catch(()=>null)
function entrance(version){
 const times=launch.runs.filter(r=>r.version===version).flatMap(r=>r.times.map(t=>t.ms)).sort((a,b)=>a-b)
 assert.equal(times.length,22)
 return (times[10]+times[11])/2
}
const entry=launch?`<p><strong>完整网页的等待时间。</strong> 两版交替运行四轮，使用 1440 × 900 离线页面。每轮依次进入 11 个项目的首场，从点击“开始挑战”计到准备画面出现后的下一次刷新。每版各 22 次，等待中位数从 ${entrance('before')} ms 到 ${entrance('after')} ms。<a href="motion/ready.json">查看逐次记录及版本</a>。这组测试包含实际界面，使用内嵌资源，场次和载入路径与上面的引擎测试不同，不能混算。</p>`:''

for(const [key,value] of Object.entries({data:JSON.stringify(data),entry,table,buttons,browser:b.browser,renderer:b.renderer,tri:delta(sum(a),sum(b)),loads:median(a)+' → '+median(b),tail:max95(a)+' → '+max95(b),drops:periods(a)+' → '+periods(b)}))html=html.replaceAll('{{'+key+'}}',()=>value)
await writeFile('qa/画面与体感复盘.html',html)
console.log('11 sports 33 sites',median(a),median(b),sum(a),sum(b),periods(a),periods(b),max95(b))
