import sharp from 'sharp'
import {frames,framePath} from './field-stills.mjs'
import {readFile,writeFile} from 'node:fs/promises'
const dir='qa/field/'
const meta=JSON.parse(await readFile(dir+'timing.json','utf8'))
const notes={
 0:['拉绳前的姿态','拉近自由落体跟拍。绳索吃力时留出回弹空间，减小大过载时的高频滚转。','翻身后松开收身键，观察头脚方向和绳索张紧时刻。'],
 1:['飞行员和下一道环','下移跟拍瞄准点，给脚部留边。开伞后退出两侧速度模糊。','在岔路转向，对比双环与翼尖是否仍然分开。'],
 2:['离机与开伞','缩短自由落体跟随和环绕距离，开伞时再退至伞翼之外。降低离机振动。','交替翻滚后开伞，观察伞面与落点能否同时辨认。'],
 3:['障碍后的视野','翻过的矮墙不再横在追踪镜头前，限制相机横移，避开吊塔立柱。','切到吊塔工区。通过吊装区后立刻寻找下一道障碍。'],
 4:['飞坡和落地','降低平路追车机位，在腾空后让出落地空间。第一人称视野随实际速度展开。','接近坡顶时收油，再留意后轮、避震和落地点。'],
 5:['板刃与雪面','降低雪道跟拍高度，靠近板刃，减轻大落差接地时的突然抬头。','在旗门前反向换刃，观察雪粉和滑痕的方向变化。'],
 6:['高速入弯','追车视点随车速向前延伸，降低灯牌与湿地高光溢出。保留独立赛车渲染流程。','试跑霓虹雨港，检查刹车灯、弯心与反光能否区分。'],
 7:['贴浪与穿管','跟随镜头抵消部分短波起伏，保留浪壁落差。淡出太近的水雾，突出板刃。','连续上切、下切，再压低入管，观察浪肩和白水的相对运动。'],
 9:['翻转与回正','腾空时移向侧面，让骑手从艇底后露出。下落阶段提早转回航向。修正侧向岸景的镜像重复。','越过第一道浪峰后松键，检查着水前能否找到下一道门。'],
 10:['浪背和浮标','收近船尾机位，降低冲击抖动。按同一投影定位浮标，修复横向转头时的镜像接缝。','斜穿浪头时压桨，观察船体倾斜与目标浮标。'],
 11:['钢丝与平衡杆','保留两端杆尖所需的横向空间，减小随步升降与地平线倾斜，关闭速度模糊。','阵风到来先收步，核对画面和手里的反向修正。']
}
import {times} from './field-times.mjs'
const data=[]
for(const rec of frames){
 const {key,id,path,capture}=rec
 const webp=async source=>'data:image/webp;base64,'+(await sharp(source).resize(1088,680,{fit:'cover'}).webp({quality:87}).toBuffer()).toString('base64')
 data.push({...rec,time:Math.round(times[id]*120)/120,before:await webp(framePath(key,true)),after:await webp('public/'+capture),poster:await webp('public/'+path)})
}
const tpl=await readFile('tools/field-proof.html','utf8')
await writeFile(dir+'极境实机对照.html',tpl.replace('/*FIELD*/',()=>JSON.stringify({data,notes,meta})))
